import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EmailProvider } from './context/EmailContext';
import Dashboard from './pages/Dashboard';
// Login removed: app opens Dashboard by default

function App() {
  return (
    <AuthProvider>
      <EmailProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            <Route path="/dashboard/*" element={<Dashboard />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Router>
      </EmailProvider>
    </AuthProvider>
  );
}

export default App;
