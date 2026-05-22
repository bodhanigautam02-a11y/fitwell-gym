import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Check } from 'lucide-react';

const STANDARD_PLANS = [
  { name: 'Basic', price: '$50/mo', description: '1 session per week + workout plan' },
  { name: 'Pro', price: '$100/mo', description: '3 sessions per week + diet plan' }
];

const TrainerDirectory = ({ isAuth, currentUser }) => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTrainer, setSelectedTrainer] = useState(currentUser?.selectedTrainer || null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const response = await axios.get('https://fitwell-gym.onrender.com/api/trainers');
        setTrainers(response.data);
      } catch (err) {
        setError('Failed to load trainers. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  const handleSelectTrainer = (trainer, plan) => {
    if (!isAuth) {
      alert("Please login to select a trainer.");
      return;
    }
    
    navigate('/checkout', { 
      state: { 
        trainerId: trainer._id,
        trainerName: trainer.name,
        planName: plan.name,
        price: plan.price
      } 
    });
  };

  return (
    <div className="container animate-fade-in">
      <div className="page-header">
        <h1>Our Elite Trainers</h1>
        <p>Browse our directory and find the perfect match for your fitness journey.</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Loading trainers...</div>
      ) : error ? (
        <div style={{ textAlign: 'center', color: 'var(--primary)', padding: '2rem', background: 'rgba(255,62,62,0.1)', borderRadius: '8px' }}>
          {error}
        </div>
      ) : trainers.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          No trainers registered yet. Be the first!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
          {trainers.map((trainer) => {
            const isSelected = selectedTrainer === trainer._id;
            
            return (
              <div key={trainer._id} className="widget-card" style={{ display: 'flex', flexDirection: 'column', border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)' }}>
                <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>
                      {trainer.name} {isSelected && <Check size={18} style={{ color: 'var(--primary)', display: 'inline' }} />}
                    </h3>
                    <span style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.9rem' }}>{trainer.specialization}</span>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem' }}>
                    {trainer.experience} {trainer.experience === 1 ? 'yr' : 'yrs'} exp
                  </div>
                </div>
                
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', flexGrow: 1, marginBottom: '1.5rem' }}>
                  {trainer.bio || "No bio provided."}
                </p>
                
                <div style={{ marginTop: 'auto' }}>
                  <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Standard Plans:</h4>
                  <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                    {STANDARD_PLANS.map(plan => (
                      <div key={plan.name} style={{ background: 'var(--bg-dark)', padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>{plan.name} - <span style={{ color: 'var(--primary)' }}>{plan.price}</span></div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{plan.description}</div>
                        </div>
                        <button 
                          onClick={() => handleSelectTrainer(trainer, plan)}
                          className={`btn ${isSelected && currentUser?.selectedPlan === plan.name ? 'btn-primary' : 'btn-outline'}`}
                          style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
                        >
                          {isSelected && currentUser?.selectedPlan === plan.name ? 'Selected' : 'Select'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TrainerDirectory;
