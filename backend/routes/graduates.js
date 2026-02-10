// Маршруты для выпускников
const express = require('express');
const router = express.Router();

const miscController = require('../controllers/miscController');
const authMiddleware = require('../middleware/auth');
const { authenticated } = require('../middleware/roleCheck');

/**
 * @route   GET /api/graduates
 * @desc    Получить список выпускников (с фильтрами)
 * @access  Private (все авторизованные)
 */
router.get('/', authMiddleware, authenticated, miscController.getGraduates);

module.exports = router;
