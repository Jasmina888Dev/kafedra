# Быстрый старт проекта

## 🚀 Шаг 1: Инициализация базы данных

### Создание БД PostgreSQL
```bash
# Войдите в PostgreSQL
psql -U postgres

# В консоли PostgreSQL выполните:
CREATE DATABASE it_department_db;
CREATE USER it_admin WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE it_department_db TO it_admin;
\q
```

### Инициализация структуры и данных
```bash
cd backend
psql -U it_admin -d it_department_db -f init.sql
```

## 🔧 Шаг 2: Настройка Backend

```bash
cd backend

# Установка зависимостей
npm install

# Создание .env файла
cp .env.example .env

# Отредактируйте .env (укажите свои данные БД)
# DATABASE_URL=postgresql://it_admin:your_password@localhost:5432/it_department_db
# JWT_SECRET=your_super_secret_jwt_key

# Запуск сервера (порт 5000)
npm run dev
```

## 💻 Шаг 3: Настройка Frontend

Откройте новый терминал:

```bash
cd frontend

# Установка зависимостей
npm install

# Создание .env файла
cp .env.example .env

# Запуск приложения (порт 5173)
npm run dev
```

## ✅ Готово!

Откройте браузер: **http://localhost:5173**

### Тестовые аккаунты:

**Администратор:**
- Email: `admin@it-dept.ru`
- Пароль: `password123`

**Преподаватель:**
- Email: `ivanov@it-dept.ru`
- Пароль: `password123`

**Студент:**
- Email: `student1@it-dept.ru`
- Пароль: `password123`

---

## 🔍 Проверка работоспособности

1. Backend API: http://localhost:5000
2. Frontend: http://localhost:5173
3. Тестовый вход с любым аккаунтом
4. Навигация по разделам: Преподаватели, Студенты, Учебные планы, Топ-10, Выпускники

---

## 📚 Документация

Полная документация: [README.md](README.md)

## 🐛 Решение проблем

### Backend не запускается
- Проверьте подключение к PostgreSQL
- Убедитесь что DATABASE_URL в .env корректный
- Проверьте порт 5000 (должен быть свободен)

### Frontend не подключается к API
- Убедитесь что backend запущен на порту 5000
- Проверьте VITE_API_URL в frontend/.env
- Проверьте CORS настройки в backend/server.js

### Ошибка при входе
- Проверьте что БД инициализирована (init.sql)
- Проверьте хеш пароля в таблице users
- Проверьте JWT_SECRET в backend/.env
