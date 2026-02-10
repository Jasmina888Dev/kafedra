-- ================================================
-- SQL-скрипт инициализации базы данных
-- Веб-портал кафедры "Информационные технологии"
-- ================================================

-- Удаляем существующие таблицы если есть (осторожно!)
DROP TABLE IF EXISTS subjects CASCADE;
DROP TABLE IF EXISTS curriculums CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS teachers CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ================================================
-- СОЗДАНИЕ ТАБЛИЦ
-- ================================================

-- Таблица пользователей (для авторизации)
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) CHECK (role IN ('admin', 'teacher', 'student')) NOT NULL,
  profile_id INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Таблица преподавателей
CREATE TABLE teachers (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100),
  position VARCHAR(200),
  photo_url VARCHAR(500),
  biography TEXT,
  education TEXT,
  work_experience TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Таблица студентов
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100),
  course INTEGER CHECK (course BETWEEN 1 AND 4),
  group_name VARCHAR(50),
  photo_url VARCHAR(500),
  gpa DECIMAL(3,2) CHECK (gpa BETWEEN 0.00 AND 5.00),
  activity_score INTEGER DEFAULT 0 CHECK (activity_score >= 0),
  is_graduated BOOLEAN DEFAULT FALSE,
  graduation_year INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Таблица учебных планов
CREATE TABLE curriculums (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  course INTEGER CHECK (course BETWEEN 1 AND 4),
  semester INTEGER CHECK (semester BETWEEN 1 AND 8),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Таблица дисциплин
CREATE TABLE subjects (
  id SERIAL PRIMARY KEY,
  curriculum_id INTEGER REFERENCES curriculums(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  hours INTEGER CHECK (hours > 0),
  teacher_id INTEGER REFERENCES teachers(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ================================================
-- СОЗДАНИЕ ИНДЕКСОВ ДЛЯ ПРОИЗВОДИТЕЛЬНОСТИ
-- ================================================

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_students_course ON students(course);
CREATE INDEX idx_students_group ON students(group_name);
CREATE INDEX idx_students_graduated ON students(is_graduated);
CREATE INDEX idx_students_gpa ON students(gpa DESC);
CREATE INDEX idx_curriculums_course ON curriculums(course);
CREATE INDEX idx_subjects_curriculum ON subjects(curriculum_id);
CREATE INDEX idx_subjects_teacher ON subjects(teacher_id);

-- ================================================
-- ВСТАВКА ТЕСТОВЫХ ДАННЫХ
-- ================================================

-- ========== ПРЕПОДАВАТЕЛИ (5 преподавателей) ==========

INSERT INTO teachers (first_name, last_name, middle_name, position, photo_url, biography, education, work_experience) VALUES
('Иван', 'Иванов', 'Петрович', 'Профессор, Заведующий кафедрой', 'https://ui-avatars.com/api/?name=Ivan+Ivanov&background=003366&color=fff&size=200', 
'Доктор технических наук, профессор кафедры информационных технологий. Специализируется на искусственном интеллекте и машинном обучении. Автор более 100 научных публикаций.',
'МГУ им. М.В. Ломоносова, факультет ВМК (1995-2000)\nАспирантура МГУ (2000-2003)\nДокторантура МФТИ (2005-2008)',
'2008-н.в. - Профессор кафедры ИТ\n2003-2008 - Доцент кафедры ИТ\n2000-2003 - Ассистент кафедры ИТ'),

('Мария', 'Петрова', 'Александровна', 'Доцент', 'https://ui-avatars.com/api/?name=Maria+Petrova&background=0066cc&color=fff&size=200',
'Кандидат технических наук, доцент. Специализируется на веб-разработке и информационных системах. Руководитель студенческих проектов.',
'СПбГУ, факультет прикладной математики (1998-2003)\nАспирантура СПбГУ (2003-2006)',
'2010-н.в. - Доцент кафедры ИТ\n2006-2010 - Старший преподаватель\n2003-2006 - Ассистент'),

('Александр', 'Сидоров', 'Николаевич', 'Доцент', 'https://ui-avatars.com/api/?name=Alexandr+Sidorov&background=003366&color=fff&size=200',
'Кандидат физико-математических наук. Специализируется на алгоритмах и структурах данных, теории вычислительной сложности.',
'МФТИ (1995-2001)\nАспирантура МФТИ (2001-2004)',
'2008-н.в. - Доцент кафедры ИТ\n2004-2008 - Преподаватель'),

('Елена', 'Козлова', 'Владимировна', 'Старший преподаватель', 'https://ui-avatars.com/api/?name=Elena+Kozlova&background=0066cc&color=fff&size=200',
'Специалист в области баз данных и информационной безопасности. Опыт работы в IT-индустрии более 15 лет.',
'МИФИ (2000-2005)\nМагистратура МИФИ (2005-2007)',
'2012-н.в. - Старший преподаватель кафедры ИТ\n2007-2012 - Инженер-программист в Oracle'),

('Дмитрий', 'Смирнов', 'Сергеевич', 'Ассистент', 'https://ui-avatars.com/api/?name=Dmitry+Smirnov&background=003366&color=fff&size=200',
'Молодой специалист, аспирант. Специализируется на мобильной разработке и облачных технологиях.',
'БГУ (2015-2019)\nМагистратура БГУ (2019-2021)\nАспирантура (2021-н.в.)',
'2021-н.в. - Ассистент кафедры ИТ');

-- ========== СТУДЕНТЫ (20 студентов разных курсов) ==========

-- Студенты 1 курса (5 человек)
INSERT INTO students (first_name, last_name, middle_name, course, group_name, photo_url, gpa, activity_score) VALUES
('Алексей', 'Морозов', 'Андреевич', 1, 'ИТ-101', 'https://ui-avatars.com/api/?name=Alexey+Morozov&background=4a90e2&color=fff&size=200', 4.80, 95),
('Анна', 'Волкова', 'Дмитриевна', 1, 'ИТ-101', 'https://ui-avatars.com/api/?name=Anna+Volkova&background=e91e63&color=fff&size=200', 4.65, 88),
('Максим', 'Новиков', 'Александрович', 1, 'ИТ-102', 'https://ui-avatars.com/api/?name=Maxim+Novikov&background=4a90e2&color=fff&size=200', 4.50, 82),
('Екатерина', 'Федорова', 'Игоревна', 1, 'ИТ-102', 'https://ui-avatars.com/api/?name=Ekaterina+Fedorova&background=e91e63&color=fff&size=200', 4.75, 90),
('Михаил', 'Белов', 'Сергеевич', 1, 'ИТ-101', 'https://ui-avatars.com/api/?name=Mihail+Belov&background=4a90e2&color=fff&size=200', 4.40, 75);

-- Студенты 2 курса (5 человек)
INSERT INTO students (first_name, last_name, middle_name, course, group_name, photo_url, gpa, activity_score) VALUES
('Дарья', 'Соколова', 'Павловна', 2, 'ИТ-201', 'https://ui-avatars.com/api/?name=Daria+Sokolova&background=e91e63&color=fff&size=200', 4.85, 98),
('Артем', 'Лебедев', 'Викторович', 2, 'ИТ-201', 'https://ui-avatars.com/api/?name=Artem+Lebedev&background=4a90e2&color=fff&size=200', 4.70, 91),
('Ольга', 'Павлова', 'Андреевна', 2, 'ИТ-202', 'https://ui-avatars.com/api/?name=Olga+Pavlova&background=e91e63&color=fff&size=200', 4.55, 85),
('Владимир', 'Егоров', 'Дмитриевич', 2, 'ИТ-201', 'https://ui-avatars.com/api/?name=Vladimir+Egorov&background=4a90e2&color=fff&size=200', 4.60, 80),
('Софья', 'Романова', 'Михайловна', 2, 'ИТ-202', 'https://ui-avatars.com/api/?name=Sofya+Romanova&background=e91e63&color=fff&size=200', 4.45, 78);

-- Студенты 3 курса (5 человек)
INSERT INTO students (first_name, last_name, middle_name, course, group_name, photo_url, gpa, activity_score) VALUES
('Никита', 'Кузнецов', 'Игоревич', 3, 'ИТ-301', 'https://ui-avatars.com/api/?name=Nikita+Kuznetsov&background=4a90e2&color=fff&size=200', 4.90, 100),
('Полина', 'Виноградова', 'Александровна', 3, 'ИТ-301', 'https://ui-avatars.com/api/?name=Polina+Vinogradova&background=e91e63&color=fff&size=200', 4.88, 96),
('Денис', 'Медведев', 'Петрович', 3, 'ИТ-302', 'https://ui-avatars.com/api/?name=Denis+Medvedev&background=4a90e2&color=fff&size=200', 4.72, 89),
('Виктория', 'Захарова', 'Сергеевна', 3, 'ИТ-301', 'https://ui-avatars.com/api/?name=Victoria+Zaharova&background=e91e63&color=fff&size=200', 4.68, 87),
('Сергей', 'Васильев', 'Владимирович', 3, 'ИТ-302', 'https://ui-avatars.com/api/?name=Sergey+Vasilev&background=4a90e2&color=fff&size=200', 4.58, 83);

-- Студенты 4 курса (5 человек)
INSERT INTO students (first_name, last_name, middle_name, course, group_name, photo_url, gpa, activity_score) VALUES
('Андрей', 'Николаев', 'Юрьевич', 4, 'ИТ-401', 'https://ui-avatars.com/api/?name=Andrey+Nikolaev&background=4a90e2&color=fff&size=200', 4.82, 94),
('Мария', 'Алексеева', 'Владимировна', 4, 'ИТ-401', 'https://ui-avatars.com/api/?name=Maria+Alekseeva&background=e91e63&color=fff&size=200', 4.79, 92),
('Илья', 'Попов', 'Александрович', 4, 'ИТ-402', 'https://ui-avatars.com/api/?name=Ilya+Popov&background=4a90e2&color=fff&size=200', 4.66, 86),
('Татьяна', 'Семенова', 'Дмитриевна', 4, 'ИТ-401', 'https://ui-avatars.com/api/?name=Tatyana+Semenova&background=e91e63&color=fff&size=200', 4.71, 88),
('Кирилл', 'Григорьев', 'Иванович', 4, 'ИТ-402', 'https://ui-avatars.com/api/?name=Kirill+Grigorev&background=4a90e2&color=fff&size=200', 4.55, 81);

-- ========== ВЫПУСКНИКИ (добавляем несколько выпускников предыдущих лет) ==========
INSERT INTO students (first_name, last_name, middle_name, course, group_name, photo_url, gpa, activity_score, is_graduated, graduation_year) VALUES
('Павел', 'Орлов', 'Викторович', 4, 'ИТ-401', 'https://ui-avatars.com/api/?name=Pavel+Orlov&background=4a90e2&color=fff&size=200', 4.85, 95, TRUE, 2025),
('Елена', 'Борисова', 'Андреевна', 4, 'ИТ-401', 'https://ui-avatars.com/api/?name=Elena+Borisova&background=e91e63&color=fff&size=200', 4.78, 90, TRUE, 2025),
('Игорь', 'Макаров', 'Сергеевич', 4, 'ИТ-402', 'https://ui-avatars.com/api/?name=Igor+Makarov&background=4a90e2&color=fff&size=200', 4.70, 88, TRUE, 2024),
('Наталья', 'Крылова', 'Павловна', 4, 'ИТ-401', 'https://ui-avatars.com/api/?name=Natalia+Krylova&background=e91e63&color=fff&size=200', 4.92, 99, TRUE, 2024),
('Роман', 'Степанов', 'Николаевич', 4, 'ИТ-402', 'https://ui-avatars.com/api/?name=Roman+Stepanov&background=4a90e2&color=fff&size=200', 4.65, 85, TRUE, 2023);

-- ========== УЧЕБНЫЕ ПЛАНЫ (по курсам и семестрам) ==========

-- 1 курс
INSERT INTO curriculums (title, course, semester, description) VALUES
('Учебный план 1 курса, 1 семестр', 1, 1, 'Основы программирования, математика, введение в IT'),
('Учебный план 1 курса, 2 семестр', 1, 2, 'ООП, дискретная математика, английский язык');

-- 2 курс
INSERT INTO curriculums (title, course, semester, description) VALUES
('Учебный план 2 курса, 3 семестр', 2, 3, 'Алгоритмы и структуры данных, базы данных, операционные системы'),
('Учебный план 2 курса, 4 семестр', 2, 4, 'Веб-разработка, компьютерные сети, теория вероятностей');

-- 3 курс
INSERT INTO curriculums (title, course, semester, description) VALUES
('Учебный план 3 курса, 5 семестр', 3, 5, 'Машинное обучение, проектирование ПО, информационная безопасность'),
('Учебный план 3 курса, 6 семестр', 3, 6, 'Искусственный интеллект, облачные технологии, DevOps');

-- 4 курс
INSERT INTO curriculums (title, course, semester, description) VALUES
('Учебный план 4 курса, 7 семестр', 4, 7, 'Распределенные системы, Big Data, дипломное проектирование'),
('Учебный план 4 курса, 8 семестр', 4, 8, 'Защита дипломных работ, практика');

-- ========== ДИСЦИПЛИНЫ (предметы в учебных планах) ==========

-- Дисциплины 1 курса, 1 семестр (curriculum_id = 1)
INSERT INTO subjects (curriculum_id, name, hours, teacher_id) VALUES
(1, 'Основы программирования (Python)', 144, 3),
(1, 'Математический анализ', 108, 1),
(1, 'Линейная алгебра', 72, 1),
(1, 'Введение в информационные технологии', 72, 2),
(1, 'Английский язык (технический)', 54, NULL);

-- Дисциплины 1 курса, 2 семестр (curriculum_id = 2)
INSERT INTO subjects (curriculum_id, name, hours, teacher_id) VALUES
(2, 'ООП (Java)', 144, 5),
(2, 'Дискретная математика', 108, 3),
(2, 'Алгоритмы и сложность', 90, 3),
(2, 'Web-технологии (основы)', 72, 2);

-- Дисциплины 2 курса, 3 семестр (curriculum_id = 3)
INSERT INTO subjects (curriculum_id, name, hours, teacher_id) VALUES
(3, 'Алгоритмы и структуры данных', 144, 3),
(3, 'Базы данных', 108, 4),
(3, 'Операционные системы', 90, 5),
(3, 'Теория автоматов', 72, 1);

-- Дисциплины 2 курса, 4 семестр (curriculum_id = 4)
INSERT INTO subjects (curriculum_id, name, hours, teacher_id) VALUES
(4, 'Веб-разработка (Full Stack)', 144, 2),
(4, 'Компьютерные сети', 108, 4),
(4, 'Теория вероятностей и статистика', 90, 1);

-- Дисциплины 3 курса, 5 семестр (curriculum_id = 5)
INSERT INTO subjects (curriculum_id, name, hours, teacher_id) VALUES
(5, 'Машинное обучение', 144, 1),
(5, 'Проектирование ПО', 108, 2),
(5, 'Информационная безопасность', 90, 4),
(5, 'Функциональное программирование', 72, 3);

-- Дисциплины 3 курса, 6 семестр (curriculum_id = 6)
INSERT INTO subjects (curriculum_id, name, hours, teacher_id) VALUES
(6, 'Искусственный интеллект', 144, 1),
(6, 'Облачные технологии', 108, 5),
(6, 'DevOps и CI/CD', 90, 2);

-- Дисциплины 4 курса, 7 семестр (curriculum_id = 7)
INSERT INTO subjects (curriculum_id, name, hours, teacher_id) VALUES
(7, 'Распределенные системы', 144, 1),
(7, 'Big Data и аналитика', 108, 4),
(7, 'Дипломное проектирование', 180, 2);

-- Дисциплины 4 курса, 8 семестр (curriculum_id = 8)
INSERT INTO subjects (curriculum_id, name, hours, teacher_id) VALUES
(8, 'Защита дипломных работ', 200, NULL),
(8, 'Производственная практика', 216, NULL);

-- ========== ПОЛЬЗОВАТЕЛИ (для авторизации) ==========
-- Пароль для всех: "password123" (хешированный через bcrypt с salt=10)
-- Хеш: $2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK

-- Администраторы (3 человека)
INSERT INTO users (email, password, role, profile_id) VALUES
('admin@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'admin', NULL),
('admin2@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'admin', NULL),
('admin3@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'admin', NULL);

-- Преподаватели (5 человек, связаны с таблицей teachers)
INSERT INTO users (email, password, role, profile_id) VALUES
('ivanov@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'teacher', 1),
('petrova@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'teacher', 2),
('sidorov@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'teacher', 3),
('kozlova@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'teacher', 4),
('smirnov@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'teacher', 5);

-- Студенты (20 активных студентов, связаны с таблицей students)
INSERT INTO users (email, password, role, profile_id) VALUES
('student1@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 1),
('student2@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 2),
('student3@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 3),
('student4@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 4),
('student5@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 5),
('student6@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 6),
('student7@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 7),
('student8@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 8),
('student9@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 9),
('student10@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 10),
('student11@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 11),
('student12@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 12),
('student13@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 13),
('student14@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 14),
('student15@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 15),
('student16@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 16),
('student17@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 17),
('student18@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 18),
('student19@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 19),
('student20@it-dept.ru', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.8z.Z5HnFvVVKfGvZ2DbU/g7OPMSK', 'student', 20);

-- ================================================
-- ЗАВЕРШЕНИЕ
-- ================================================

-- Вывод статистики
SELECT 'База данных успешно инициализирована!' AS status;
SELECT COUNT(*) AS total_users FROM users;
SELECT COUNT(*) AS total_teachers FROM teachers;
SELECT COUNT(*) AS total_students FROM students WHERE is_graduated = FALSE;
SELECT COUNT(*) AS total_graduates FROM students WHERE is_graduated = TRUE;
SELECT COUNT(*) AS total_curriculums FROM curriculums;
SELECT COUNT(*) AS total_subjects FROM subjects;

-- Конец скрипта
