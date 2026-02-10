// Модель для работы с пользователями (users)
const { pool } = require('../config/db');

/**
 * Найти пользователя по email
 */
const findByEmail = async (email) => {
  const query = 'SELECT * FROM users WHERE email = $1';
  const result = await pool.query(query, [email]);
  return result.rows[0];
};

/**
 * Найти пользователя по ID
 */
const findById = async (id) => {
  const query = 'SELECT id, email, role, profile_id, created_at FROM users WHERE id = $1';
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

/**
 * Создать нового пользователя
 */
const create = async ({ email, password, role, profile_id = null }) => {
  const query = `
    INSERT INTO users (email, password, role, profile_id)
    VALUES ($1, $2, $3, $4)
    RETURNING id, email, role, profile_id, created_at
  `;
  const result = await pool.query(query, [email, password, role, profile_id]);
  return result.rows[0];
};

/**
 * Получить профиль пользователя с деталями (в зависимости от роли)
 */
const getProfile = async (userId) => {
  const query = `
    SELECT 
      u.id,
      u.email,
      u.role,
      u.profile_id,
      CASE
        WHEN u.role = 'teacher' THEN json_build_object(
          'id', t.id,
          'first_name', t.first_name,
          'last_name', t.last_name,
          'middle_name', t.middle_name,
          'position', t.position,
          'photo_url', t.photo_url
        )
        WHEN u.role = 'student' THEN json_build_object(
          'id', s.id,
          'first_name', s.first_name,
          'last_name', s.last_name,
          'middle_name', s.middle_name,
          'course', s.course,
          'group_name', s.group_name,
          'photo_url', s.photo_url,
          'gpa', s.gpa
        )
        ELSE NULL
      END AS profile
    FROM users u
    LEFT JOIN teachers t ON u.role = 'teacher' AND u.profile_id = t.id
    LEFT JOIN students s ON u.role = 'student' AND u.profile_id = s.id
    WHERE u.id = $1
  `;
  const result = await pool.query(query, [userId]);
  return result.rows[0];
};

module.exports = {
  findByEmail,
  findById,
  create,
  getProfile,
};