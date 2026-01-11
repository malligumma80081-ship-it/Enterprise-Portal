import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import UserDashboard from './pages/UserDashboard';
import Reports from './pages/Reports';
import Tasks from './pages/Tasks';
import Settings from './pages/Settings';
import AIChatBox from './components/AIChatBox';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const ProtectedRoute = ({ children }) => {
    if (!user) return <Navigate to="/login" />;
    return children;
  };

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route
            path="/login"
            element={user ? <Navigate to="/dashboard" /> : <LoginPage onLogin={handleLogin} />}
          />
          <Route
            path="/register"
            element={user ? <Navigate to="/dashboard" /> : <RegisterPage />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                {user?.role === 'admin' ? <AdminDashboard user={user} onLogout={handleLogout} /> :
                  user?.role === 'manager' ? <ManagerDashboard user={user} onLogout={handleLogout} /> :
                    <UserDashboard user={user} onLogout={handleLogout} />}
              </ProtectedRoute>
            }
          />

          <Route
            path="/reports"
            element={<ProtectedRoute><Reports user={user} onLogout={handleLogout} /></ProtectedRoute>}
          />

          <Route
            path="/tasks"
            element={<ProtectedRoute><Tasks user={user} onLogout={handleLogout} /></ProtectedRoute>}
          />

          <Route
            path="/settings"
            element={<ProtectedRoute><Settings user={user} onLogout={handleLogout} /></ProtectedRoute>}
          />

          <Route
            path="/analytics"
            element={<ProtectedRoute><AdminDashboard user={user} onLogout={handleLogout} /></ProtectedRoute>}
          />

          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>

        {user && <AIChatBox user={user} />}
      </div>
    </Router>
  );
}

export default App;
