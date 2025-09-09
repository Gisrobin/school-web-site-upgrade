import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './components/Auth/Login';
import Dashboard from './pages/Dashboard';
import { Loader2 } from 'lucide-react';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return currentUser ? <>{children}</> : <Navigate to="/login" replace />;
};

// Public Route Component (redirect to dashboard if authenticated)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return currentUser ? <Navigate to="/dashboard" replace /> : <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          
          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            {/* Placeholder routes - these would be implemented based on user role */}
            <Route path="courses" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Courses</h1><p className="mt-2 text-gray-600">Course management coming soon...</p></div>} />
            <Route path="assignments" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Assignments</h1><p className="mt-2 text-gray-600">Assignment management coming soon...</p></div>} />
            <Route path="grades" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Grades</h1><p className="mt-2 text-gray-600">Grade management coming soon...</p></div>} />
            <Route path="attendance" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Attendance</h1><p className="mt-2 text-gray-600">Attendance management coming soon...</p></div>} />
            <Route path="calendar" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Calendar</h1><p className="mt-2 text-gray-600">Calendar coming soon...</p></div>} />
            <Route path="messages" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Messages</h1><p className="mt-2 text-gray-600">Messaging system coming soon...</p></div>} />
            <Route path="announcements" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Announcements</h1><p className="mt-2 text-gray-600">Announcements coming soon...</p></div>} />
            <Route path="users" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">User Management</h1><p className="mt-2 text-gray-600">User management coming soon...</p></div>} />
            <Route path="reports" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Reports</h1><p className="mt-2 text-gray-600">Reports coming soon...</p></div>} />
            <Route path="fees" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Fee Management</h1><p className="mt-2 text-gray-600">Fee management coming soon...</p></div>} />
            <Route path="settings" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Settings</h1><p className="mt-2 text-gray-600">Settings coming soon...</p></div>} />
            <Route path="profile" element={<div className="p-6 bg-white rounded-lg shadow"><h1 className="text-2xl font-bold">Profile</h1><p className="mt-2 text-gray-600">Profile management coming soon...</p></div>} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;