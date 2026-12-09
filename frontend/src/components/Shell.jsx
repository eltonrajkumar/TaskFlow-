import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { CheckSquare, LayoutDashboard, ListTodo, LogOut, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Shell() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><CheckSquare size={21}/></span> TaskFlow</div>
      <div className="nav-label">WORKSPACE</div>
      <NavLink to="/" end className={({isActive}) => `nav-link ${isActive?'active':''}`}><LayoutDashboard size={18}/> Dashboard</NavLink>
      <NavLink to="/tasks" className={({isActive}) => `nav-link ${isActive?'active':''}`}><ListTodo size={18}/> My Tasks</NavLink>
      <div className="sidebar-bottom"><div className="avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div><div className="user-meta"><b>{user?.name}</b><span>{user?.email}</span></div><button className="icon-btn" title="Sign out" onClick={() => {logout(); navigate('/login');}}><LogOut size={17}/></button></div>
    </aside>
    <main className="main-area"><header className="topbar"><span>Workspace / <b>Personal</b></span><span className="online-dot">● All changes saved</span></header><div className="page-wrap"><Outlet /></div></main>
  </div>;
}
