// Кабинет преподавателя
import { useAuth } from '../../context/AuthContext';

const TeacherDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <h1>Кабинет преподавателя</h1>
      <div className="welcome-card">
        <h2>Добро пожаловать!</h2>
        <p><strong>Email:</strong> {user?.email}</p>
        {user?.profile && (
          <p><strong>ФИО:</strong> {user.profile.last_name} {user.profile.first_name} {user.profile.middle_name}</p>
        )}
      </div>
      <div className="dashboard-info">
        <h3>Ваши возможности:</h3>
        <ul>
          <li>Просмотр учебных планов кафедры</li>
          <li>Просмотр списка студентов</li>
          <li>Просмотр профилей коллег</li>
        </ul>
      </div>
    </div>
  );
};

export default TeacherDashboard;
