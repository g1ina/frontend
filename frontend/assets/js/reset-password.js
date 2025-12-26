const API_BASE_URL = 'https://cybercomx.ru';

document.getElementById('resetForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const btn = document.getElementById('submitBtn');
    const msgDiv = document.getElementById('message');

    // 1. Получаем токен прямо из адресной строки
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const password = document.getElementById('password').value;

    if (!token) {
        msgDiv.style.color = '#dc3545';
        msgDiv.innerText = 'Ошибка: Неверная ссылка. Попробуйте запросить сброс заново.';
        return;
    }

    btn.disabled = true;
    btn.innerText = 'Сохранение...';

    try {
        // 2. Отправляем запрос на подтверждение
        const response = await fetch(`${API_BASE_URL}/api/password-reset/confirm/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                token: token,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            msgDiv.style.color = '#99FF00';
            msgDiv.innerText = 'Пароль успешно изменен!';
            
            // Редирект на логин через 2 секунды
            setTimeout(() => {
                window.location.href = '/login';
            }, 2000);
        } else {
            msgDiv.style.color = '#dc3545';
            // Ошибки валидации пароля (слишком простой и т.д.)
            if (data.password) {
                msgDiv.innerText = data.password[0];
            } else if (data.detail) {
                msgDiv.innerText = data.detail; // Например, "Token is invalid or expired"
            } else {
                msgDiv.innerText = 'Произошла ошибка.';
            }
        }
    } catch (error) {
        console.error(error);
        msgDiv.style.color = '#dc3545';
        msgDiv.innerText = 'Ошибка сети.';
    } finally {
        if (msgDiv.innerText !== 'Пароль успешно изменен!') {
            btn.disabled = false;
            btn.innerText = 'Сохранить';
        }
    }
});