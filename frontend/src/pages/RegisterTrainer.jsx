import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterTrainer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialization: '',
    experience: '',
    bio: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await axios.post('https://fitwell-gym.onrender.com/api/trainers', formData);
      navigate('/trainers');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in">
      <div className="page-header">
        <h1>Join the Team</h1>
        <p>Create your personal trainer profile and start connecting with clients.</p>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div className="glass-card">
          {error && <div style={{ color: 'var(--primary)', marginBottom: '1rem', padding: '1rem', background: 'rgba(255,62,62,0.1)', borderRadius: '4px' }}>{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" name="name" className="input-field" value={formData.name} onChange={handleChange} required />
            </div>
            
            <div className="input-group">
              <label>Email Address</label>
              <input type="email" name="email" className="input-field" value={formData.email} onChange={handleChange} required />
            </div>
            
            <div className="input-group">
              <label>Specialization (e.g., Weightlifting, Yoga)</label>
              <input type="text" name="specialization" className="input-field" value={formData.specialization} onChange={handleChange} required />
            </div>
            
            <div className="input-group">
              <label>Years of Experience</label>
              <input type="number" name="experience" className="input-field" value={formData.experience} onChange={handleChange} required min="0" />
            </div>
            
            <div className="input-group">
              <label>Bio (Tell clients about yourself)</label>
              <textarea name="bio" className="input-field" rows="4" value={formData.bio} onChange={handleChange}></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Registering...' : 'Complete Registration'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterTrainer;
