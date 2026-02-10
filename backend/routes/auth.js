// Маршруты для авторизации
const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

/**
 * @route   POST /api/auth/login
 * @desc    Вход в систему
 * @access  Public
 */
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Введите корректный email'),
    body('password').notEmpty().withMessage('Пароль обязателен'),
  ],
  authController.login
);

/**
 * @route   GET /api/auth/profile
 * @desc    Получить профиль текущего пользователя
 * @access  Private
 */
router.get('/profile', authMiddleware, authController.getProfile);

module.exports = router;
