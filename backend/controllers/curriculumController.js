// Контроллер для работы с учебными планами
const Curriculum = require('../models/Curriculum');

/**
 * Получить список учебных планов с фильтрами
 * GET /api/curriculums?course=1
 */
const getAllCurriculums = async (req, res) => {
  try {
    const { course } = req.query;

    const filters = {};
    if (course) filters.course = parseInt(course);

    const curriculums = await Curriculum.getAll(filters);

    return res.status(200).json({
      success: true,
      count: curriculums.length,
      data: curriculums,
    });
  } catch (error) {
    console.error('Ошибка при получении списка учебных планов:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении списка учебных планов',
    });
  }
};

/**
 * Получить учебный план по ID
 * GET /api/curriculums/:id
 */
const getCurriculumById = async (req, res) => {
  try {
    const { id } = req.params;

    const curriculum = await Curriculum.getById(id);

    if (!curriculum) {
      return res.status(404).json({
        success: false,
        message: 'Учебный план не найден',
      });
    }

    return res.status(200).json({
      success: true,
      data: curriculum,
    });
  } catch (error) {
    console.error('Ошибка при получении учебного плана:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении учебного плана',
    });
  }
};

/**
 * Создать учебный план (только для admin)
 * POST /api/curriculums
 */
const createCurriculum = async (req, res) => {
  try {
    const curriculumData = req.body;

    const newCurriculum = await Curriculum.create(curriculumData);

    return res.status(201).json({
      success: true,
      message: 'Учебный план успешно создан',
      data: newCurriculum,
    });
  } catch (error) {
    console.error('Ошибка при создании учебного плана:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при создании учебного плана',
    });
  }
};

/**
 * Обновить учебный план (только для admin)
 * PUT /api/curriculums/:id
 */
const updateCurriculum = async (req, res) => {
  try {
    const { id } = req.params;
    const curriculumData = req.body;

    const updatedCurriculum = await Curriculum.update(id, curriculumData);

    if (!updatedCurriculum) {
      return res.status(404).json({
        success: false,
        message: 'Учебный план не найден',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Учебный план успешно обновлен',
      data: updatedCurriculum,
    });
  } catch (error) {
    console.error('Ошибка при обновлении учебного плана:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при обновлении учебного плана',
    });
  }
};

/**
 * Удалить учебный план (только для admin)
 * DELETE /api/curriculums/:id
 */
const deleteCurriculum = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCurriculum = await Curriculum.deleteById(id);

    if (!deletedCurriculum) {
      return res.status(404).json({
        success: false,
        message: 'Учебный план не найден',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Учебный план успешно удален',
      data: deletedCurriculum,
    });
  } catch (error) {
    console.error('Ошибка при удалении учебного плана:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при удалении учебного плана',
    });
  }
};

module.exports = {
  getAllCurriculums,
  getCurriculumById,
  createCurriculum,
  updateCurriculum,
  deleteCurriculum,
};
