import React, { useState } from 'react';
import axios from 'axios';
import { Apple, Plus, Flame, Droplet, Wheat, ChevronDown } from 'lucide-react';

const Nutrition = ({ currentUser, refreshUser }) => {
  const [food, setFood] = useState('');
  const [calories, setCalories] = useState('');
  const [mealType, setMealType] = useState('Breakfast');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Use current user's actual calories from the backend stats
  const currentCalories = currentUser?.stats?.calories || 0;
  const calorieGoal = 2500;
  const percentage = Math.min(100, (currentCalories / calorieGoal) * 100);

  // Mocked recent meals for visual completeness
  const [recentMeals, setRecentMeals] = useState([
    { id: 1, name: 'Oatmeal & Berries', type: 'Breakfast', cal: 320, time: '08:30 AM' },
    { id: 2, name: 'Grilled Chicken Salad', type: 'Lunch', cal: 450, time: '01:15 PM' },
    { id: 3, name: 'Whey Protein Shake', type: 'Snack', cal: 150, time: '04:00 PM' }
  ]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!food || !calories) return;
    
    setIsSubmitting(true);
    try {
      await axios.post('https://fitwell-gym.onrender.com/api/users/nutrition', {
        userId: currentUser?.id,
        calories: parseInt(calories)
      });
      await refreshUser();
      
      // Optimistically update the recent meals list
      const newMeal = {
        id: Date.now(),
        name: food,
        type: mealType,
        cal: parseInt(calories),
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      };
      setRecentMeals([newMeal, ...recentMeals]);
      
      setFood('');
      setCalories('');
      
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 404) {
        alert("Session Expired! Please click LOGOUT on the sidebar and register a new account.");
      } else {
        alert("Failed to log nutrition.");
      }
    }
    setIsSubmitting(false);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '1rem', maxWidth: '1200px', margin: '0 auto' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Nutrition Tracker</h2>
          <p style={{ color: 'var(--text-muted)' }}>Fuel your workouts. Track your macros.</p>
        </div>
      </div>

      {/* Top Macro Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="widget-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(255, 62, 62, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <Flame size={24} style={{ color: '#ff3e3e' }} />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Calories</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{currentCalories} <span style={{fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal'}}>/ {calorieGoal}</span></div>
          </div>
        </div>

        <div className="widget-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(52, 152, 219, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <Droplet size={24} style={{ color: '#3498db' }} />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Protein</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>120g <span style={{fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal'}}>/ 180g</span></div>
          </div>
        </div>

        <div className="widget-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(241, 196, 15, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <Wheat size={24} style={{ color: '#f1c40f' }} />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Carbs</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>180g <span style={{fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal'}}>/ 250g</span></div>
          </div>
        </div>
      </div>

      <div className="flex-row-mobile-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Left Side: Add Meal Form */}
        <div className="widget-card">
          <div className="widget-title" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            <span><Apple size={18} /> LOG A MEAL</span>
          </div>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.9rem' }}>MEAL TYPE</label>
              <div style={{ position: 'relative' }}>
                <select 
                  value={mealType}
                  onChange={e => setMealType(e.target.value)}
                  style={{ width: '100%', padding: '1rem', background: 'var(--bg-dark)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', fontSize: '1rem', appearance: 'none', cursor: 'pointer' }}
                >
                  <option>Breakfast</option>
                  <option>Lunch</option>
                  <option>Dinner</option>
                  <option>Snack</option>
                  <option>Pre-Workout</option>
                  <option>Post-Workout</option>
                </select>
                <ChevronDown size={20} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.9rem' }}>FOOD ITEM</label>
              <input 
                type="text" 
                value={food} 
                onChange={e => setFood(e.target.value)} 
                style={{ width: '100%', padding: '1rem', background: 'var(--bg-dark)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', fontSize: '1rem' }}
                placeholder="e.g. Grilled Chicken Salad"
                required
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.9rem' }}>CALORIES (KCAL)</label>
              <input 
                type="number" 
                value={calories} 
                onChange={e => setCalories(e.target.value)} 
                style={{ width: '100%', padding: '1rem', background: 'var(--bg-dark)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', fontSize: '1rem' }}
                placeholder="e.g. 450"
                required
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isSubmitting} 
              className="btn btn-primary" 
              style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '1rem', fontSize: '1.1rem', marginTop: '1rem' }}
            >
              <Plus size={20} /> {isSubmitting ? 'LOGGING...' : 'ADD TO DAILY INTAKE'}
            </button>
          </form>
        </div>

        {/* Right Side: Today's Log */}
        <div className="widget-card">
          <div className="widget-title" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>TODAY'S LOG</span>
            <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{currentCalories} kcal total</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recentMeals.map(meal => (
              <div key={meal.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-dark)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{meal.name}</div>
                  <div style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.3rem' }}>
                    <span style={{ color: 'var(--primary)' }}>{meal.type}</span>
                    <span>•</span>
                    <span>{meal.time}</span>
                  </div>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                  {meal.cal} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>kcal</span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Calorie Progress Ring */}
          <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '150px', height: '150px', borderRadius: '50%', background: `conic-gradient(var(--primary) ${percentage}%, var(--border-color) 0)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', width: '130px', height: '130px', background: 'var(--bg-card)', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{percentage.toFixed(0)}%</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>of daily goal</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Nutrition;
