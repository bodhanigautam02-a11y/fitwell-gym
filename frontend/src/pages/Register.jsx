import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Dumbbell, User, Mail, Lock } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await axios.post('https://fitwell-gym.onrender.com/api/auth/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
    setIsLoading(false);
  };

  return (
    <div className="animate-fade-in" style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: 'calc(100vh - 160px)', 
      padding: '2rem' 
    }}>
      
      <div style={{
        display: 'flex',
        flexDirection: 'row-reverse',
        width: '100%',
        maxWidth: '1000px',
        background: 'var(--bg-dark)',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        border: '1px solid var(--border-color)'
      }}>
        
        {/* Right Side (visually): Image Banner */}
        <div style={{
          flex: 1,
          backgroundImage: 'url(https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800&h=1000)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          display: 'none'
        }} className="login-image">
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.2))' }}></div>
          <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem' }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white', marginBottom: '1rem', lineHeight: 1.1 }}>Start Your Transformation.</h3>
            <p style={{ color: '#ccc', fontSize: '1.1rem' }}>Join the elite. Train like a pro.</p>
          </div>
        </div>

        {/* Left Side (visually): Form */}
        <div style={{ flex: 1, padding: '4rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(204,255,0,0.1)', marginBottom: '1.5rem' }}>
              <Dumbbell size={30} style={{ color: 'var(--primary)' }} />
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Create Account</h2>
            <p style={{ color: 'var(--text-muted)' }}>Join FITWELL GYM and unlock your potential.</p>
          </div>

          {error && (
            <div style={{ color: '#fff', background: '#ff4757', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', textAlign: 'center', fontWeight: '500' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>FULL NAME</label>
              <div style={{ position: 'relative' }}>
                <User size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange} 
                  required 
                  placeholder="e.g. John Doe"
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', color: 'white', fontSize: '1rem' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>EMAIL ADDRESS</label>
              <div style={{ position: 'relative' }}>
                <Mail size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange} 
                  required 
                  placeholder="Enter your email"
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', color: 'white', fontSize: '1rem' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <Lock size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="password" 
                  name="password" 
                  value={formData.password}
                  onChange={handleChange} 
                  required 
                  placeholder="Create a strong password"
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', color: 'white', fontSize: '1rem' }}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={isLoading}
              style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', fontWeight: 'bold', marginTop: '1.5rem', display: 'flex', justifyContent: 'center' }}
            >
              {isLoading ? 'CREATING ACCOUNT...' : 'REGISTER NOW'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'none' }}>Log In</Link>
          </p>

        </div>
      </div>
      
      {/* Quick CSS for the responsive split-screen */}
      <style>{`
        @media (min-width: 768px) {
          .login-image {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;
