<h2 align="center">📜RemindX – Your tasks, always on time!</h2>

This website designed for people who want to stay organized and never miss their important tasks.MySQL is used as the database to store application data, Redis and Celery are used for background task scheduling and execution.

The Django Admin Panel allows administrators to manage users, email OTPs, reminders, and other application data.

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white">
  <img src="https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white">
    <img src="https://img.shields.io/badge/Authentication-OAuth-blue?style=for-the-badge">
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white">
  <img src="https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white">
  <img src="https://img.shields.io/badge/Background_Tasks-Celery-green?style=for-the-badge">
    <img src="https://img.shields.io/badge/License-MIT-lightgrey?style=for-the-badge">
</p>

---

## Tech Stack

| [][][] | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Django (Python) |
| Database | MySQL |
| Task Scheduling | Celery, Redis |
| Authentication | Django Allauth, Email OTP |
| Notifications | Web Push API, Service Worker |


##  Prerequisites

- Python for running the application
- Django  for backend development
- MySQL for storing application data
- Redis (Memurai on Windows) for message brokering
- Celery for background task scheduling


## Web Push Notification Flow
![Web Push Notification Flow](reminder/static/images/notification-flow.png)


### Features
- User authentication with Email OTP, Google, and GitHub.
- Create reminders with title, description, date, and time.
- Create and manage daily reminders.
- Schedule reminders for specific dates and times.
- Receive browser push notifications.
- Receive web push notifications when reminders are due.
- Manage and track personal reminders.
- Background task scheduling using Celery and Redis.
- Mark reminders as Done or Close directly from notifications.
- Django Admin Panel to manage users, email OTPs, reminders, and other application data.

( **TO-DO :** Search reminders by task title or description.)


---

## 📂 Installation & Setup

### 1. Clone the Repository and Create Virtual Environment

```bash
git clone <https://github.com/NiraliBaldaniya/RemindX>
cd RemindX
python -m venv venv
```
<br>

### 2. Activate Virtual Environment

**Windows :**

```bash
venv\Scripts\activate
```

**Linux / macOS :**

```bash
source venv/bin/activate
```
<br>

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

<br>

### 4. Configure Environment Variables

Create a `.env` file in the project root and configure your database, email, and VAPID credentials.

<br>

### 5. Apply Migrations

```bash
python manage.py migrate
```
<br>


### 6. Run Django Server and Start Celery Worker and Celery Beat

```bash
python manage.py runserver
```
```bash
celery -A myapp worker -l info --pool=solo
```
```bash
celery -A myapp beat -l info --scheduler django_celery_beat.schedulers:DatabaseScheduler
```
<br>


> 📝 **Note :** Make sure Chrome notifications are enabled in your operating system settings and browser settings to receive reminder notifications.

---

## Pros

- Helps users stay organized.
- Reduces the chances of missing important tasks.
- Provides convenient browser notifications.
- Supports multiple authentication methods.


##  Author

**Nirali Baldaniya**

<br>

>Stay Connected!💻

