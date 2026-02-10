// Выпускники
import { useState, useEffect } from 'react';
import api from '../services/api';

const Graduates = () => {
  const [graduates, setGraduates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState('');

  useEffect(() => {
    loadGraduates();
  }, [year]);

  const loadGraduates = async () => {
    try {
      const url = year ? `/graduates?graduation_year=${year}` : '/graduates';
      const response = await api.get(url);
      setGraduates(response.data.data || []);
    } catch (error) {
      console.error('Ошибка загрузки выпускников:', error);
    } finally {
      setLoading(false);
    }
  };

  const years = [...new Set(graduates.map(g => g.graduation_year))].sort().reverse();

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="graduates-page">
      <h1>Выпускники кафедры</h1>
      
      <div className="filters">
        <label>Год выпуска:</label>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">Все годы</option>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <div className="top10-table">
        <table>
          <thead>
            <tr>
              <th>Фото</th>
              <th>ФИО</th>
              <th>Группа</th>
              <th>Средний балл</th>
              <th>Год выпуска</th>
            </tr>
          </thead>
          <tbody>
            {graduates.map((graduate) => (
              <tr key={graduate.id}>
                <td><img src={graduate.photo_url} alt={graduate.last_name} className="table-photo" /></td>
                <td className="name">{graduate.last_name} {graduate.first_name} {graduate.middle_name}</td>
                <td>{graduate.group_name}</td>
                <td className="gpa">{graduate.gpa}</td>
                <td>{graduate.graduation_year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Graduates;
