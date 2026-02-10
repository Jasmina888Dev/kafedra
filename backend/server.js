

// import express from "express";
// import pool, { testConnection } from "./config/db.js";

// const app = express();
// const PORT = 5000;

// testConnection(); // сервер башталаары менен туташууну текшерет

// app.get("/", async (req, res) => {
  //   try {
    //     const result = await pool.query("SELECT NOW()");
    //     res.send(result.rows);
    //   } catch (err) {
      //     res.status(500).send(err.message);
      //   }
      // });
      
// app.listen(PORT, () => {
  //   console.log(`Server иштеп жатат: http://localhost:${PORT}`);
  // });
  
  // =======================================================

import express from "express";
import cors from "cors";
import pool, { testConnection } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config(); // .env файлдан окуйт

const app = express();
const PORT = process.env.PORT || 5000; // эгер .env жок болсо 5000 колдонулат

app.use(cors());
app.use(express.json());

testConnection();

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.send(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;

  const users = [
    { email: "admin@it-dept.ru", password: "password123", role: "admin" },
    { email: "ivanov@it-dept.ru", password: "password123", role: "teacher" },
    { email: "student1@it-dept.ru", password: "password123", role: "student" },
  ];

  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    return res.json({
      success: true,
      data: { token: "fake-jwt-token", user },
    });
  }

  res.status(401).json({ success: false, message: "Неверные данные" });
});

app.listen(PORT, () => {
  console.log(`Server иштеп жатат: http://localhost:${PORT}`);
});
