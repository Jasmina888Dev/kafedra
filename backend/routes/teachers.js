// Маршруты для работы с преподавателями
const express = require('express');
const router = express.Router();

const teacherController = require('../controllers/teacherController');
const authMiddleware = require('../middleware/auth');
const { adminOnly, authenticated } = require('../middleware/roleCheck');

/**
 * @route   GET /api/teachers
 * @desc    Получить список всех преподавателей
 * @access  Private (все авторизованные)
 */
router.get('/', authMiddleware, authenticated, teacherController.getAllTeachers);

/**
 * @route   GET /api/teachers/:id
 * @desc    Получить преподавателя по ID
 * @access  Private (все авторизованные)
 */
router.get('/:id', authMiddleware, authenticated, teacherController.getTeacherById);

/**
 * @route   POST /api/teachers
 * @desc    Создать нового преподавателя
 * @access  Private (только admin)
 */
router.post('/', authMiddleware, adminOnly, teacherController.createTeacher);

/**
 * @route   PUT /api/teachers/:id
 * @desc    Обновить преподавателя
 * @access  Private (только admin)
 */
router.put('/:id', authMiddleware, adminOnly, teacherController.updateTeacher);

/**
 * @route   DELETE /api/teachers/:id
 * @desc    Удалить преподавателя
 * @access  Private (только admin)
 */
router.delete('/:id', authMiddleware, adminOnly, teacherController.deleteTeacher);

module.exports = router;
