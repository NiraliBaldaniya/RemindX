from celery import shared_task
from datetime import datetime
from django.utils import timezone
from .models import Task
from celery import shared_task
from pywebpush import webpush, WebPushException
from django.conf import settings
import json
from .models import Task, PushSubscription
from zoneinfo import ZoneInfo


@shared_task
def test_task():
    return "celery is working!"



@shared_task
def check_due_reminders():

    now = timezone.localtime(timezone.now())

    tasks = Task.objects.filter(
        date__lte=now.date(),
        is_completed=False,
        notification_sent=False
    )

    for task in tasks:
        naive_dt = datetime.combine(task.date, task.time)
        reminder_time = timezone.make_aware(
            (naive_dt),
            ZoneInfo("Asia/Kolkata")
        )

        if reminder_time <= now:

            subscriptions = PushSubscription.objects.filter(
                user=task.user
            )

            for sub in subscriptions:
                sent = send_push_notification(
                    sub.subscription,
                    task.title,
                    task.description,
                    task.id
                )

                if sent:
                    task.notification_sent = True
                    task.save(update_fields=['notification_sent'])


def send_push_notification(subscription, title, body, task_id):

    payload = {
        "title": title,
        "body": body,
        "taskId": task_id
    }

    try:
        webpush(
            subscription_info=subscription,
            data=json.dumps(payload),
            vapid_private_key=settings.VAPID_PRIVATE_KEY,
            vapid_claims={
                "sub": settings.VAPID_SUBJECT
            }
        )

        return True

    except WebPushException as error:
        print("Push notification error:", error)
        return False