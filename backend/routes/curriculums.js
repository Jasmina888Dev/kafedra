// Маршруты для работы с учебными планами
const express = require('express');
const router = express.Router();

const curriculumController = require('../controllers/curriculumController');
const authMiddleware = require('../middleware/auth');
const { adminOnly, authenticated } = require('../middleware/roleCheck');

/**
 * @route   GET /api/curriculums
 * @desc    Получить список учебных планов (с фильтрами)
 * @access  Private (все авторизованные)
 */
router.get('/', authMiddleware, authenticated, curriculumController.getAllCurriculums);

/**
 * @route   GET /api/curriculums/:id
 * @desc    Получить учебный план по ID
 * @access  Private (все авторизованные)
 */
router.get('/:id', authMiddleware, authenticated, curriculumController.getCurriculumById);

/**
 * @route   POST /api/curriculums
 * @desc    Создать новый учебный план
 * @access  Private (только admin)
 */
router.post('/', authMiddleware, adminOnly, curriculumController.createCurriculum);

/**
 * @route   PUT /api/curriculums/:id
 * @desc    Обновить учебный план
 * @access  Private (только admin)
 */
router.put('/:id', authMiddleware, adminOnly, curriculumController.updateCurriculum);

/**
 * @route   DELETE /api/curriculums/:id
 * @desc    Удалить учебный план
 * @access  Private (только admin)
 */
router.delete('/:id', authMiddleware, adminOnly, curriculumController.deleteCurriculum);

module.exports = router;
