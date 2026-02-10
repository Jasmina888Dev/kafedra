// Контроллер для авторизации
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');

/**
 * Вход в систему (логин)
 * POST /api/auth/login
 */
const login = async (req, res) => {
  try {
    // Валидация входных данных
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Ошибка валидации',
        errors: errors.array(),
      });
    }

    const { email, password } = req.body;

    // Поиск пользователя по email
    const user = await User.findByEmail(email);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Неверный email или пароль',
      });
    }

    // Проверка пароля
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Неверный email или пароль',
      });
    }

    // Генерация JWT токена
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        profile_id: user.profile_id,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    // Получение профиля пользователя
    const userProfile = await User.getProfile(user.id);

    return res.status(200).json({
      success: true,
      message: 'Вход выполнен успешно',
      data: {
        token,
        user: {
          id: userProfile.id,
          email: userProfile.email,
          role: userProfile.role,
          profile: userProfile.profile,
        },
      },
    });
  } catch (error) {
    console.error('Ошибка при входе:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при входе',
    });
  }
};

/**
 * Получить профиль текущего пользователя
 * GET /api/auth/profile
 */
const getProfile = async (req, res) => {
  try {
    // req.user устанавливается в authMiddleware
    const userProfile = await User.getProfile(req.user.id);

    if (!userProfile) {
      return res.status(404).json({
        success: false,
        message: 'Профиль пользователя не найден',
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        id: userProfile.id,
        email: userProfile.email,
        role: userProfile.role,
        profile: userProfile.profile,
      },
    });
  } catch (error) {
    console.error('Ошибка при получении профиля:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении профиля',
    });
  }
};

module.exports = {
  login,
  getProfile,
};
