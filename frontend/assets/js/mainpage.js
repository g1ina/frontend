document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    const authButton = document.getElementById('authButton');
    const token = localStorage.getItem('access_token');

    if (token && authButton) {
        authButton.textContent = 'Профиль';
        logoutBtn.style.display = 'flex';
    } else if (authButton) {
        authButton.textContent = 'Вход';
        logoutBtn.style.display = 'none';
    };

    authButton.addEventListener('click', () => {
        if (authButton.textContent === 'Вход') {
            window.location.href = '/login';
        } else {
            window.location.href = '#';
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');

        window.location.reload();
    });
});

