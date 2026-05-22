import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Timer, X, CheckCircle, Activity } from 'lucide-react';

const ActiveWorkout = ({ currentUser, refreshUser }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const workoutDetails = location.state || {
    name: 'Custom Workout',
    calories: 200,
    durationMinutes: 60,
    duration: 60
  };

  const targetMinutes = workoutDetails.duration || workoutDetails.durationMinutes || 60;
  const targetSeconds = targetMinutes * 60;

  const [seconds, setSeconds] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  // Timer logic
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleFinish = async () => {
    setIsFinishing(true);
    try {
      // Log the workout to the backend using actual elapsed time
      const elapsedMinutes = Math.max(1, Math.round(seconds / 60));
      
      await axios.post('https://fitwell-gym.onrender.com/api/users/workout', {
        userId: currentUser?.id,
        workoutName: workoutDetails.name || workoutDetails.workoutName,
        durationMinutes: elapsedMinutes,
        caloriesBurned: workoutDetails.calories
      });
      
      await refreshUser();
      
      // Redirect back to dashboard after brief delay to show success state
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (err) {
      console.error('Error logging workout', err);
      setIsFinishing(false);
      if (err.response && err.response.status === 404) {
        alert("Session Expired! The database was restarted. Please click LOGOUT on the sidebar and register a new account.");
      } else {
        alert("Failed to save workout.");
      }
    }
  };

  const handleCancel = () => {
    if(window.confirm('Are you sure you want to cancel this workout? It will not be saved.')) {
      navigate('/dashboard');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      
      {/* Cancel Button */}
      <button onClick={handleCancel} style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'rgba(255, 255, 255, 0.1)', border: 'none', color: 'white', padding: '0.8rem', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <X size={24} />
      </button>

      <div className="animate-fade-in" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        
        {/* Pulsing Icon */}
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(204, 255, 0, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 2s infinite' }}>
          <Activity size={40} style={{ color: 'var(--primary)' }} />
        </div>

        {/* Workout Name */}
        <div>
          <div style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Active Session</div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{workoutDetails.name || workoutDetails.workoutName}</h1>
        </div>

        {/* Timer Display */}
        <div style={{ fontSize: '6rem', fontWeight: '900', fontFamily: 'monospace', color: 'var(--primary)', textShadow: '0 0 20px rgba(204, 255, 0, 0.3)' }}>
          {formatTime(seconds)}
        </div>
        
        {/* Progress Bar */}
        <div style={{ width: '100%', maxWidth: '300px', marginTop: '-1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            <span>Progress</span>
            <span>{Math.min(100, Math.round((seconds / targetSeconds) * 100))}%</span>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'var(--border-color)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ 
              height: '100%', 
              width: `${Math.min(100, (seconds / targetSeconds) * 100)}%`, 
              background: 'var(--primary)', 
              transition: 'width 1s linear' 
            }}></div>
          </div>
        </div>

        {/* Finish Button */}
        <button 
          onClick={handleFinish} 
          disabled={isFinishing}
          style={{ 
            background: isFinishing ? 'transparent' : 'var(--primary)', 
            border: isFinishing ? '2px solid var(--primary)' : 'none',
            color: isFinishing ? 'var(--primary)' : 'var(--bg-dark)',
            padding: '1rem 3rem',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            borderRadius: '50px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            transition: 'all 0.3s ease',
            marginTop: '2rem'
          }}
        >
          {isFinishing ? (
            <><CheckCircle size={24} /> SAVING...</>
          ) : (
            <><Timer size={24} /> FINISH WORKOUT</>
          )}
        </button>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(204, 255, 0, 0.4); }
          70% { transform: scale(1.1); box-shadow: 0 0 0 20px rgba(204, 255, 0, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(204, 255, 0, 0); }
        }
      `}} />
    </div>
  );
};

export default ActiveWorkout;
