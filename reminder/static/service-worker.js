
function toUnicodeBold(text) {
  return String(text).replace(/[A-Za-z0-9]/g, (char) => {
    const code = char.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(code + 120211); // A-Z
    if (code >= 97 && code <= 122) return String.fromCodePoint(code + 120205); // a-z
    if (code >= 48 && code <= 57) return String.fromCodePoint(code + 120764); // 0-9
    return char;
  });
}

self.addEventListener('push', function (event) {
    event.waitUntil((async () => {
        const data = event.data.json();

    await self.registration.showNotification("𝗛𝗲𝘆, 𝗥𝗲𝗺𝗶𝗻𝗱𝗶𝗮𝗻𝘀! Don't forget your task.", {
            body: toUnicodeBold(data.title),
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