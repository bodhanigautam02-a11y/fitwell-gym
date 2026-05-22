import React from 'react';
import { User, Mail, Shield, Award, Calendar, Zap, Trophy, Flame, Target } from 'lucide-react';

const mockTrainers = {
  't1': { name: 'Marcus Sterling', spec: 'Strength & Hypertrophy' },
  't2': { name: 'Sarah Jenkins', spec: 'HIIT & Fat Loss' },
  't3': { name: 'David Chen', spec: 'Mobility & Core' },
  't4': { name: 'Elena Rodriguez', spec: 'Powerlifting' },
  't5': { name: 'James "Iron" Wood', spec: 'Athletic Conditioning' },
  't6': { name: 'Maya Patel', spec: 'Yoga & Recovery' }
};

const Profile = ({ currentUser }) => {
  const user = currentUser || { name: 'User', email: '', selectedTrainer: null, selectedPlan: null, stats: { sessionsDone: 0, calories: 0 } };
  const initials = user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  const activeTrainer = user.selectedTrainer ? mockTrainers[user.selectedTrainer] : null;

  return (
    <div className="animate-fade-in" style={{ padding: '0 0 2rem 0', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Cover Photo Banner */}
      <div style={{ width: '100%', height: '250px', backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1400&h=400)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '0 0 24px 24px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, var(--bg-dark) 100%)', borderRadius: '0 0 24px 24px' }}></div>
      </div>

      <div style={{ padding: '0 2rem', marginTop: '-80px', position: 'relative', zIndex: 10 }}>
        
        {/* Profile Header */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div style={{ width: '150px', height: '150px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', fontWeight: 'bold', color: 'var(--bg-dark)', border: '8px solid var(--bg-dark)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
            {initials}
          </div>
          <div style={{ paddingBottom: '1rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem', letterSpacing: '-0.5px' }}>{user.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Mail size={16} /> {user.email || 'user@example.com'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)' }}>
                <Shield size={16} /> PRO Member
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={16} /> Joined May 2026
              </div>
            </div>
          </div>
        </div>

        <div className="flex-row-mobile-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* My Trainer Card */}
            <div className="widget-card" style={{ border: '1px solid var(--primary)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, right: 0, padding: '1rem', background: 'var(--primary)', color: 'var(--bg-dark)', borderBottomLeftRadius: '12px', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px' }}>ACTIVE PLAN</div>
              <div className="widget-title"><span>MY COACH</span></div>
              
              {activeTrainer ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(204, 255, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Award size={40} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.2rem' }}>{activeTrainer.name}</h4>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{activeTrainer.spec}</div>
                    <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.1)', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', color: '#fff' }}>
                      {user.selectedPlan} Plan Active
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ color: 'var(--text-muted)', marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p>You have not selected a personal trainer yet. Get a customized workout and nutrition plan by choosing an elite coach.</p>
                  <button className="btn btn-outline" style={{ alignSelf: 'flex-start' }} onClick={() => window.location.href='/trainers'}>Browse Trainers</button>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="widget-card">
              <div className="widget-title"><span>LIFETIME STATS</span></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
                <div style={{ background: 'var(--bg-dark)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                  <Zap size={24} style={{ color: 'var(--primary)', margin: '0 auto 0.5rem' }} />
                  <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{user.stats.sessionsDone + 142}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Sessions</div>
                </div>
                <div style={{ background: 'var(--bg-dark)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                  <Flame size={24} style={{ color: '#ff6b6b', margin: '0 auto 0.5rem' }} />
                  <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{(user.stats.calories + 45200).toLocaleString()}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Calories Burned</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Achievements */}
            <div className="widget-card" style={{ flexGrow: 1 }}>
              <div className="widget-title"><span>TROPHY ROOM</span></div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-dark)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Trophy size={24} style={{ color: '#fff' }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>30 Day Streak</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Worked out 30 days in a row.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-dark)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ background: 'linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Target size={24} style={{ color: '#fff' }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Century Club</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Completed 100 total workouts.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-dark)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ background: 'linear-gradient(135deg, #c3cfe2 0%, #c3cfe2 100%)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                    <Trophy size={24} style={{ color: '#666' }} />
                  </div>
                  <div style={{ opacity: 0.5 }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Weightlifting VIP</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Lifted over 100,000 lbs volume. (Locked)</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
