// Модель для работы со студентами (students)
const { pool } = require('../config/db');

/**
 * Получить всех студентов с фильтрами
 */
const getAll = async (filters = {}) => {
  let query = `
    SELECT 
      id,
      first_name,
      last_name,
      middle_name,
      course,
      group_name,
      photo_url,
      gpa,
      activity_score,
      created_at
    FROM students
    WHERE is_graduated = FALSE
  `;
  
  const params = [];
  let paramCount = 1;
  
  // Фильтр по курсу
  if (filters.course) {
    query += ` AND course = $${paramCount}`;
    params.push(filters.course);
    paramCount++;
  }
  
  // Фильтр по группе
  if (filters.group) {
    query += ` AND group_name = $${paramCount}`;
    params.push(filters.group);
    paramCount++;
  }
  
  query += ' ORDER BY course, group_name, last_name, first_name';
  
  const result = await pool.query(query, params);
  return result.rows;
};

/**
 * Получить студента по ID
 */
const getById = async (id) => {
  const query = 'SELECT * FROM students WHERE id = $1';
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

/**
 * Получить топ-10 студентов
 */
const getTop10 = async (filters = {}) => {
  const query = `
    SELECT 
      id,
      first_name,
      last_name,
      middle_name,
      course,
      group_name,
      photo_url,
      gpa,
      activity_score,
      (gpa * 0.7 + (activity_score / 100.0 * 5) * 0.3) AS total_score
    FROM students
    WHERE is_graduated = FALSE
    ORDER BY total_score DESC, gpa DESC, activity_score DESC
    LIMIT 10
  `;
  
  const result = await pool.query(query);
  return result.rows;
};

/**
 * Получить выпускников
 */
const getGraduates = async (filters = {}) => {
  let query = `
    SELECT 
      id,
      first_name,
      last_name,
      middle_name,
      group_name,
      photo_url,
      gpa,
      graduation_year
    FROM students
    WHERE is_graduated = TRUE
  `;
  
  const params = [];
  
  // Фильтр по году выпуска
  if (filters.graduation_year) {
    query += ' AND graduation_year = $1';
    params.push(filters.graduation_year);
  }
  
  query += ' ORDER BY graduation_year DESC, last_name, first_name';
  
  const result = await pool.query(query, params);
  return result.rows;
};

/**
 * Создать студента
 */
const create = async (studentData) => {
  const { first_name, last_name, middle_name, course, group_name, photo_url, gpa, activity_score } = studentData;
  
  const query = `
    INSERT INTO students (first_name, last_name, middle_name, course, group_name, photo_url, gpa, activity_score)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *
  `;
  
  const result = await pool.query(query, [
    first_name,
    last_name,
    middle_name,
    course,
    group_name,
    photo_url,
    gpa || 0.0,
    activity_score || 0,
  ]);
  
  return result.rows[0];
};

/**
 * Обновить студента
 */
const update = async (id, studentData) => {
  const { first_name, last_name, middle_name, course, group_name, photo_url, gpa, activity_score } = studentData;
  
  const query = `
    UPDATE students
    SET 
      first_name = COALESCE($1, first_name),
      last_name = COALESCE($2, last_name),
      middle_name = COALESCE($3, middle_name),
      course = COALESCE($4, course),
      group_name = COALESCE($5, group_name),
      photo_url = COALESCE($6, photo_url),
      gpa = COALESCE($7, gpa),
      activity_score = COALESCE($8, activity_score)
    WHERE id = $9
    RETURNING *
  `;
  
  const result = await pool.query(query, [
    first_name,
    last_name,
    middle_name,
    course,
    group_name,
    photo_url,
    gpa,
    activity_score,
    id,
  ]);
  
  return result.rows[0];
};

/**
 * Удалить студента
 */
const deleteById = async (id) => {
  const query = 'DELETE FROM students WHERE id = $1 RETURNING *';
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

/**
 * Получить уникальные группы
 */
const getGroups = async () => {
  const query = `
    SELECT DISTINCT group_name, course
    FROM students
    WHERE is_graduated = FALSE
    ORDER BY course, group_name
  `;
  const result = await pool.query(query);
  return result.rows;
};

module.exports = {
  getAll,
  getById,
  getTop10,
  getGraduates,
  create,
  update,
  deleteById,
  getGroups,
};