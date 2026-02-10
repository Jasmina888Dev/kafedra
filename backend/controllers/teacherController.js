// Контроллер для работы с преподавателями
const Teacher = require('../models/Teacher');

/**
 * Получить список всех преподавателей
 * GET /api/teachers
 */
const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.getAll();

    return res.status(200).json({
      success: true,
      count: teachers.length,
      data: teachers,
    });
  } catch (error) {
    console.error('Ошибка при получении списка преподавателей:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении списка преподавателей',
    });
  }
};

/**
 * Получить преподавателя по ID
 * GET /api/teachers/:id
 */
const getTeacherById = async (req, res) => {
  try {
    const { id } = req.params;

    const teacher = await Teacher.getById(id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Преподаватель не найден',
      });
    }

    return res.status(200).json({
      success: true,
      data: teacher,
    });
  } catch (error) {
    console.error('Ошибка при получении преподавателя:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении преподавателя',
    });
  }
};

/**
 * Создать нового преподавателя (только для admin)
 * POST /api/teachers
 */
const createTeacher = async (req, res) => {
  try {
    const teacherData = req.body;

    const newTeacher = await Teacher.create(teacherData);

    return res.status(201).json({
      success: true,
      message: 'Преподаватель успешно создан',
      data: newTeacher,
    });
  } catch (error) {
    console.error('Ошибка при создании преподавателя:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при создании преподавателя',
    });
  }
};

/**
 * Обновить преподавателя (только для admin)
 * PUT /api/teachers/:id
 */
const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const teacherData = req.body;

    const updatedTeacher = await Teacher.update(id, teacherData);

    if (!updatedTeacher) {
      return res.status(404).json({
        success: false,
        message: 'Преподаватель не найден',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Преподаватель успешно обновлен',
      data: updatedTeacher,
    });
  } catch (error) {
    console.error('Ошибка при обновлении преподавателя:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при обновлении преподавателя',
    });
  }
};

/**
 * Удалить преподавателя (только для admin)
 * DELETE /api/teachers/:id
 */
const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTeacher = await Teacher.deleteById(id);

    if (!deletedTeacher) {
      return res.status(404).json({
        success: false,
        message: 'Преподаватель не найден',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Преподаватель успешно удален',
      data: deletedTeacher,
    });
  } catch (error) {
    console.error('Ошибка при удалении преподавателя:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при удалении преподавателя',
    });
  }
};

module.exports = {
  getAllTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};
