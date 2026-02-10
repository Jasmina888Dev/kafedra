// Список студентов
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import './Students.css';

const StudentsList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState('');

  useEffect(() => {
    loadStudents();
  }, [course]);

  const loadStudents = async () => {
    try {
      const url = course ? `/students?course=${course}` : '/students';
      const response = await api.get(url);
      setStudents(response.data.data || []);
    } catch (error) {
      console.error('Ошибка загрузки студентов:', error);
    } finally {
      setLoading(false);
    }
  };

  // Группировка студентов по курсам и группам
  const groupedStudents = students.reduce((acc, student) => {
    const key = `${student.course} курс - ${student.group_name}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(student);
    return acc;
  }, {});

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="students-page">
      <h1>Студенты кафедры</h1>
      
      <div className="filters">
        <label>Фильтр по курсу:</label>
        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="">Все курсы</option>
          <option value="1">1 курс</option>
          <option value="2">2 курс</option>
          <option value="3">3 курс</option>
          <option value="4">4 курс</option>
        </select>
      </div>

      {Object.entries(groupedStudents).map(([group, students]) => (
        <div key={group} className="student-group">
          <h2>{group}</h2>
          <div className="students-grid">
            {students.map((student) => (
              <Link to={`/students/${student.id}`} key={student.id} className="student-card">
                <img src={student.photo_url} alt={student.last_name} className="student-photo" />
                <h3>{student.last_name} {student.first_name}</h3>
                <p>Средний балл: {student.gpa}</p>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentsList;
