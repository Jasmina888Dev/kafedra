// Учебные планы
import { useState, useEffect } from 'react';
import api from '../../services/api';
import './Curriculums.css';

const CurriculumsList = () => {
  const [curriculums, setCurriculums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState('');

  useEffect(() => {
    loadCurriculums();
  }, [course]);

  const loadCurriculums = async () => {
    try {
      const url = course ? `/curriculums?course=${course}` : '/curriculums';
      const response = await api.get(url);
      setCurriculums(response.data.data || []);
    } catch (error) {
      console.error('Ошибка загрузки планов:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="curriculums-page">
      <h1>Учебные планы</h1>
      
      <div className="filters">
        <label>Курс:</label>
        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="">Все курсы</option>
          <option value="1">1 курс</option>
          <option value="2">2 курс</option>
          <option value="3">3 курс</option>
          <option value="4">4 курс</option>
        </select>
      </div>

      <div className="curriculums-list">
        {curriculums.map((curr) => (
          <div key={curr.id} className="curriculum-card">
            <h2>{curr.title}</h2>
            <p className="curriculum-meta">Курс: {curr.course} | Семестр: {curr.semester}</p>
            {curr.description && <p className="curriculum-desc">{curr.description}</p>}
            
            {curr.subjects && curr.subjects.length > 0 && (
              <div className="subjects-list">
                <h3>Дисциплины:</h3>
                <ul>
                  {curr.subjects.map((subject, idx) => (
                    <li key={idx}>
                      <strong>{subject.name}</strong> ({subject.hours} часов)
                      {subject.teacher_name && <span> - {subject.teacher_name}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurriculumsList;
