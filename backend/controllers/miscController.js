// Контроллеры для топ-10 студентов и выпускников
const Student = require('../models/Student');

/**
 * Получить топ-10 студентов
 * GET /api/top10
 */
const getTop10Students = async (req, res) => {
  try {
    const top10 = await Student.getTop10();

    return res.status(200).json({
      success: true,
      count: top10.length,
      data: top10,
    });
  } catch (error) {
    console.error('Ошибка при получении топ-10 студентов:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении топ-10 студентов',
    });
  }
};

/**
 * Получить список выпускников
 * GET /api/graduates?graduation_year=2024
 */
const getGraduates = async (req, res) => {
  try {
    const { graduation_year } = req.query;

    const filters = {};
    if (graduation_year) filters.graduation_year = parseInt(graduation_year);

    const graduates = await Student.getGraduates(filters);

    return res.status(200).json({
      success: true,
      count: graduates.length,
      data: graduates,
    });
  } catch (error) {
    console.error('Ошибка при получении списка выпускников:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении списка выпускников',
    });
  }
};

module.exports = {
  getTop10Students,
  getGraduates,
};
