// Компонент Header (шапка сайта)
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logo from "./../../image/group.png";
import "./Header.css";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Определяем путь к кабинету в зависимости от роли
  const getDashboardPath = () => {
    if (user?.role === "admin") return "/admin";
    if (user?.role === "teacher") return "/teacher";
    if (user?.role === "student") return "/student";
    return "/";
  };

  const getRoleName = () => {
    if (user?.role === "admin") return "Администратор";
    if (user?.role === "teacher") return "Преподаватель";
    if (user?.role === "student") return "Студент";
    return "";
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <Link to={getDashboardPath()}>
            <img
              src={logo}
              alt=""
              style={{
                width: "50px",
              }}
            />
          </Link>
        </div>

        <nav className="header-nav">
          <Link to="/teachers" className="nav-link">
            Преподаватели
          </Link>
          <Link to="/students" className="nav-link">
            Студенты
          </Link>
          <Link to="/curriculums" className="nav-link">
            Учебные планы
          </Link>
          <Link to="/top10" className="nav-link">
            Топ-10
          </Link>
          <Link to="/graduates" className="nav-link">
            Выпускники
          </Link>
        </nav>

        <div className="header-user">
          <div className="user-info">
            <span className="user-role">{getRoleName()}</span>
            <span className="user-email">{user?.email}</span>
          </div>
          <Link to={getDashboardPath()} className="btn-dashboard">
            Кабинет
          </Link>
          <button onClick={handleLogout} className="btn-logout">
            Выйти
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
