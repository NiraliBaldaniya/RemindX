
self.addEventListener('push', function (event) {
    event.waitUntil((async () => {
        const data = event.data.json();

        await self.registration.showNotification(data.title, {
            body: data.body,
            data: {
                taskId: data.taskId
            },
            icon: '/static/images/2.png',
            actions: [
                { action: 'done', title: 'Done' },
                { action: 'close', title: 'Close' }
            ]
        });
    })());
});


self.addEventListener('notificationclick', function (event) {
    event.notification.close();

    const taskId = event.notification.data.taskId;
    const action = event.action;

    if (action === 'done' || action === 'cancel') {
        event.waitUntil(fetch('/get-csrf-token/')
            .then(response => response.json())
            .then(data => {
                return fetch(`/task-action/${taskId}/`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'X-CSRFToken': data.csrfToken
                    },
                    body: `action=${action}`
                });
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Task action failed');
                }
            })
            .catch(error => {
                console.error('Notification action error:', error);
            })
        );
    }
});