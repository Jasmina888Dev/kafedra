// Контекст авторизации для глобального управления состоянием пользователя
import { createContext, useState, useContext, useEffect } from 'react';
import { getUser, saveAuthData, logout as authLogout } from '../services/auth';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Инициализация: проверка наличия пользователя в localStorage
  useEffect(() => {
    const storedUser = getUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  // Функция входа
  const login = (token, userData) => {
    saveAuthData(token, userData);
    setUser(userData);
  };

  // Функция выхода
  const logout = () => {
    authLogout();
    setUser(null);
  };

  // Проверка роли пользователя
  const hasRole = (role) => {
    return user?.role === role;
  };

  // Проверка наличия одной из ролей
  const hasAnyRole = (roles) => {
    return roles.includes(user?.role);
  };

  const value = {
    user,
    loading,
    login,
    logout,
    hasRole,
    hasAnyRole,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
