# Гостевая книга — ЛР №6 (Веб-программирование, вариант 1)

Полноценное RESTful веб-приложение «Гостевая книга» с регистрацией, JWT-авторизацией, хранением сообщений в PostgreSQL и контейнеризацией в Docker Compose.

## Стек технологий

- **Backend:** uv, FastAPI, SQLAlchemy, Alembic, PostgreSQL 16, JWT, Pytest
- **Frontend:** Vue 3 (Composition API), Vite, Bootstrap 5
- **Инфраструктура:** Docker, Docker Compose, Nginx

## Структура проекта

```text
.
├── backend/                  # REST API на FastAPI
│   ├── app/
│   │   ├── migrations/       # Миграции Alembic
│   │   ├── routers/          # Эндпоинты (auth.py, messages.py)
│   │   ├── config.py         # Настройки и переменные окружения
│   │   ├── crud.py           # Операции с БД
│   │   ├── database.py       # Подключение к PostgreSQL
│   │   ├── dependencies.py   # Зависимости FastAPI (текущий пользователь, сессия БД)
│   │   ├── main.py           # Точка входа FastAPI и CORS
│   │   ├── models.py         # ORM-модели (User, Message)
│   │   ├── schemas.py        # Pydantic-схемы
│   │   └── security.py       # Хэширование паролей и JWT
│   ├── tests/                # Автотесты (conftest.py, test_api.py)
│   ├── alembic.ini
│   ├── Dockerfile
│   ├── env.example           # Шаблон переменных окружения
│   ├── pyproject.toml
│   └── requirements.txt
├── frontend/                 # SPA на Vue 3 + Vite
│   ├── public/
│   ├── src/
│   │   ├── api/client.js     # HTTP-клиент с автоматическим refresh JWT
│   │   ├── components/       # AuthCard, MessageForm, MessageList, NavbarHeader
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css
│   ├── Dockerfile            # Multi-stage сборка (Vite -> Nginx)
│   ├── nginx.conf            # Конфигурация Nginx и проксирование /api/
│   ├── package.json
│   └── vite.config.js
├── js_exercises/             # Учебные упражнения по JavaScript (ЛР №0)
├── docker-compose.yml        # Оркестрация PostgreSQL, Backend и Frontend
├── deploy.sh                 # Скрипт автоматического деплоя
└── README.md
```

## Запуск через Docker (деплой)

1. Создать файл `backend/.env` на основе шаблона и заполнить секреты (`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `SECRET_KEY`):

```bash
cp backend/env.example backend/.env
```

2. Запустить деплой с помощью скрипта `deploy.sh` (проверит `.env`, настроит симлинк и поднимет все контейнеры):

```bash
chmod +x deploy.sh
./deploy.sh
```

После запуска приложение доступно по адресу:

- **Веб-интерфейс:** `http://localhost:8080`
- **Swagger UI (API):** `http://localhost:8080/api/docs`

### Управление контейнерами

```bash
# Посмотреть статус сервисов
docker compose ps

# Посмотреть логи
docker compose logs -f

# Остановить и удалить контейнеры (данные в БД сохраняются)
docker compose down

# Поставить контейнеры на паузу / возобновить
docker compose stop
docker compose start
```

## Локальный запуск для разработки

### Backend

```bash
cd backend
uv pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload
```

Запуск тестов:

```bash
cd backend
pytest
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Фронтенд откроется на `http://localhost:5173` и будет обращаться к локальному API `http://127.0.0.1:8000`.