import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useLoginStatus } from '../components/context/IsLoggedInContext';

const ProtectedRoute = () => {
  const { isLoggedIn } = useLoginStatus();
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
