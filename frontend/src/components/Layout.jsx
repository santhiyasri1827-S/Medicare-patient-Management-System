import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { Activity, LayoutDashboard, Users, Receipt, LogOut } from 'lucide-react';

export default function Layout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(s => s.auth.user);
  const signOut = () => { dispatch(logout()); navigate('/login'); };
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><Activity size={25}/> MediCare</div>
      <div className="nav-links">
        <NavLink to="/"><LayoutDashboard size={18}/> Dashboard</NavLink>
        <NavLink to="/patients"><Users size={18}/> Patients</NavLink>
        <NavLink to="/billing"><Receipt size={18}/> Billing</NavLink>
      </div>
      <div className="side-bottom">
        <div className="user-mini"><div className="avatar">{user?.name?.[0] || 'U'}</div><div><b>{user?.name || 'Staff user'}</b><small>{user?.email || 'Signed in'}</small></div></div>
        <button className="logout-btn" onClick={signOut}><LogOut size={17}/> Logout</button>
      </div>
    </aside>
    <main className="main-area"><header className="topbar"><span>Clinical administration</span><span className="status-dot">● System ready</span></header><div className="page-content"><Outlet/></div></main>
  </div>;
}
