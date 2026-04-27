const API_URL = 'http://localhost:3000/api';

async function registerUser(event) {
    event.preventDefault();

    const full_name = document.getElementById('full_name').value;
    const email = document.getElementById('email').value;
    const login = document.getElementById('login').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ full_name, email, login, password, role })
        });

        const data = await response.json();

        document.getElementById('message').textContent =
            data.message || data.error || 'Ошибка регистрации';

        if (response.ok) {
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        }
    } catch (error) {
        console.error('Ошибка подключения к серверу:', error);
        document.getElementById('message').textContent =
            'Сервер недоступен. Проверь, запущен ли backend.';
    }
}

async function loginUser(event) {
    event.preventDefault();

    const login = document.getElementById('login').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ login, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('user', JSON.stringify(data.user));

            document.getElementById('message').textContent =
                `Добро пожаловать, ${data.user.full_name} (${data.user.role})`;

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            document.getElementById('message').textContent =
                data.message || data.error || 'Ошибка входа';
        }
    } catch (error) {
        console.error('Ошибка подключения к серверу:', error);
        document.getElementById('message').textContent =
            'Сервер недоступен. Проверь, запущен ли backend.';
    }
}

function getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

function showUserInfo() {
    const userBlock = document.getElementById('user-info');
    if (!userBlock) return;

    const user = getCurrentUser();

    if (user) {
        userBlock.innerHTML = `
      <p><strong>Пользователь:</strong> ${user.full_name}</p>
      <p><strong>Роль:</strong> ${user.role}</p>
      <button onclick="logout()">Выйти</button>
    `;
    } else {
        userBlock.innerHTML = `
      <p>Вы не вошли в систему</p>
      <a href="login.html" style="color: #ffd166;">Войти</a>
    `;
    }
}

async function loadMovies() {
    const container = document.getElementById('movies-list');
    if (!container) return;

    try {
        const response = await fetch(`${API_URL}/movies`);
        const result = await response.json();

        container.innerHTML = '';

        if (result.movies && result.movies.length > 0) {
            result.movies.forEach((movie) => {
                container.innerHTML += `
          <div class="db-card">
            <h3>${movie.title}</h3>
            <p><strong>Описание:</strong> ${movie.description || 'Нет описания'}</p>
            <p><strong>Добавил:</strong> ${movie.added_by}</p>
          </div>
        `;
            });
        } else {
            container.innerHTML = '<p>Фильмов пока нет.</p>';
        }
    } catch (error) {
        console.error('Ошибка загрузки фильмов:', error);
        container.innerHTML = '<p>Не удалось загрузить фильмы.</p>';
    }
}

async function loadScreenings() {
    const container = document.getElementById('screenings-list');
    if (!container) return;

    try {
        const response = await fetch(`${API_URL}/screenings`);
        const result = await response.json();

        container.innerHTML = '';

        if (result.screenings && result.screenings.length > 0) {
            result.screenings.forEach((item) => {
                const date = new Date(item.start_time).toLocaleString('ru-RU');

                container.innerHTML += `
          <div class="db-card">
            <h3>${item.title}</h3>
            <p><strong>Кинотеатр:</strong> ${item.cinema}</p>
            <p><strong>Время сеанса:</strong> ${date}</p>
          </div>
        `;
            });
        } else {
            container.innerHTML = '<p>Сеансов пока нет.</p>';
        }
    } catch (error) {
        console.error('Ошибка загрузки сеансов:', error);
        container.innerHTML = '<p>Не удалось загрузить расписание.</p>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    showUserInfo();
    loadMovies();
    loadScreenings();
});