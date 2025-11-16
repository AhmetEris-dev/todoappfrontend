import { Route, Routes } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import LoginPage from '../pages/Login/LoginPage';
import RegisterPage from '../pages/Register/RegisterPage';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import TasksPage from '../pages/Tasks/TasksPage';
import ProfilePage from '../pages/Profile/ProfilePage';

function AppRoutes() {
  return (
    <Routes>
      {/* 🔐 Public routes (AuthLayout ile) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* 🔒 Private routes (MainLayout ile) */}
      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Default yönlendirme */}
      <Route path="*" element={<LoginPage />} />
    </Routes>
  );
}

export default AppRoutes;
