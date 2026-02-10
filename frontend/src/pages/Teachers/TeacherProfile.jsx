// Профиль преподавателя
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const TeacherProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeacher();
  }, [id]);

  const loadTeacher = async () => {
    try {
      const response = await api.get(`/teachers/${id}`);
      setTeacher(response.data.data);
    } catch (error) {
      console.error('Ошибка загрузки преподавателя:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!teacher) return <div className="loading">Преподаватель не найден</div>;

  return (
    <div className="profile-page">
      <button onClick={() => navigate(-1)} className="btn-back">← Назад</button>
      
      <div className="profile-header">
        <img src={teacher.photo_url} alt={teacher.last_name} className="profile-photo" />
        <div>
          <h1>{teacher.last_name} {teacher.first_name} {teacher.middle_name}</h1>
          <p className="profile-position">{teacher.position}</p>
        </div>
      </div>

      {teacher.biography && (
        <div className="profile-section">
          <h2>Биография</h2>
          <p>{teacher.biography}</p>
        </div>
      )}

      {teacher.education && (
        <div className="profile-section">
          <h2>Образование</h2>
          <p style={{ whiteSpace: 'pre-line' }}>{teacher.education}</p>
        </div>
      )}

      {teacher.work_experience && (
        <div className="profile-section">
          <h2>Опыт работы</h2>
          <p style={{ whiteSpace: 'pre-line' }}>{teacher.work_experience}</p>
        </div>
      )}

      {teacher.subjects && teacher.subjects.length > 0 && (
        <div className="profile-section">
          <h2>Дисциплины</h2>
          <ul>
            {teacher.subjects.map((subject, idx) => (
              <li key={idx}>{subject.name} ({subject.curriculum_title})</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TeacherProfile;
