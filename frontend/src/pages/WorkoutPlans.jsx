import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Activity, Clock, Flame } from 'lucide-react';

const plans = [
  { 
    id: 1, 
    name: 'Hypertrophy Builder', 
    level: 'Intermediate', 
    duration: 60, 
    calories: 350, 
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1200&h=400',
    exercises: [
      { name: 'Barbell Bench Press', sets: 4, reps: '8-10', videoId: 'rxD321l2svE' },
      { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', videoId: '8iPEnn-ltC8' },
      { name: 'Cable Crossovers', sets: 3, reps: '15', videoId: 'taI4XduLpTk' }
    ]
  },
  { 
    id: 2, 
    name: 'Lower Body Power', 
    level: 'Advanced', 
    duration: 45, 
    calories: 450, 
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1200&h=400',
    exercises: [
      { name: 'Barbell Squats', sets: 5, reps: '5', videoId: 'gcNh17Ckjgg' },
      { name: 'Romanian Deadlifts', sets: 4, reps: '8-10', videoId: 'op9kVnSso6Q' },
      { name: 'Leg Extensions', sets: 3, reps: '12-15', videoId: 'YyvSfVjQeL0' }
    ]
  },
  { 
    id: 3, 
    name: 'Core & Mobility', 
    level: 'Beginner', 
    duration: 30, 
    calories: 200, 
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=1200&h=400',
    exercises: [
      { name: 'Perfect Plank', sets: 3, reps: '60 sec', videoId: 'pSHjTRCQxIw' },
      { name: 'Russian Twists', sets: 3, reps: '20', videoId: 'wkD8rjkodUI' },
      { name: 'Cat-Cow Stretch', sets: 2, reps: '10', videoId: 'kqnua4rGlFI' }
    ]
  }
];

const WorkoutPlans = ({ currentUser, refreshUser }) => {
  const navigate = useNavigate();

  const startWorkout = (plan) => {
    navigate('/active-workout', { state: plan });
  };

  return (
    <div className="animate-fade-in" style={{ padding: '1rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '800' }}>Master Workout Plans</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.1rem' }}>
        Review the exercises and tutorial videos below, then start your session.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        {plans.map(plan => (
          <div key={plan.id} className="widget-card" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)' }}>
            
            {/* Plan Hero Banner */}
            <div style={{ height: '200px', width: '100%', position: 'relative' }}>
              <img src={plan.image} alt={plan.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, var(--bg-card), transparent)' }}></div>
              <div style={{ position: 'absolute', bottom: '1rem', left: '1.5rem' }}>
                <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{plan.name}</h3>
              </div>
            </div>

            <div style={{ padding: '2rem' }}>
              {/* Plan Metadata */}
              <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity size={18} color="var(--primary)"/> {plan.level}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={18} color="var(--primary)"/> {plan.duration} mins</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Flame size={18} color="var(--primary)"/> {plan.calories} kcal</div>
              </div>

              <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Exercises in this routine:</h4>

              {/* Exercises Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
                {plan.exercises.map((ex, idx) => (
                  <div key={idx} style={{ background: 'var(--bg-dark)', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                      <iframe 
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                        src={`https://www.youtube.com/embed/${ex.videoId}`} 
                        title={ex.name}
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen>
                      </iframe>
                    </div>
                    <div style={{ padding: '1rem' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{idx + 1}. {ex.name}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <span>Sets: <strong style={{ color: 'var(--text-main)' }}>{ex.sets}</strong></span>
                        <span>Reps: <strong style={{ color: 'var(--text-main)' }}>{ex.reps}</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => startWorkout(plan)} 
                className="btn btn-primary" 
                style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.8rem', padding: '1rem', fontSize: '1.2rem' }}
              >
                <Play size={24} /> START THIS WORKOUT NOW
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutPlans;
