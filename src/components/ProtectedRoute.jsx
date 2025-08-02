import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useAuth();
  
  // For now, just render children without any checks
  return children;
};

export default ProtectedRoute;