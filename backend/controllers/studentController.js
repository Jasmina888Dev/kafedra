// Контроллер для работы со студентами
const Student = require('../models/Student');

/**
 * Получить список студентов с фильтрами
 * GET /api/students?course=1&group=ИТ-101
 */
const getAllStudents = async (req, res) => {
  try {
    const { course, group } = req.query;

    const filters = {};
    if (course) filters.course = parseInt(course);
    if (group) filters.group = group;

    const students = await Student.getAll(filters);

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    console.error('Ошибка при получении списка студентов:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении списка студентов',
    });
  }
};

/**
 * Получить студента по ID
 * GET /api/students/:id
 */
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.getById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Студент не найден',
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    console.error('Ошибка при получении студента:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении студента',
    });
  }
};

/**
 * Получить список групп
 * GET /api/students/groups
 */
const getGroups = async (req, res) => {
  try {
    const groups = await Student.getGroups();

    return res.status(200).json({
      success: true,
      count: groups.length,
      data: groups,
    });
  } catch (error) {
    console.error('Ошибка при получении списка групп:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при получении списка групп',
    });
  }
};

/**
 * Создать студента (только для admin)
 * POST /api/students
 */
const createStudent = async (req, res) => {
  try {
    const studentData = req.body;

    const newStudent = await Student.create(studentData);

    return res.status(201).json({
      success: true,
      message: 'Студент успешно создан',
      data: newStudent,
    });
  } catch (error) {
    console.error('Ошибка при создании студента:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при создании студента',
    });
  }
};

/**
 * Обновить студента (только для admin)
 * PUT /api/students/:id
 */
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const studentData = req.body;

    const updatedStudent = await Student.update(id, studentData);

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Студент не найден',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Студент успешно обновлен',
      data: updatedStudent,
    });
  } catch (error) {
    console.error('Ошибка при обновлении студента:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при обновлении студента',
    });
  }
};

/**
 * Удалить студента (только для admin)
 * DELETE /api/students/:id
 */
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedStudent = await Student.deleteById(id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Студент не найден',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Студент успешно удален',
      data: deletedStudent,
    });
  } catch (error) {
    console.error('Ошибка при удалении студента:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка сервера при удалении студента',
    });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  getGroups,
  createStudent,
  updateStudent,
  deleteStudent,
};
