import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Shell from './components/Shell';
function Protected() {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading TaskFlow…</div>;
  return user ? <Shell /> : <Navigate to="/login" replace />;
}
export default function App() {
  return <Routes>
    <Route path="/login" element={<AuthPage mode="login" />} />
    <Route path="/register" element={<AuthPage mode="register" />} />
    <Route element={<Protected />}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/tasks" element={<Tasks />} />
    </Route>
    <Route path="*" element={<div className="loading">Page not found · <a href="/">Go home</a></div>} />
  </Routes>;
}
