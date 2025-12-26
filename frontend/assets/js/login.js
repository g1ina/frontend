const API_BASE_URL = 'https://cybercomx.ru';

const loginForm = document.getElementById("loginForm");
const loginInput = document.getElementById("login");
const passwordInput = document.getElementById("password");
const errorAlertPlaceholder = document.getElementById("errorAlertPlaceholder");
const eyeicon_show = document.getElementById("eyeicon-show");
const eyeicon_hide = document.getElementById("eyeicon-hide");

eyeicon_show.addEventListener('mousedown', (event) => {
    event.preventDefault();
})

eyeicon_hide.addEventListener('mousedown', (event) => {
    event.preventDefault();
})

loginForm.addEventListener("submit", async (event) => {
    // Предотвращаем стандартное поведение формы (перезагрузку страницы)
    event.preventDefault();


    // Собираем данные из полей ввода
    const login = loginInput.value;
    const password = passwordInput.value;

    // 3Отправляем данные на API
    try {
        const response = await fetch(`${API_BASE_URL}/api/token/`, {
            method: 'POST',
            headers: {
                // Говорим серверу, что мы отправляем JSON
                'Content-Type': 'application/json',
            },
            // Превращаем наши данные в JSON-строку
            body: JSON.stringify({  
                nickname: login,
                password: password,
            }),
        });

        // Анализируем ответ от сервера
        const data = await response.json();

        if (response.ok) { // response.ok === true, если статус 200-299
            // УСПЕХ!
            handleSuccessfulLogin(data);
        } else {
            // ОШИБКА!
            handleFailedLogin(data);
        }

        } catch (error) {
        // Ошибка сети (сервер выключен, нет интернета)
        console.error('Сетевая ошибка:', error);
        showErrorAlert = 'Не удалось подключиться к серверу. Попробуйте позже.';
    }       
})

// --- ФУНКЦИИ-ПОМОЩНИКИ ---

function handleSuccessfulLogin(data) {
    console.log('Вход выполнен успешно! Получены токены:', data);

    // Сохраняем токены в localStorage
    // localStorage - это небольшое хранилище в браузере, которое не очищается при перезагрузке.
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);

    // Перенаправляем пользователя на главную страницу (или в профиль)
    // Заменим '/' на '/profile.html' или другой нужный адрес.
    showSuccessAlert('Вы успешно вошли в систему!');

    setTimeout(() => {
        window.location.href = '/'; 
    }, 2000);
}

function handleFailedLogin(data) {
    console.error('Ошибка входа:', data);

    // Показываем сообщение об ошибке пользователю
    // Сервер возвращает ошибку в поле "detail"
    if (data.detail) {
        showErrorAlert('Неверный логин или пароль.');
    } else {
        showErrorAlert('Произошла неизвестная ошибка.');
    }
}



function showErrorAlert(message) {
    showAlert('danger', message);
}

// (Опционально) Функция для успешного сообщения
function showSuccessAlert(message) {
    showAlert('success', message);
}

let alertTimeout;

const showAlert = (type, message) => {
    clearTimeout(alertTimeout);
    errorAlertPlaceholder.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.innerHTML = [
        `<div class="alert alert-${type} app-toast-alert alert-dismissible fade show position-fixed bottom-0 start-50 translate-middle-x mt-3" role="alert">`,
        `   <div class="px-2">${message}</div>`,
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
    ].join('');

    errorAlertPlaceholder.append(wrapper);


    if (type === 'danger') {
        alertTimeout = setTimeout(() => {
            const alertToClose = errorAlertPlaceholder.querySelector('.alert');
            if (alertToClose) {
                const closeButton = alertToClose.querySelector('.btn-close');
                if (closeButton) {
                    closeButton.click();
                }
            }
        }, 5000);
    }
}

function togglePass() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eyeicon_show.setAttribute('hidden', true);
        eyeicon_hide.removeAttribute('hidden');
    } else {
        passwordInput.type = "password";
        eyeicon_show.removeAttribute('hidden');
        eyeicon_hide.setAttribute('hidden', true);
    }
}