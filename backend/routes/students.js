// Маршруты для работы со студентами
const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');
const authMiddleware = require('../middleware/auth');
const { adminOnly, authenticated } = require('../middleware/roleCheck');

/**
 * @route   GET /api/students/groups
 * @desc    Получить список групп
 * @access  Private (все авторизованные)
 */
router.get('/groups', authMiddleware, authenticated, studentController.getGroups);

/**
 * @route   GET /api/students
 * @desc    Получить список студентов (с фильтрами)
 * @access  Private (все авторизованные)
 */
router.get('/', authMiddleware, authenticated, studentController.getAllStudents);

/**
 * @route   GET /api/students/:id
 * @desc    Получить студента по ID
 * @access  Private (все авторизованные)
 */
router.get('/:id', authMiddleware, authenticated, studentController.getStudentById);

/**
 * @route   POST /api/students
 * @desc    Создать нового студента
 * @access  Private (только admin)
 */
router.post('/', authMiddleware, adminOnly, studentController.createStudent);

/**
 * @route   PUT /api/students/:id
 * @desc    Обновить студента
 * @access  Private (только admin)
 */
router.put('/:id', authMiddleware, adminOnly, studentController.updateStudent);

/**
 * @route   DELETE /api/students/:id
 * @desc    Удалить студента
 * @access  Private (только admin)
 */
router.delete('/:id', authMiddleware, adminOnly, studentController.deleteStudent);

module.exports = router;
