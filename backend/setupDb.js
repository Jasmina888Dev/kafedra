// // setupDb.js
// import pkg from "pg";
// import dotenv from "dotenv";
// dotenv.config();

// const { Client } = pkg;

// // Admin аркылуу туташуу (Postgres орноткон кезде түзүлгөн admin)
// const client = new Client({
//   user: "postgres", // сенин PostgreSQL админ колдонуучуң
//   host: "localhost",
//   password: "сенин_admin_пароль", // сенин PostgreSQL админ паролу
//   port: 5432,
// });

// const setup = async () => {
//   try {
//     await client.connect();
//     console.log("🔹 Postgres менен байланышты түздүк");

//     // Колдонуучу түзүү
//     await client.query("CREATE USER it_admin WITH PASSWORD 'password123'");
//     console.log("✅ Колдонуучу it_admin түзүлдү");

//     // База түзүү
//     await client.query("CREATE DATABASE it_department_db");
//     console.log("✅ База it_department_db түзүлдү");

//     // Колдонуучуга бардык privileges берүү
//     await client.query(
//       "GRANT ALL PRIVILEGES ON DATABASE it_department_db TO it_admin",
//     );
//     console.log("✅ it_adminге privileges берилди");

//     await client.end();
//     console.log("🎉 Бардыгы даяр, туташуу жабылды");
//   } catch (error) {
//     console.error("❌ Каталык:", error.message);
//     await client.end();
//   }
// };

// setup();
