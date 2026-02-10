// Модель для работы с преподавателями (teachers)
const { pool } = require('../config/db');

/**
 * Получить всех преподавателей
 */
const getAll = async () => {
  const query = `
    SELECT 
      id,
      first_name,
      last_name,
      middle_name,
      position,
      photo_url,
      created_at
    FROM teachers
    ORDER BY last_name, first_name
  `;
  const result = await pool.query(query);
  return result.rows;
};

/**
 * Получить преподавателя по ID
 */
const getById = async (id) => {
  const query = `
    SELECT 
      t.*,
      COALESCE(
        json_agg(
          json_build_object(
            'id', s.id,
            'name', s.name,
            'curriculum_title', c.title,
            'course', c.course
          )
        ) FILTER (WHERE s.id IS NOT NULL),
        '[]'
      ) AS subjects
    FROM teachers t
    LEFT JOIN subjects s ON s.teacher_id = t.id
    LEFT JOIN curriculums c ON c.id = s.curriculum_id
    WHERE t.id = $1
    GROUP BY t.id
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

/**
 * Создать преподавателя
 */
const create = async (teacherData) => {
  const { first_name, last_name, middle_name, position, photo_url, biography, education, work_experience } = teacherData;
  
  const query = `
    INSERT INTO teachers (first_name, last_name, middle_name, position, photo_url, biography, education, work_experience)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *
  `;
  
  const result = await pool.query(query, [
    first_name,
    last_name,
    middle_name,
    position,
    photo_url,
    biography,
    education,
    work_experience,
  ]);
  
  return result.rows[0];
};

/**
 * Обновить преподавателя
 */
const update = async (id, teacherData) => {
  const { first_name, last_name, middle_name, position, photo_url, biography, education, work_experience } = teacherData;
  
  const query = `
    UPDATE teachers
    SET 
      first_name = COALESCE($1, first_name),
      last_name = COALESCE($2, last_name),
      middle_name = COALESCE($3, middle_name),
      position = COALESCE($4, position),
      photo_url = COALESCE($5, photo_url),
      biography = COALESCE($6, biography),
      education = COALESCE($7, education),
      work_experience = COALESCE($8, work_experience)
    WHERE id = $9
    RETURNING *
  `;
  
  const result = await pool.query(query, [
    first_name,
    last_name,
    middle_name,
    position,
    photo_url,
    biography,
    education,
    work_experience,
    id,
  ]);
  
  return result.rows[0];
};

/**
 * Удалить преподавателя
 */
const deleteById = async (id) => {
  const query = 'DELETE FROM teachers WHERE id = $1 RETURNING *';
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