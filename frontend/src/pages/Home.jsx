import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Zap, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page animate-fade-in" style={{ padding: '4rem 2rem' }}>
      <section style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 6rem' }}>
        <h1 style={{ fontSize: '4.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', fontFamily: 'Outfit, sans-serif' }}>
          Unleash Your <br/><span style={{ color: 'var(--primary)' }}>Ultimate Potential</span>
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem' }}>
          Connect with elite personal trainers, track your daily progress, and achieve the results you've always wanted. Welcome to the future of fitness.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Start Your Journey <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
          </Link>
          <Link to="/trainers" className="btn" style={{ padding: '1rem 2rem', fontSize: '1.1rem', border: '1px solid var(--border-color)', color: 'var(--text-main)', background: 'transparent' }}>
            Browse Trainers
          </Link>
        </div>
      </section>

      <section style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="dashboard-grid">
          <div className="widget-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
            <Users size={48} style={{ color: 'var(--primary)', margin: '0 auto 1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Elite Trainers</h3>
            <p style={{ color: 'var(--text-muted)' }}>Access to certified professionals dedicated to your success.</p>
          </div>
          <div className="widget-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
            <Activity size={48} style={{ color: 'var(--primary)', margin: '0 auto 1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Data-Driven</h3>
            <p style={{ color: 'var(--text-muted)' }}>Track calories, steps, and workout frequencies efficiently.</p>
          </div>
          <div className="widget-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
            <Zap size={48} style={{ color: 'var(--primary)', margin: '0 auto 1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Real Results</h3>
            <p style={{ color: 'var(--text-muted)' }}>Hit milestones faster with personalized plans and analytics.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
