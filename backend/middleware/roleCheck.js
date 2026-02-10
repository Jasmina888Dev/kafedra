// Middleware для проверки роли пользователя (RBAC)

/**
 * Middleware для проверки роли пользователя
 * @param {string[]} allowedRoles - Массив разрешенных ролей
 * @returns {Function} Middleware функция
 */
const roleCheck = (allowedRoles) => {
  return (req, res, next) => {
    try {
      // Проверяем, что пользователь авторизован (authMiddleware должен быть вызван до этого)
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Пользователь не авторизован',
        });
      }
      
      const userRole = req.user.role;
      
      // Проверяем, есть ли роль пользователя в списке разрешенных
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: 'Доступ запрещен. У вас недостаточно прав',
        });
      }
      
      // Роль подходит - продолжаем
      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Ошибка при проверке прав доступа',
      });
    }
  };
};

/**
 * Предопределенные middleware для каждой роли
 */
const roleMiddleware = {
  // Только для администраторов
  adminOnly: roleCheck(['admin']),
  
  // Для администраторов и преподавателей
  teacherAccess: roleCheck(['admin', 'teacher']),
  
  // Для всех авторизованных пользователей
  authenticated: roleCheck(['admin', 'teacher', 'student']),
};

module.exports = {
  roleCheck,
  ...roleMiddleware,
};
