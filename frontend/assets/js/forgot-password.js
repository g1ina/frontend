const API_BASE_URL = 'https://cybercomx.ru';

document.getElementById('forgotForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const btn = document.getElementById('submitBtn');
    const msgDiv = document.getElementById('message');

    // Блокируем кнопку
    btn.disabled = true;
    btn.innerText = 'Отправка...';
    msgDiv.innerText = '';

    try {
        const response = await fetch(`${API_BASE_URL}/api/password-reset/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email })
        });

        const data = await response.json();

        if (response.ok) {
            msgDiv.style.color = '#99FF00';
            msgDiv.innerText = 'Письмо отправлено! Проверьте вашу почту.';
            document.getElementById('forgotForm').reset();
        } else {
            msgDiv.style.color = '#dc3545'; // Красный
            // Если email не найден, API может вернуть ошибку или 200 (для безопасности).
            // Но обычно django-rest-passwordreset возвращает ошибку, если email нет.
            msgDiv.innerText = data.email ? data.email[0] : 'Ошибка отправки. Проверьте email.';
        }
    } catch (error) {
        console.error(error);
        msgDiv.style.color = '#dc3545';
        msgDiv.innerText = 'Ошибка сети.';
    } finally {
        btn.disabled = false;
        btn.innerText = 'Отправить';
    }
});