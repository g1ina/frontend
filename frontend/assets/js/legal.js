document.addEventListener('DOMContentLoaded', async () => {
    const API_BASE_URL = 'https://cybercomx.ru';
    const contentArea = document.getElementById('main-content');

    const urlParams = new URLSearchParams(window.location.search);
    const docSlug = urlParams.get('doc');

    const authButton = document.getElementById('authButton');
    const token = localStorage.getItem('access_token');

    if (token && authButton) {
        authButton.textContent = 'Профиль';
    } else if (authButton) {
        authButton.textContent = 'Вход';
    };

    authButton.addEventListener('click', () => {
        if (authButton.textContent === 'Вход') {
            window.location.href = '/login';
        } else {
            window.location.href = '#';
        }
    });

    if (!docSlug) {
        contentArea.innerHTML = '<div class="error">Документ не указан.</div>';
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/legal/${docSlug}/`);

        if (!response.ok) throw new Error('Документ не найден');

        const data = await response.json();
        const lastUpdatedDate = new Date(data.last_updated);

        const options = { year: 'numeric', month: 'long', day: 'numeric' };

        const formattedLastUpdatedDate = lastUpdatedDate.toLocaleDateString('ru-RU', options);

        contentArea.innerHTML = `
        <div class="legal-container">
            <h1 class="doc-title">${data.title}</h1>
            <div class="doc-meta">Последнее обновление: ${formattedLastUpdatedDate}</div>
            <div class="doc-content">
                ${data.content}
            </div>
        </div>
        `;
    } catch (error) {
        console.error('Ошибка при загрузке документа:', error);
        contentArea.innerHTML = `<div class="error">Ошибка: ${error.message}</div>`;
    }
});