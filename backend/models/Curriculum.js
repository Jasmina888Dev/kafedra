// Модель для работы с учебными планами (curriculums)
const { pool } = require('../config/db');

/**
 * Получить все учебные планы с фильтрами
 */
const getAll = async (filters = {}) => {
  let query = `
    SELECT 
      c.*,
      COALESCE(
        json_agg(
          json_build_object(
            'id', s.id,
            'name', s.name,
            'hours', s.hours,
            'teacher_id', s.teacher_id,
            'teacher_name', CONCAT(t.last_name, ' ', t.first_name, ' ', t.middle_name)
          ) ORDER BY s.name
        ) FILTER (WHERE s.id IS NOT NULL),
        '[]'
      ) AS subjects
    FROM curriculums c
    LEFT JOIN subjects s ON s.curriculum_id = c.id
    LEFT JOIN teachers t ON t.id = s.teacher_id
  `;
  
  const params = [];
  const whereClauses = [];
  let paramCount = 1;
  
  // Фильтр по курсу
  if (filters.course) {
    whereClauses.push(`c.course = $${paramCount}`);
    params.push(filters.course);
    paramCount++;
  }
  
  if (whereClauses.length > 0) {
    query += ' WHERE ' + whereClauses.join(' AND ');
  }
  
  query += ' GROUP BY c.id ORDER BY c.course, c.semester';
  
  const result = await pool.query(query, params);
  return result.rows;
};

/**
 * Получить учебный план по ID
 */
const getById = async (id) => {
  const query = `
    SELECT 
      c.*,
      COALESCE(
        json_agg(
          json_build_object(
            'id', s.id,
            'name', s.name,
            'hours', s.hours,
            'teacher_id', s.teacher_id,
            'teacher_name', CONCAT(t.last_name, ' ', t.first_name, ' ', t.middle_name),
            'teacher_position', t.position
          ) ORDER BY s.name
        ) FILTER (WHERE s.id IS NOT NULL),
        '[]'
      ) AS subjects
    FROM curriculums c
    LEFT JOIN subjects s ON s.curriculum_id = c.id
    LEFT JOIN teachers t ON t.id = s.teacher_id
    WHERE c.id = $1
    GROUP BY c.id
  `;
  
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

/**
 * Создать учебный план
 */
const create = async (curriculumData) => {
  const { title, course, semester, description } = curriculumData;
  
  const query = `
    INSERT INTO curriculums (title, course, semester, description)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  
  const result = await pool.query(query, [title, course, semester, description]);
  return result.rows[0];
};

/**
 * Обновить учебный план
 */
const update = async (id, curriculumData) => {
  const { title, course, semester, description } = curriculumData;
  
  const query = `
    UPDATE curriculums
    SET 
      title = COALESCE($1, title),
      course = COALESCE($2, course),
      semester = COALESCE($3, semester),
      description = COALESCE($4, description),
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $5
    RETURNING *
  `;
  
  const result = await pool.query(query, [title, course, semester, description, id]);
  return result.rows[0];
};

/**
 * Удалить учебный план
 */
const deleteById = async (id) => {
  const query = 'DELETE FROM curriculums WHERE id = $1 RETURNING *';
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  deleteById,
};