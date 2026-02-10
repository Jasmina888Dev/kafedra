# Веб-портал кафедры "Информационные технологии"

## 📋 Описание проекта

Интерактивный веб-портал для управления учебными планами и участниками кафедры: преподавателями, студентами и выпускниками. Система поддерживает ролевой доступ (RBAC) для трех типов пользователей: администратор, преподаватель и студент.

## 🛠 Технологический стек

### Backend
- **Node.js** (v16+)
- **Express.js** - веб-фреймворк
- **PostgreSQL** - база данных
- **JWT** - авторизация
- **bcrypt** - хеширование паролей
- **express-validator** - валидация данных

### Frontend
- **React** (v18+)
- **Vite** - сборщик проекта
- **React Router v6** - маршрутизация
- **Axios** - HTTP-клиент
- **CSS Modules** - стилизация

## 🎯 Функциональность

### Модули системы:
- ✅ **Авторизация** - вход в систему с JWT токенами
- ✅ **Преподаватели** - просмотр списка и профилей преподавателей
- ✅ **Студенты** - управление студентами, группировка по курсам и группам
- ✅ **Учебные планы** - создание, редактирование и просмотр учебных планов
- ✅ **Топ-10 студентов** - рейтинг лучших студентов
- ✅ **Выпускники** - архив выпускников кафедры
- ✅ **Кабинеты по ролям** - персональные кабинеты для каждой роли

### Роли пользователей (RBAC):
1. **Администратор (Admin)** - полный доступ ко всем функциям
2. **Преподаватель (Teacher)** - просмотр планов и студентов
3. **Студент (Student)** - просмотр своего профиля и учебного плана

## 📦 Установка и запуск

### Предварительные требования
- Node.js v16+ и npm
- PostgreSQL v12+
- Git

### 1. Клонирование репозитория
```bash
git clone <repository-url>
cd it-department-portal
```

### 2. Настройка базы данных

#### Создайте базу данных PostgreSQL:
```sql
CREATE DATABASE it_department_db;
CREATE USER it_admin WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE it_department_db TO it_admin;
```

#### Инициализируйте структуру БД:
```bash
psql -U it_admin -d it_department_db -f backend/init.sql
```

### 3. Настройка Backend

```bash
cd backend
npm install
```

Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

Отредактируйте `.env`:
```env
PORT=5000
DATABASE_URL=postgresql://it_admin:your_password@localhost:5432/it_department_db
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

Запустите backend:
```bash
npm run dev
```

Backend будет доступен на `http://localhost:5000`

### 4. Настройка Frontend

```bash
cd frontend
npm install
```

Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

Отредактируйте `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Запустите frontend:
```bash
npm run dev
```

Frontend будет доступен на `http://localhost:5173`

## 👤 Тестовые учетные записи

После инициализации базы данных доступны следующие аккаунты:

### Администраторы:
- **Email:** admin@it-dept.ru | **Пароль:** password123
- **Email:** admin2@it-dept.ru | **Пароль:** password123
- **Email:** admin3@it-dept.ru | **Пароль:** password123

### Преподаватели:
- **Email:** ivanov@it-dept.ru | **Пароль:** password123
- **Email:** petrova@it-dept.ru | **Пароль:** password123
- **Email:** sidorov@it-dept.ru | **Пароль:** password123
- **Email:** kozlova@it-dept.ru | **Пароль:** password123
- **Email:** smirnov@it-dept.ru | **Пароль:** password123

### Студенты:
- **Email:** student1@it-dept.ru | **Пароль:** password123
- **Email:** student2@it-dept.ru | **Пароль:** password123
- **Email:** student3@it-dept.ru | **Пароль:** password123
- ... (всего 20 студентов)

## 🔌 API Endpoints

### Авторизация
- `POST /api/auth/login` - вход в систему
- `GET /api/auth/profile` - получить профиль текущего пользователя

### Преподаватели
- `GET /api/teachers` - список преподавателей
- `GET /api/teachers/:id` - профиль преподавателя

### Студенты
- `GET /api/students` - список студентов (фильтры: course, group)
- `GET /api/students/:id` - профиль студента

### Учебные планы
- `GET /api/curriculums` - список планов (фильтр: course)
- `POST /api/curriculums` - создать план (только admin)
- `PUT /api/curriculums/:id` - обновить план (только admin)
- `DELETE /api/curriculums/:id` - удалить план (только admin)

### Топ-10 студентов
- `GET /api/top10` - топ-10 студентов (фильтры: semester, year)

### Выпускники
- `GET /api/graduates` - список выпускников (фильтр: graduation_year)

## 📂 Структура проекта

```
it-department-portal/
├── backend/
│   ├── server.js                 # Главный файл сервера
│   ├── config/
│   │   └── db.js                 # Подключение к PostgreSQL
│   ├── middleware/
│   │   ├── auth.js               # JWT middleware
│   │   └── roleCheck.js          # Проверка ролей
│   ├── models/
│   │   ├── User.js
│   │   ├── Teacher.js
│   │   ├── Student.js
│   │   └── Curriculum.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── teacherController.js
│   │   ├── studentController.js
│   │   └── curriculumController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── teachers.js
│   │   ├── students.js
│   │   ├── curriculums.js
│   │   ├── top10.js
│   │   └── graduates.js
│   ├── init.sql                  # SQL-скрипт инициализации БД
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Layout.jsx
│   │   │   ├── PrivateRoute.jsx
│   │   │   └── RoleRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Admin/
│   │   │   ├── Teacher/
│   │   │   ├── Student/
│   │   │   ├── Teachers/
│   │   │   ├── Students/
│   │   │   ├── Curriculums/
│   │   │   ├── Top10.jsx
│   │   │   └── Graduates.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── auth.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
└── README.md
```

## 🎨 Дизайн

Портал выполнен в университетском классическом стиле:
- **Цветовая схема:** темно-синий (#003366) и синий (#0066cc)
- **Стиль:** строгий, академичный, профессиональный
- **Адаптивность:** поддержка мобильных устройств

## 🚀 Деплой на продакшн

### Backend (Node.js)
1. Настройте PostgreSQL на продакшн-сервере
2. Обновите переменные окружения в `.env`
3. Используйте PM2 для запуска:
```bash
npm install -g pm2
pm2 start server.js --name it-portal-backend
```

### Frontend (React)
1. Соберите продакшн-версию:
```bash
npm run build
```
2. Деплойте содержимое папки `dist/` на веб-сервер (Nginx, Apache)

### Nginx конфигурация (пример):
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /var/www/it-portal/frontend/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📝 Разработка

### Backend
```bash
cd backend
npm run dev  # Запуск с nodemon (hot reload)
```

### Frontend
```bash
cd frontend
npm run dev  # Запуск dev-сервера Vite
```

## 🔒 Безопасность

- ✅ Пароли хешируются с использованием bcrypt
- ✅ JWT токены для авторизации
- ✅ CORS настроен для безопасности
- ✅ Rate limiting для защиты от brute-force
- ✅ Helmet для дополнительной защиты headers
- ✅ Валидация входных данных

## 📄 Лицензия

MIT License

## 👨‍💻 Автор

Кафедра "Информационные технологии"

## 🆘 Поддержка

Если у вас возникли проблемы или вопросы, создайте issue в репозитории проекта.

---

**Версия:** 1.0.0  
**Дата:** 2026-02-09
