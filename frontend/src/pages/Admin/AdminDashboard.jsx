// Страница кабинета администратора
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    teachers: 0,
    students: 0,
    curriculums: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [teachersRes, studentsRes, curriculumsRes] = await Promise.all([
        api.get('/teachers'),
        api.get('/students'),
        api.get('/curriculums'),
      ]);
      
      setStats({
        teachers: teachersRes.data.count || 0,
        students: studentsRes.data.count || 0,
        curriculums: curriculumsRes.data.count || 0,
      });
    } catch (error) {
      console.error('Ошибка загрузки статистики:', error);
    }
  };

  return (
    <div className="dashboard">
      <h1>Кабинет администратора</h1>
      
      <div className="welcome-card">
        <h2>Добро пожаловать, {user?.email}!</h2>
        <p>Вы вошли как администратор системы</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👨‍🏫</div>
          <div className="stat-info">
            <h3>{stats.teachers}</h3>
            <p>Преподавателей</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👨‍🎓</div>
          <div className="stat-info">
            <h3>{stats.students}</h3>
            <p>Студентов</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-info">
            <h3>{stats.curriculums}</h3>
            <p>Учебных планов</p>
          </div>
        </div>
      </div>

      <div className="dashboard-info">
        <h3>Возможности администратора:</h3>
        <ul>
          <li>Управление преподавателями (создание, редактирование, удаление)</li>
          <li>Управление студентами</li>
          <li>Управление учебными планами</li>
          <li>Просмотр всех разделов портала</li>
          <li>Полный доступ ко всем данным системы</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;
