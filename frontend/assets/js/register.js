const eyeicon_show = document.getElementById("eyeicon-show");
const eyeicon_hide = document.getElementById("eyeicon-hide");
const eyeicon_show_repeat = document.getElementById("eyeicon-show-repeat");
const eyeicon_hide_repeat = document.getElementById("eyeicon-hide-repeat");

eyeicon_show.addEventListener('mousedown', (event) => {
    event.preventDefault();
})

eyeicon_hide.addEventListener('mousedown', (event) => {
    event.preventDefault();
})

eyeicon_show_repeat.addEventListener('mousedown', (event) => {
    event.preventDefault();
})

eyeicon_hide_repeat.addEventListener('mousedown', (event) => {
    event.preventDefault();
})

document.addEventListener('DOMContentLoaded', () => {
    const API_BASE_URL = 'https://cybercomx.ru';
    const registerForm = document.getElementById('registerForm');
    
    registerForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        registerForm.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
        registerForm.querySelectorAll('.invalid-feedback').forEach((el) => el.textContent = '');

        const formData = new FormData(registerForm);
        const data = Object.fromEntries(formData.entries());
        
        data.acceptToS = document.getElementById('acceptToS').checked;

        if (data.password !== formData.get('repeatPassword')) {
            const repeatPasswordInput = document.getElementById('repeatPassword');
            repeatPasswordInput.classList.add('is-invalid');
            repeatPasswordInput.nextElementSibling.textContent = 'Пароли не совпадают.';
            return;
        }

        const fullNameInput = document.getElementById('fullName');
        const fullNameValue = fullNameInput.value.trim();
        const cyrillicPattern = /^[А-Яа-яЁё\s-]+$/;

        if (!cyrillicPattern.test(fullNameValue)) {
            fullNameInput.classList.add('is-invalid');
            fullNameInput.nextElementSibling.textContent = 'Полное имя должно содержать только кириллические буквы, пробелы и дефисы.';
        } else {
            const words = fullNameValue.split(/\s+/);

            if (words.length < 2) {
                fullNameInput.classList.add('is-invalid');
                fullNameInput.nextElementSibling.textContent = 'Пожалуйста, введите имя и фамилию.';
            } else {
                for (let word of words) {
                    if (word.length < 2) {
                        fullNameInput.classList.add('is-invalid');
                        fullNameInput.nextElementSibling.textContent = 'Каждая часть полного имени должна содержать не менее двух букв.';
                        break;
                    }
                }
            }
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/users/register/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const responseData = await response.json();

            if (response.ok) {
                showAlert('success', 'Регистрация прошла успешно! Пожалуйста, войдите в систему.');
                window.location.href = '/login';
            } else {
                console.error('Ошибка регистрации:', responseData);

                for (const fieldName in responseData) {
                    const input = document.getElementById(fieldName);
                    const errorMessages = responseData[fieldName][0];

                    if (input) {
                        input.classList.add('is-invalid');

                        const parent = input.parentElement;
                        const errorDiv = parent.querySelector('.invalid-feedback');

                        if (errorDiv) {
                            errorDiv.textContent = errorMessages;
                            errorDiv.style.display = 'block';
                        }
                    } else {
                        showAlert('danger', errorMessages);
                    }
                }
            }
        } catch (error) {
            showAlert('danger', 'Произошла ошибка при регистрации. Пожалуйста, попробуйте еще раз позже.');
        }
    });
});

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

function togglePass() {
    const passwordInput = document.getElementById("password");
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

function togglePassRepeat() {
    const passwordInput = document.getElementById("repeatPassword");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eyeicon_show_repeat.setAttribute('hidden', true);
        eyeicon_hide_repeat.removeAttribute('hidden');
    } else {
        passwordInput.type = "password";
        eyeicon_show_repeat.removeAttribute('hidden');
        eyeicon_hide_repeat.setAttribute('hidden', true);
    }
}