// Основной Layout компонент с Header
import { Outlet } from 'react-router-dom';
import Header from './Header';
import './Layout.css';

const Layout = () => {
  return (
    <div className="layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>&copy; 2026 Кафедра Информационные технологии. Все права защищены.</p>
      </footer>
    </div>
  );
};

export default Layout;
