// File: src/routes/ProtectedRoute.tsx

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
// Dummy ProtectedRoute (not used)
const ProtectedRoute: React.FC = () => {
  return <Outlet />;
};

export default ProtectedRoute;