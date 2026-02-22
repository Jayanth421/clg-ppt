import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './store/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import SmartboardInterface from './pages/SmartboardInterface';
import DashboardLayout from './layouts/DashboardLayout';

const ProtectedRoute: React.FC<{ children: React.ReactNode; roles?: string[] }> = ({ children, roles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/login" />;

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/student/*" element={
            <ProtectedRoute roles={['STUDENT']}>
              <DashboardLayout role="STUDENT">
                <Routes>
                  <Route index element={<StudentDashboard />} />
                  <Route path="subjects" element={<div>Subjects Page</div>} />
                  <Route path="upload" element={<div>Upload Page</div>} />
                  <Route path="settings" element={<div>Settings Page</div>} />
                </Routes>
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/faculty/*" element={
            <ProtectedRoute roles={['FACULTY']}>
              <DashboardLayout role="FACULTY">
                <Routes>
                  <Route index element={<FacultyDashboard />} />
                  <Route path="review" element={<FacultyDashboard />} />
                  <Route path="smartboard" element={<div>Connect to Smartboard</div>} />
                </Routes>
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/admin/*" element={
            <ProtectedRoute roles={['ADMIN']}>
              <DashboardLayout role="ADMIN">
                <Routes>
                  <Route index element={<div>Admin Stats Overview</div>} />
                  <Route path="management" element={<div>User & Dept Management</div>} />
                </Routes>
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/smartboard" element={
            <ProtectedRoute roles={['SMARTBOARD']}>
              <SmartboardInterface />
            </ProtectedRoute>
          } />

          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
