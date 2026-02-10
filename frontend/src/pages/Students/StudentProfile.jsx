// Профиль студента
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const StudentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudent();
  }, [id]);

  const loadStudent = async () => {
    try {
      const response = await api.get(`/students/${id}`);
      setStudent(response.data.data);
    } catch (error) {
      console.error('Ошибка загрузки студента:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!student) return <div className="loading">Студент не найден</div>;

  return (
    <div className="profile-page">
      <button onClick={() => navigate(-1)} className="btn-back">← Назад</button>
      
      <div className="profile-header">
        <img src={student.photo_url} alt={student.last_name} className="profile-photo" />
        <div>
          <h1>{student.last_name} {student.first_name} {student.middle_name}</h1>
          <p className="profile-position">{student.course} курс, группа {student.group_name}</p>
        </div>
      </div>

      <div className="profile-section">
        <h2>Академическая успеваемость</h2>
        <p><strong>Средний балл:</strong> {student.gpa}</p>
        <p><strong>Балл активности:</strong> {student.activity_score}</p>
      </div>
    </div>
  );
};

export default StudentProfile;
