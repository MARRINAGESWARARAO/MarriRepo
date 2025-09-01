// File: src/pages/AuthPage.tsx

import React from 'react';
import SignIn from '../components/SignIn';
import SignUp from '../components/SignUp';

const AuthPage: React.FC = () => {
  // You can choose to show SignIn or SignUp based on route or state
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome to NotesApp</h1>
        <p>Your simple and secure note-taking solution.</p>
        <SignIn setUser={() => {}} />
        {/* Or <SignUp setUser={() => {}} /> */}
      </div>
    </div>
  );
};

export default AuthPage;