import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Circle, Clock3, ListTodo, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
export default function Dashboard() {
  const [stats,setStats] = useState(null); const [tasks,setTasks] = useState([]); const [error,setError] = useState('');
  useEffect(() => { Promise.all([api.get('/tasks/stats'),api.get('/tasks')]).then(([s,t])=>{setStats(s.data.stats);setTasks(t.data.tasks.slice(0,5));}).catch(()=>setError('Unable to load dashboard data.')); },[]);
  const cards = stats ? [{label:'Total tasks',value:stats.total,icon:ListTodo,tone:'blue'},{label:'To do',value:stats.todo,icon:Circle,tone:'orange'},{label:'In progress',value:stats.inProgress,icon:Clock3,tone:'purple'},{label:'Completed',value:stats.completed,icon:CheckCircle2,tone:'green'}] : [];
  return <><div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Dashboard</h1><p className="muted">Here's what's happening with your work today.</p></div><Link className="primary-btn" to="/tasks"><Plus size={17}/> Manage tasks</Link></div>
    {error && <div className="error-box">{error}</div>}
    <div className="stats-grid">{cards.map(c=><div className="stat-card" key={c.label}><div className={`stat-icon ${c.tone}`}><c.icon size={19}/></div><span>{c.label}</span><strong>{c.value}</strong></div>)}</div>
    <div className="dashboard-grid"><section className="panel progress-panel"><div className="panel-head"><div><h3>Your progress</h3><p className="muted">A snapshot of your productivity</p></div><span className="subtle-tag">ALL TIME</span></div><div className="progress-number">{stats?.completion ?? 0}<small>%</small></div><div className="progress wide"><i style={{width:`${stats?.completion ?? 0}%`}}/></div><div className="progress-foot"><span>{stats?.completed ?? 0} tasks completed</span><span>{stats?.total ?? 0} total tasks</span></div></section>
    <section className="panel priority-panel"><div className="panel-head"><div><h3>Focus area</h3><p className="muted">Tasks that need attention</p></div></div><div className="focus-count">{stats?.highPriority ?? 0}<span>High priority</span></div><p className="muted small">Keep your most important work moving forward.</p><Link to="/tasks" className="text-link">View all tasks <ArrowUpRight size={15}/></Link></section></div>
    <section className="panel recent-panel"><div className="panel-head"><div><h3>Recent tasks</h3><p className="muted">Your latest updates</p></div><Link className="text-link" to="/tasks">View all <ArrowUpRight size={15}/></Link></div>{tasks.length===0?<div className="empty-state">No tasks yet. Create your first task to get started.</div>:<div className="task-list">{tasks.map(t=><div className="task-row" key={t._id}><span className={`status-dot ${t.status==='Completed'?'done':t.status==='In Progress'?'doing':''}`}/><div className="task-info"><b>{t.title}</b><span>{t.status}</span></div><span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span></div>)}</div>}</section>
  </>;
}
