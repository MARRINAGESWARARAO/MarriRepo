// File: src/routes/AppRoutes.tsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from '../components/SignIn';
import SignUp from '../components/SignUp';
import Dashboard from '../components/Dashboard';

const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignUp setUser={() => {}} />} />
        <Route path="/signin" element={<SignIn setUser={() => {}} />} />
        <Route path="/dashboard" element={<Dashboard user={null} setUser={() => {}} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;