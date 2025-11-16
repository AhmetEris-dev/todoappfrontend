import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAuthToken } from '../store/features/auth/authSlice';

const PrivateRoute: React.FC = () => {
  const token = useSelector(selectAuthToken);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
