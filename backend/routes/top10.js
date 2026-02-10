// Маршруты для топ-10 студентов
const express = require('express');
const router = express.Router();

const miscController = require('../controllers/miscController');
const authMiddleware = require('../middleware/auth');
const { authenticated } = require('../middleware/roleCheck');

/**
 * @route   GET /api/top10
 * @desc    Получить топ-10 студентов
 * @access  Private (все авторизованные)
 */
router.get('/', authMiddleware, authenticated, miscController.getTop10Students);

module.exports = router;
