import React, { useState } from 'react';
import { Bell, Lock, User, CreditCard, ChevronRight, ShieldCheck, Smartphone, Globe, Key, Mail, Award } from 'lucide-react';

const Settings = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const user = currentUser || { name: 'User', email: 'user@example.com' };

  return (
    <div className="animate-fade-in" style={{ padding: '1rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2rem' }}>Settings</h2>
      
      <div className="flex-row-mobile-col" style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
        
        {/* Settings Sidebar Navigation */}
        <div style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          
          <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: '0.5rem', paddingLeft: '1rem' }}>ACCOUNT</div>
          <button 
            onClick={() => setActiveTab('profile')}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: activeTab === 'profile' ? 'rgba(204, 255, 0, 0.1)' : 'transparent', 
              color: activeTab === 'profile' ? 'var(--primary)' : 'var(--text-main)', 
              border: 'none', padding: '1rem', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === 'profile' ? '600' : 'normal'
            }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><User size={18} /> Profile Info</div>
            {activeTab === 'profile' && <ChevronRight size={16} />}
          </button>

          <button 
            onClick={() => setActiveTab('subscription')}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: activeTab === 'subscription' ? 'rgba(204, 255, 0, 0.1)' : 'transparent', 
              color: activeTab === 'subscription' ? 'var(--primary)' : 'var(--text-main)', 
              border: 'none', padding: '1rem', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === 'subscription' ? '600' : 'normal'
            }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><CreditCard size={18} /> Subscription</div>
            {activeTab === 'subscription' && <ChevronRight size={16} />}
          </button>

          <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)', letterSpacing: '1px', marginTop: '1.5rem', marginBottom: '0.5rem', paddingLeft: '1rem' }}>PREFERENCES</div>
          
          <button 
            onClick={() => setActiveTab('notifications')}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: activeTab === 'notifications' ? 'rgba(204, 255, 0, 0.1)' : 'transparent', 
              color: activeTab === 'notifications' ? 'var(--primary)' : 'var(--text-main)', 
              border: 'none', padding: '1rem', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === 'notifications' ? '600' : 'normal'
            }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Bell size={18} /> Notifications</div>
            {activeTab === 'notifications' && <ChevronRight size={16} />}
          </button>

          <button 
            onClick={() => setActiveTab('privacy')}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: activeTab === 'privacy' ? 'rgba(204, 255, 0, 0.1)' : 'transparent', 
              color: activeTab === 'privacy' ? 'var(--primary)' : 'var(--text-main)', 
              border: 'none', padding: '1rem', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === 'privacy' ? '600' : 'normal'
            }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Lock size={18} /> Privacy & Security</div>
            {activeTab === 'privacy' && <ChevronRight size={16} />}
          </button>
        </div>

        {/* Settings Content Area */}
        <div style={{ flexGrow: 1, minHeight: '500px' }}>
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="animate-fade-in">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Public Profile</h3>
              <div className="widget-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold', color: 'var(--bg-dark)' }}>
                    {user.name.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase()}
                  </div>
                  <div>
                    <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Change Avatar</button>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>JPG, GIF or PNG. Max size of 5MB.</div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 'bold' }}>FULL NAME</label>
                    <input type="text" className="form-input" defaultValue={user.name} style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: '8px', width: '100%', color: 'var(--text-main)', fontSize: '1rem' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 'bold' }}>EMAIL ADDRESS</label>
                    <input type="email" className="form-input" defaultValue={user.email} disabled style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: '8px', width: '100%', color: 'var(--text-muted)', fontSize: '1rem', opacity: 0.7 }} />
                    <div style={{ fontSize: '0.8rem', color: 'var(--primary)', marginTop: '0.5rem', cursor: 'pointer' }}>Verify Email Address</div>
                  </div>
                  <button className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem', padding: '1rem 2rem', fontWeight: 'bold' }}>Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {/* SUBSCRIPTION TAB */}
          {activeTab === 'subscription' && (
            <div className="animate-fade-in">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Membership Plan</h3>
              <div className="widget-card" style={{ background: 'linear-gradient(135deg, rgba(204,255,0,0.1) 0%, transparent 100%)', border: '1px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  <div>
                    <div style={{ display: 'inline-block', background: 'var(--primary)', color: 'var(--bg-dark)', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>PRO PLAN</div>
                    <h4 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>FITWELL Elite</h4>
                    <p style={{ color: 'var(--text-muted)' }}>You have full access to all trainers and analytics.</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>$100<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span></div>
                  </div>
                </div>
                
                <div style={{ background: 'var(--bg-dark)', padding: '1.5rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#333', padding: '0.5rem', borderRadius: '6px' }}><CreditCard size={24} /></div>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>Visa ending in 4242</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Next billing date: June 15, 2026</div>
                    </div>
                  </div>
                  <button className="btn btn-outline" style={{ fontSize: '0.9rem' }}>Update</button>
                </div>
                
                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                  <button className="btn btn-primary" style={{ padding: '0.8rem 1.5rem' }}>Manage Subscription</button>
                  <button className="btn" style={{ background: 'transparent', color: '#ff6b6b' }}>Cancel Plan</button>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="animate-fade-in">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Notification Preferences</h3>
              <div className="widget-card" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Smartphone size={24} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '0.2rem', fontSize: '1.1rem' }}>Push Notifications</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Receive workout reminders on your mobile device.</div>
                    </div>
                  </div>
                  <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Mail size={24} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '0.2rem', fontSize: '1.1rem' }}>Email Digests</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Weekly summary of your burned calories and volume.</div>
                    </div>
                  </div>
                  <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Award size={24} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '0.2rem', fontSize: '1.1rem' }}>Trainer Messages</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Alerts when your coach updates your routine.</div>
                    </div>
                  </div>
                  <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                </div>

              </div>
            </div>
          )}

          {/* PRIVACY TAB */}
          {activeTab === 'privacy' && (
            <div className="animate-fade-in">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Privacy & Security</h3>
              <div className="widget-card" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Globe size={24} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '0.2rem', fontSize: '1.1rem' }}>Public Profile</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Allow other gym members to see your stats.</div>
                    </div>
                  </div>
                  <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <ShieldCheck size={24} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '0.2rem', fontSize: '1.1rem' }}>Data Sharing</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Share anonymized health data for research.</div>
                    </div>
                  </div>
                  <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Key size={24} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '0.2rem', fontSize: '1.1rem' }}>Password</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Last changed 3 months ago.</div>
                    </div>
                  </div>
                  <button className="btn btn-outline">Change Password</button>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
