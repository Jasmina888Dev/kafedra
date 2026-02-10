// Топ-10 студентов
import { useState, useEffect } from 'react';
import api from '../services/api';
import './Top10.css';

const Top10 = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTop10();
  }, []);

  const loadTop10 = async () => {
    try {
      const response = await api.get('/top10');
      setStudents(response.data.data || []);
    } catch (error) {
      console.error('Ошибка загрузки топ-10:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="top10-page">
      <h1>🏆 Топ-10 студентов</h1>
      <p className="subtitle">Рейтинг лучших студентов кафедры</p>

      <div className="top10-table">
        <table>
          <thead>
            <tr>
              <th>Место</th>
              <th>Фото</th>
              <th>ФИО</th>
              <th>Курс</th>
              <th>Группа</th>
              <th>Средний балл</th>
              <th>Активность</th>
              <th>Итого</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student.id} className={index < 3 ? 'top-3' : ''}>
                <td className="rank">{index + 1}</td>
                <td><img src={student.photo_url} alt={student.last_name} className="table-photo" /></td>
                <td className="name">{student.last_name} {student.first_name} {student.middle_name}</td>
                <td>{student.course}</td>
                <td>{student.group_name}</td>
                <td className="gpa">{student.gpa}</td>
                <td>{student.activity_score}</td>
                <td className="total">{student.total_score?.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Top10;
