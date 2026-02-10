// Кабинет студента
import { useAuth } from '../../context/AuthContext';

const StudentDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <h1>Кабинет студента</h1>
      <div className="welcome-card">
        <h2>Добро пожаловать!</h2>
        <p><strong>Email:</strong> {user?.email}</p>
        {user?.profile && (
          <>
            <p><strong>ФИО:</strong> {user.profile.last_name} {user.profile.first_name} {user.profile.middle_name}</p>
            <p><strong>Курс:</strong> {user.profile.course}</p>
            <p><strong>Группа:</strong> {user.profile.group_name}</p>
            <p><strong>Средний балл:</strong> {user.profile.gpa}</p>
          </>
        )}
      </div>
      <div className="dashboard-info">
        <h3>Онлайн-дневник:</h3>
        <ul>
          <li>Учебный план вашего курса</li>
          <li>Список дисциплин</li>
          <li>Преподаватели</li>
          <li>Рейтинг студентов</li>
        </ul>
      </div>
    </div>
  );
};

export default StudentDashboard;
