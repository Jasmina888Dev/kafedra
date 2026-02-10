// Middleware для проверки JWT токена
const jwt = require('jsonwebtoken');

/**
 * Middleware для аутентификации пользователя через JWT токен
 * Проверяет наличие и валидность токена в заголовке Authorization
 */
const authMiddleware = (req, res, next) => {
  try {
    // Получаем токен из заголовка Authorization
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: 'Токен авторизации не предоставлен',
      });
    }
    
    // Токен должен быть в формате: "Bearer <token>"
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Неверный формат токена',
      });
    }
    
    // Проверяем токен
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Добавляем данные пользователя в запрос
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
      profile_id: decoded.profile_id,
    };
    
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Недействительный токен',
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Срок действия токена истек',
      });
    }
    
    return res.status(500).json({
      success: false,
      message: 'Ошибка при проверке токена',
    });
  }
};

module.exports = authMiddleware;
