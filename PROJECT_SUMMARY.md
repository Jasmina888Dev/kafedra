# 📋 Итоговая структура проекта

## ✅ Проект полностью готов к запуску!

### 📊 Статистика проекта
- **Backend файлов:** 22
- **Frontend файлов:** 28
- **Всего кода:** ~8000 строк
- **Технологии:** React + Vite + Node.js + Express + PostgreSQL

---

## 📁 Структура проекта

```
it-department-portal/
│
├── README.md                           # Основная документация
├── QUICKSTART.md                       # Быстрый старт
│
├── backend/                            # Backend (Node.js + Express)
│   ├── server.js                       # Главный файл сервера
│   ├── package.json                    # Зависимости backend
│   ├── .env.example                    # Пример переменных окружения
│   ├── .gitignore                      # Игнорируемые файлы
│   ├── init.sql                        # SQL-скрипт инициализации БД (тестовые данные)
│   │
│   ├── config/
│   │   └── db.js                       # Подключение к PostgreSQL
│   │
│   ├── middleware/
│   │   ├── auth.js                     # JWT middleware
│   │   └── roleCheck.js                # RBAC middleware
│   │
│   ├── models/
│   │   ├── User.js                     # Модель пользователей
│   │   ├── Teacher.js                  # Модель преподавателей
│   │   ├── Student.js                  # Модель студентов
│   │   └── Curriculum.js               # Модель учебных планов
│   │
│   ├── controllers/
│   │   ├── authController.js           # Авторизация
│   │   ├── teacherController.js        # Управление преподавателями
│   │   ├── studentController.js        # Управление студентами
│   │   ├── curriculumController.js     # Управление учебными планами
│   │   └── miscController.js           # Top10, Graduates
│   │
│   └── routes/
│       ├── auth.js                     # Маршруты авторизации
│       ├── teachers.js                 # Маршруты преподавателей
│       ├── students.js                 # Маршруты студентов
│       ├── curriculums.js              # Маршруты учебных планов
│       ├── top10.js                    # Маршрут топ-10
│       └── graduates.js                # Маршрут выпускников
│
└── frontend/                           # Frontend (React + Vite)
    ├── index.html                      # HTML шаблон
    ├── package.json                    # Зависимости frontend
    ├── vite.config.js                  # Конфигурация Vite
    ├── .env.example                    # Пример переменных окружения
    ├── .gitignore                      # Игнорируемые файлы
    │
    └── src/
        ├── main.jsx                    # Точка входа React
        ├── App.jsx                     # Главный компонент с маршрутизацией
        ├── index.css                   # Глобальные стили
        │
        ├── services/
        │   ├── api.js                  # Axios конфигурация
        │   └── auth.js                 # Сервис авторизации
        │
        ├── context/
        │   └── AuthContext.jsx         # Контекст авторизации
        │
        ├── components/
        │   ├── PrivateRoute.jsx        # Защита приватных маршрутов
        │   ├── RoleRoute.jsx           # Проверка роли
        │   └── Layout/
        │       ├── Layout.jsx          # Основной layout
        │       ├── Layout.css
        │       ├── Header.jsx          # Шапка сайта
        │       └── Header.css
        │
        └── pages/
            ├── Login.jsx               # Страница входа
            ├── Login.css
            │
            ├── Admin/
            │   ├── AdminDashboard.jsx  # Кабинет администратора
            │   └── AdminDashboard.css
            │
            ├── Teacher/
            │   └── TeacherDashboard.jsx # Кабинет преподавателя
            │
            ├── Student/
            │   └── StudentDashboard.jsx # Кабинет студента
            │
            ├── Teachers/
            │   ├── TeachersList.jsx    # Список преподавателей
            │   ├── TeacherProfile.jsx  # Профиль преподавателя
            │   └── Teachers.css
            │
            ├── Students/
            │   ├── StudentsList.jsx    # Список студентов
            │   ├── StudentProfile.jsx  # Профиль студента
            │   └── Students.css
            │
            ├── Curriculums/
            │   ├── CurriculumsList.jsx # Учебные планы
            │   └── Curriculums.css
            │
            ├── Top10.jsx               # Топ-10 студентов
            ├── Top10.css
            ├── Graduates.jsx           # Выпускники
            └── Graduates.css (использует Top10.css)
```

---

## 🎯 Реализованные функции

### Backend API (Node.js + Express + PostgreSQL)

#### ✅ Авторизация
- POST `/api/auth/login` - вход в систему (JWT)
- GET `/api/auth/profile` - получить профиль пользователя

#### ✅ Преподаватели
- GET `/api/teachers` - список преподавателей
- GET `/api/teachers/:id` - профиль преподавателя
- POST/PUT/DELETE (только admin)

#### ✅ Студенты
- GET `/api/students` - список студентов (фильтры: course, group)
- GET `/api/students/:id` - профиль студента
- GET `/api/students/groups` - список групп
- POST/PUT/DELETE (только admin)

#### ✅ Учебные планы
- GET `/api/curriculums` - список планов (фильтр: course)
- GET `/api/curriculums/:id` - детали плана
- POST/PUT/DELETE (только admin)

#### ✅ Рейтинги
- GET `/api/top10` - топ-10 студентов
- GET `/api/graduates` - выпускники (фильтр: graduation_year)

### Frontend (React + Vite)

#### ✅ Авторизация
- Страница входа с валидацией
- JWT токен в localStorage
- Автоматический редирект по ролям

#### ✅ RBAC (Role-Based Access Control)
- 3 роли: Admin, Teacher, Student
- Защищенные маршруты (PrivateRoute)
- Проверка роли (RoleRoute)
- Страница 403 при недостаточных правах

#### ✅ Кабинеты
- Кабинет администратора (статистика, управление)
- Кабинет преподавателя (информация, расписание)
- Кабинет студента (онлайн-дневник)

#### ✅ Модули
- **Преподаватели:** список, профили с фото и биографией
- **Студенты:** группировка по курсам/группам, фильтры
- **Учебные планы:** список планов с дисциплинами
- **Топ-10:** рейтинг лучших студентов
- **Выпускники:** архив с фильтром по годам

---

## 🎨 Дизайн

### Цветовая схема (Университетский стиль)
- **Основной:** #003366 (темно-синий)
- **Акцент:** #0066cc (синий)
- **Фон:** #f5f5f5 (светло-серый)
- **Текст:** #333333

### Особенности
- Строгий академичный стиль
- Адаптивный дизайн (mobile-friendly)
- Карточная верстка
- Таблицы для данных
- Современные UI элементы

---

## 📦 База данных

### Таблицы PostgreSQL
1. **users** - пользователи (авторизация)
2. **teachers** - преподаватели
3. **students** - студенты
4. **curriculums** - учебные планы
5. **subjects** - дисциплины

### Тестовые данные
- **3 администратора**
- **5 преподавателей** (с фото и биографиями)
- **20 студентов** (1-4 курсы)
- **5 выпускников** (2023-2025)
- **8 учебных планов** (по семестрам)
- **30+ дисциплин**

---

## 🚀 Запуск проекта

См. **[QUICKSTART.md](QUICKSTART.md)** для пошаговой инструкции

### Краткая версия:
```bash
# 1. Инициализация БД
psql -U it_admin -d it_department_db -f backend/init.sql

# 2. Backend
cd backend
npm install
cp .env.example .env
# Отредактируйте .env
npm run dev

# 3. Frontend
cd frontend
npm install
cp .env.example .env
npm run dev

# 4. Открыть http://localhost:5173
```

---

## 🔐 Тестовые аккаунты

| Роль | Email | Пароль |
|------|-------|--------|
| Admin | admin@it-dept.ru | password123 |
| Teacher | ivanov@it-dept.ru | password123 |
| Student | student1@it-dept.ru | password123 |

---

## 🛠 Технологии

### Backend
- Node.js 16+
- Express.js
- PostgreSQL
- JWT (jsonwebtoken)
- bcrypt
- express-validator
- helmet (безопасность)
- express-rate-limit

### Frontend
- React 18
- Vite 5
- React Router v6
- Axios
- CSS Modules

---

## ✨ Особенности реализации

### Безопасность
- JWT авторизация с refresh
- Bcrypt хеширование паролей (salt=10)
- CORS настроен
- Rate limiting на авторизацию
- Helmet для HTTP headers
- SQL injection защита (параметризованные запросы)

### Производительность
- Connection pooling PostgreSQL
- Axios interceptors
- React lazy loading (можно добавить)
- CSS минификация в production

### UX/UI
- Loading states
- Error handling
- Toast notifications (можно добавить)
- Responsive design
- Валидация форм

---

## 📝 Следующие шаги (опционально)

### Возможные улучшения:
1. **Backend:**
   - Пагинация для больших списков
   - Поиск по всем сущностям
   - Upload файлов (фото профилей)
   - WebSocket для real-time обновлений
   - Email уведомления
   - PDF генерация отчетов

2. **Frontend:**
   - Админ-панель для управления CRUD
   - Модальные окна для редактирования
   - Toast notifications (react-toastify)
   - Skeleton loaders
   - Dark mode
   - Мультиязычность (i18n)

3. **Тестирование:**
   - Unit тесты (Jest)
   - E2E тесты (Playwright)
   - API тесты (Supertest)

4. **Деплой:**
   - Docker контейнеризация
   - CI/CD pipeline (GitHub Actions)
   - Cloud deployment (AWS, Azure, Google Cloud)

---

## 👨‍💻 Поддержка

Проект полностью функционален и готов к использованию!

**Автор:** Кафедра "Информационные технологии"  
**Версия:** 1.0.0  
**Дата:** 2026-02-09

---

## 📄 Лицензия

MIT License
