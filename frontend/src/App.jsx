import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import PublicLayout from './layouts/PublicLayout';
import DashboardHome from './pages/DashboardHome';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import TrainerDirectory from './pages/TrainerDirectory';
import WorkoutPlans from './pages/WorkoutPlans';
import Nutrition from './pages/Nutrition';
import Profile from './pages/Profile';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import ActiveWorkout from './pages/ActiveWorkout';
import Checkout from './pages/Checkout';
import './index.css';

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setIsAuth(true);
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const refreshUser = async () => {
    if (!user) return;
    try {
      const res = await axios.get(`https://fitwell-gym.onrender.com/api/users/${user.id}`);
      setUser(res.data.user);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return null;

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={!isAuth ? <PublicLayout><Home /></PublicLayout> : <Navigate to="/dashboard" />} />
        <Route path="/login" element={!isAuth ? <PublicLayout><Login setAuth={setIsAuth} /></PublicLayout> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuth ? <PublicLayout><Register /></PublicLayout> : <Navigate to="/dashboard" />} />
        
        {/* Dynamic Route: Trainer Directory changes layout based on Auth */}
        <Route path="/trainers" element={
          isAuth ? 
          <DashboardLayout><TrainerDirectory isAuth={isAuth} currentUser={user} /></DashboardLayout> : 
          <PublicLayout><TrainerDirectory isAuth={isAuth} currentUser={user} /></PublicLayout>
        } />
        
        {/* Protected Dashboard Routes */}
        <Route path="/dashboard" element={isAuth ? <DashboardLayout><DashboardHome currentUser={user} refreshUser={refreshUser} /></DashboardLayout> : <Navigate to="/login" />} />
        <Route path="/workout-plans" element={isAuth ? <DashboardLayout><WorkoutPlans currentUser={user} refreshUser={refreshUser} /></DashboardLayout> : <Navigate to="/login" />} />
        <Route path="/active-workout" element={isAuth ? <ActiveWorkout currentUser={user} refreshUser={refreshUser} /> : <Navigate to="/login" />} />
        <Route path="/checkout" element={isAuth ? <Checkout currentUser={user} refreshUser={refreshUser} /> : <Navigate to="/login" />} />
        <Route path="/nutrition" element={isAuth ? <DashboardLayout><Nutrition currentUser={user} refreshUser={refreshUser} /></DashboardLayout> : <Navigate to="/login" />} />
        <Route path="/analytics" element={isAuth ? <DashboardLayout><Analytics currentUser={user} /></DashboardLayout> : <Navigate to="/login" />} />
        <Route path="/profile" element={isAuth ? <DashboardLayout><Profile currentUser={user} /></DashboardLayout> : <Navigate to="/login" />} />
        <Route path="/settings" element={isAuth ? <DashboardLayout><Settings currentUser={user} /></DashboardLayout> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
