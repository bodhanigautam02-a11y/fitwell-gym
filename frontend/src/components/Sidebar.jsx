import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Apple, BarChart2, Users, User, Settings, Dumbbell, LogOut } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Dumbbell size={28} style={{color: 'var(--primary)'}} />
        <span>FITWELL<span style={{color: 'var(--text-main)'}}> GYM</span></span>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <LayoutDashboard size={20} /> <span>Dashboard</span>
        </NavLink>
        <NavLink to="/trainers" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Users size={20} /> <span>Our Trainers</span>
        </NavLink>
        <NavLink to="/workout-plans" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <FileText size={20} /> <span>Workout Plans</span>
        </NavLink>
        <NavLink to="/nutrition" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Apple size={20} /> <span>Nutrition Log</span>
        </NavLink>
        <NavLink to="/analytics" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <BarChart2 size={20} /> <span>Analytics</span>
        </NavLink>
        <NavLink to="/profile" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <User size={20} /> <span>Profile</span>
        </NavLink>
        <NavLink to="/settings" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Settings size={20} /> <span>Settings</span>
        </NavLink>
        
        <button onClick={() => { localStorage.clear(); window.location.href='/'; }} className="nav-item" style={{background: 'transparent', border: 'none', color: 'var(--text-muted)', width: '100%', textAlign: 'left', cursor: 'pointer', marginTop: 'auto', paddingTop: '2rem'}}>
          <LogOut size={20} /> <span>Logout</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div style={{ padding: '0 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
           <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Theme</span>
           <ThemeToggle />
        </div>
        <button onClick={() => navigate('/workout-plans')} className="btn btn-primary" style={{width: '100%'}}>
          Start Workout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
