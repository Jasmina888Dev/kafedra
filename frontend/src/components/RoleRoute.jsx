// Компонент для проверки роли пользователя
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RoleRoute = ({ children, role }) => {
  const { user } = useAuth();

  // Если роль не совпадает - показываем страницу 403
  if (user && user.role !== role) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh',
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: '72px', color: '#dc3545', margin: '0' }}>403</h1>
        <h2 style={{ color: '#003366', marginTop: '20px' }}>Доступ запрещен</h2>
        <p style={{ color: '#666', marginTop: '10px' }}>
          У вас недостаточно прав для просмотра этой страницы
        </p>
      </div>
    );
  }

  return children;
};

export default RoleRoute;
