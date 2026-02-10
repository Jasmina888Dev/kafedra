// Главный компонент приложения с маршрутизацией
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import RoleRoute from './components/RoleRoute';
import Layout from './components/Layout/Layout';

// Страницы
import Login from './pages/Login';
import AdminDashboard from './pages/Admin/AdminDashboard';
import TeacherDashboard from './pages/Teacher/TeacherDashboard';
import StudentDashboard from './pages/Student/StudentDashboard';
import TeachersList from './pages/Teachers/TeachersList';
import TeacherProfile from './pages/Teachers/TeacherProfile';
import StudentsList from './pages/Students/StudentsList';
import StudentProfile from './pages/Students/StudentProfile';
import CurriculumsList from './pages/Curriculums/CurriculumsList';
import Top10 from './pages/Top10';
import Graduates from './pages/Graduates';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Публичная страница входа */}
          <Route path="/login" element={<Login />} />

          {/* Защищенные маршруты */}
          <Route element={<PrivateRoute />}>
            <Route element={<Layout />}>
              {/* Кабинеты по ролям */}
              <Route path="/admin" element={<RoleRoute role="admin"><AdminDashboard /></RoleRoute>} />
              <Route path="/teacher" element={<RoleRoute role="teacher"><TeacherDashboard /></RoleRoute>} />
              <Route path="/student" element={<RoleRoute role="student"><StudentDashboard /></RoleRoute>} />

              {/* Общие страницы */}
              <Route path="/teachers" element={<TeachersList />} />
              <Route path="/teachers/:id" element={<TeacherProfile />} />
              <Route path="/students" element={<StudentsList />} />
              <Route path="/students/:id" element={<StudentProfile />} />
              <Route path="/curriculums" element={<CurriculumsList />} />
              <Route path="/top10" element={<Top10 />} />
              <Route path="/graduates" element={<Graduates />} />
            </Route>
          </Route>

          {/* Редирект на login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
