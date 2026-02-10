// services/auth.js
import api from "./api";

/**
 * Вход в систему
 */
export const login = async (email, password) => {
  const response = await api.post("/auth/login", { email, password });
  return response.data;
};

/**
 * Получить профиль текущего пользователя
 */
export const getProfile = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};

/**
 * Выход из системы
 */
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

/**
 * Проверка авторизации
 */
export const isAuthenticated = () => !!localStorage.getItem("token");

/**
 * Получить данные пользователя из localStorage
 */
export const getUser = () => {
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
};

/**
 * Сохранить токен и данные пользователя
 */
export const saveAuthData = (token, user) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};
