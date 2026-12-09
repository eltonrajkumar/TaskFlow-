import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('taskflow_user')); } catch { return null; }
  });
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('taskflow_token')));
  useEffect(() => {
    if (!localStorage.getItem('taskflow_token')) { setLoading(false); return; }
    api.get('/auth/me').then(r => setUser(r.data.user)).catch(() => logout()).finally(() => setLoading(false));
  }, []);
  function login(data) {
    localStorage.setItem('taskflow_token', data.token);
    localStorage.setItem('taskflow_user', JSON.stringify(data.user));
    setUser(data.user);
  }
  function logout() {
    localStorage.removeItem('taskflow_token'); localStorage.removeItem('taskflow_user'); setUser(null);
  }
  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
