// // Конфигурация подключения к базе данных PostgreSQL
// const { Pool } = require('pg');
// require('dotenv').config();

// // Создаем пул подключений к PostgreSQL
// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   max: 20, // Максимальное количество подключений в пуле
//   idleTimeoutMillis: 30000, // Время ожидания перед закрытием неактивного подключения
//   connectionTimeoutMillis: 2000, // Время ожидания подключения
// });

// // Обработчик успешного подключения
// pool.on('connect', () => {
//   console.log('✅ Подключение к базе данных PostgreSQL установлено');
// });

// // Обработчик ошибок подключения
// pool.on('error', (err) => {
//   console.error('❌ Неожиданная ошибка подключения к базе данных:', err);
//   process.exit(-1);
// });

// // Функция для тестирования подключения
// const testConnection = async () => {
//   try {
//     const client = await pool.connect();
//     const result = await client.query('SELECT NOW()');
//     console.log('🕐 Время сервера БД:', result.rows[0].now);
//     client.release();
//     return true;
//   } catch (error) {
//     console.error('❌ Ошибка при подключении к базе данных:', error.message);
//     return false;
//   }
// };

// module.exports = {
//   pool,
//   testConnection,
// };

// require("dotenv").config();
// const { Pool } = require("pg");

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   password: process.env.DATABASE_URL
//     ? new URL(process.env.DATABASE_URL).password
//     : undefined,
// });

// pool
//   .connect()
//   .then(() => console.log("✅ Postgresке ийгиликтүү туташты"))
//   .catch((err) => console.error("❌ DB ката:", err));







// ===========================


// config/db.js
import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "kafedra",
  password: "1234",
  port: 5432,
});

// Тест туташуу функциясы
export async function testConnection() {
  try {
    await pool.connect();
    console.log("✅ Postgresке ийгиликтүү туташты");
  } catch (err) {
    console.error("❌ DBге туташууда ката:", err);
  }
}

export default pool;
