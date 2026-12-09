import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { CheckSquare, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
export default function AuthPage({ mode }) {
  const registering = mode === 'register'; const { user, login } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'' }); const [error,setError] = useState(''); const [busy,setBusy] = useState(false);
  if (user) return <Navigate to="/" replace />;
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { const {data} = await api.post(`/auth/${registering?'register':'login'}`, form); login(data); navigate('/'); }
    catch(err) { setError(err.response?.data?.message || 'Could not connect to the server. Is the backend running?'); }
    finally { setBusy(false); }
  }
  return <div className="auth-page"><div className="auth-art"><div className="auth-brand"><CheckSquare/> TaskFlow</div><div className="art-copy"><span className="eyebrow">MAKE EVERY DAY COUNT</span><h1>Less chaos.<br/><em>More done.</em></h1><p>Your work, organised in one calm and focused space.</p><div className="art-card"><div className="art-card-top">TODAY'S PROGRESS <b>75%</b></div><div className="progress"><i style={{width:'75%'}}/></div><small>You're making great progress. Keep going!</small></div></div><div className="art-footer">A little progress each day adds up to big results.</div></div>
    <div className="auth-form-side"><form className="auth-card" onSubmit={submit}><div className="mobile-brand"><CheckSquare/> TaskFlow</div><span className="eyebrow">{registering?'GET STARTED':'WELCOME BACK'}</span><h2>{registering?'Create your account':'Sign in to TaskFlow'}</h2><p className="muted">{registering?'Start organising your work today.':'Enter your details to access your workspace.'}</p>
      {registering && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your name" required maxLength="80"/></label>}
      <label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required/></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={change} placeholder="At least 8 characters" minLength="8" required/></label>
      {error && <div className="error-box">{error}</div>}<button className="primary-btn full" disabled={busy}>{busy?'Please wait…':registering?'Create account':'Sign in'} <ArrowRight size={17}/></button>
      <div className="auth-switch">{registering?'Already have an account?':'New to TaskFlow?'} <Link to={registering?'/login':'/register'}>{registering?'Sign in':'Create an account'}</Link></div>
    </form></div></div>;
}
