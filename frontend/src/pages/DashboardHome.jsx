import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MoreHorizontal } from 'lucide-react';

const DashboardHome = ({ currentUser, refreshUser }) => {
  const navigate = useNavigate();
  const user = currentUser || { name: 'User', stats: { calories: 0, steps: 0, sessionsDone: 0, recentActivity: [] } };
  const stats = user.stats || { calories: 0, steps: 0, sessionsDone: 0, recentActivity: [] };
  const firstName = user.name.split(' ')[0];
  const currentDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  
  // Calculate dynamic progress
  const calorieGoal = 800;
  const stepGoal = 10000;
  const caloriePercent = Math.min(100, Math.round((stats.calories / calorieGoal) * 100));
  const stepPercent = Math.min(100, Math.round((stats.steps / stepGoal) * 100));
  
  // Dynamic Weekly Data based on sessionsDone
  const weeklyData = [
    { day: 'Mon', done: stats.sessionsDone >= 1 ? 60 : 0 },
    { day: 'Tue', done: stats.sessionsDone >= 2 ? 45 : 0 },
    { day: 'Wed', done: stats.sessionsDone >= 3 ? 70 : 0 },
    { day: 'Thu', done: stats.sessionsDone >= 4 ? 50 : 0 },
    { day: 'Fri', done: stats.sessionsDone >= 5 ? 65 : 0 },
    { day: 'Sat', done: stats.sessionsDone >= 6 ? 50 : 0 },
    { day: 'Sun', done: 0 }
  ];

  const liveStatsData = [
    { day: 1, duration: stats.sessionsDone >= 1 ? 30 : 0 },
    { day: 5, duration: stats.sessionsDone >= 2 ? 45 : 0 },
    { day: 7, duration: stats.sessionsDone >= 3 ? 35 : 0 },
    { day: 11, duration: stats.sessionsDone >= 4 ? 75 : 0 }
  ];

  const handleStartWorkout = () => {
    navigate('/active-workout', { 
      state: { workoutName: 'Upper Body Hypertrophy B', calories: 350, durationMinutes: 60 }
    });
  };

  return (
    <div className="animate-fade-in">
      <header className="header">
        <div>
          <div className="header-greeting">Greeting:</div>
          <h1>Good Morning, {firstName}! ☀️</h1>
          <div className="header-date">Date: {currentDate}</div>
        </div>
        <div className="header-profile">
          <div className="avatar">
            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" style={{width: '100%', height: '100%'}} />
          </div>
        </div>
      </header>

      {/* Top Grid */}
      <div className="dashboard-grid">
        {/* 1. Daily Progress */}
        <div className="widget-card">
          <div className="widget-title"><span>1. DAILY PROGRESS</span></div>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexGrow: 1 }}>
            {/* Mock Circular Progress */}
            <div style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '50%', border: '8px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <div style={{ position: 'absolute', top: -8, left: -8, right: -8, bottom: -8, borderRadius: '50%', border: '8px solid var(--primary)', clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 ${100 - caloriePercent}%)`, display: caloriePercent === 0 ? 'none' : 'block' }}></div>
               <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)', zIndex: 1 }}>{caloriePercent}%</span>
            </div>
            <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active Calories</div>
                <div style={{ fontSize: '0.8rem', fontWeight: '600' }}><span style={{color: 'var(--primary)'}}>[{stats.calories}/{calorieGoal}</span> kcal]</div>
                <div style={{ height: '4px', background: 'var(--border-color)', borderRadius: '2px', marginTop: '4px' }}>
                  <div style={{ height: '100%', width: `${caloriePercent}%`, background: 'var(--primary)', borderRadius: '2px', transition: 'width 0.5s ease-out' }}></div>
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Steps</div>
                <div style={{ fontSize: '0.8rem', fontWeight: '600' }}><span style={{color: '#4fc3f7'}}>[{stats.steps}/{stepGoal}]</span></div>
                <div style={{ height: '4px', background: 'var(--border-color)', borderRadius: '2px', marginTop: '4px' }}>
                  <div style={{ height: '100%', width: `${stepPercent}%`, background: '#4fc3f7', borderRadius: '2px', transition: 'width 0.5s ease-out' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Weekly Workouts */}
        <div className="widget-card">
          <div className="widget-title">
            <span>2. WEEKLY WORKOUTS</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>{stats.sessionsDone}/6 sessions done</span>
            <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: 'rgba(204, 255, 0, 0.1)', color: 'var(--primary)', borderRadius: '4px' }}>{stats.sessionsDone > 0 ? 'Consistent!' : "Let's begin!"}</span>
          </div>
          <div style={{ flexGrow: 1, width: '100%', height: '100px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <Tooltip cursor={{fill: 'var(--border-color)'}} contentStyle={{background: 'var(--bg-dark)', border: 'none', borderRadius: '8px'}} />
                <Bar dataKey="done" fill="#4fc3f7" radius={[4, 4, 4, 4]} barSize={8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Recent Activity */}
        <div className="widget-card">
          <div className="widget-title">
            <span>3. RECENT ACTIVITY</span>
            <MoreHorizontal size={16} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
            {stats.recentActivity && stats.recentActivity.length > 0 ? (
              stats.recentActivity.map((act, i) => (
                <div className="stat-row" key={i}>
                  <span className="stat-label" style={{color: i === 0 ? 'var(--primary)' : 'var(--text-main)'}}>{act}</span>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                No recent activity recorded.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="dashboard-grid grid-cols-2">
        {/* Live Stats */}
        <div className="widget-card" style={{ padding: '1.5rem 1.5rem 0.5rem' }}>
          <div className="widget-title">
            <span>LIVE STATS</span>
            <MoreHorizontal size={16} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Workout Frequency & Duration</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>(last 30 days)</span>
          </div>
          <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={liveStatsData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} domain={[0, 100]} />
                <Tooltip contentStyle={{background: 'var(--bg-dark)', border: 'none', borderRadius: '8px'}} />
                <Line type="monotone" dataKey="duration" stroke="var(--primary)" strokeWidth={3} dot={{r: 4, fill: 'var(--bg-card)', strokeWidth: 2}} activeDot={{r: 6, fill: 'var(--primary)'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Today's Workout */}
        <div className="widget-card">
          <div className="widget-title">
            <span>TODAY'S WORKOUT</span>
            <MoreHorizontal size={16} />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: '600' }}>Upper Body Hypertrophy B</h3>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>4 Exercises:</div>
          <ul style={{ color: 'var(--text-main)', fontSize: '0.85rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <li>Bench Press</li>
            <li>Rows</li>
            <li>Overhead Press</li>
            <li>Lateral Raises</li>
          </ul>
          <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>60 mins</span>
            <button onClick={handleStartWorkout} className="btn btn-primary" style={{ padding: '0.4rem 1.5rem', fontSize: '0.9rem' }}>
              START
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
