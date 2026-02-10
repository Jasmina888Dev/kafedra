// Список преподавателей
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import './Teachers.css';

const TeachersList = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      const response = await api.get('/teachers');
      setTeachers(response.data.data || []);
    } catch (error) {
      console.error('Ошибка загрузки преподавателей:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="teachers-page">
      <h1>Преподаватели кафедры</h1>
      <div className="teachers-grid">
        {teachers.map((teacher) => (
          <Link to={`/teachers/${teacher.id}`} key={teacher.id} className="teacher-card">
            <img src={teacher.photo_url} alt={teacher.last_name} className="teacher-photo" />
            <h3>{teacher.last_name} {teacher.first_name} {teacher.middle_name}</h3>
            <p className="teacher-position">{teacher.position}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TeachersList;
