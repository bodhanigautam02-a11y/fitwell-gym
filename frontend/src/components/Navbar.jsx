import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Users, LogIn } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid var(--border-color)' }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold' }}>
        <Dumbbell size={28} style={{ color: 'var(--primary)' }} />
        <span>FITWELL<span style={{color: 'var(--text-main)'}}> GYM</span></span>
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link to="/trainers" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500, color: 'var(--text-muted)', transition: 'color 0.2s ease' }} onMouseOver={e => e.currentTarget.style.color = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          <Users size={18} /> Our Trainers
        </Link>
        <Link to="/login" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-main)' }}>
          <LogIn size={18} /> Login
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
};
export default Navbar;
