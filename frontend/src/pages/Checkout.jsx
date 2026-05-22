import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShieldCheck, CreditCard, Loader2, CheckCircle2 } from 'lucide-react';

const Checkout = ({ currentUser, refreshUser }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Fallback state if accessed directly
  const orderDetails = location.state || {
    trainerId: 't1',
    trainerName: 'Elite Trainer',
    planName: 'Pro',
    price: '$100/mo'
  };

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate Razorpay network processing
    setTimeout(async () => {
      try {
        await axios.post('https://fitwell-gym.onrender.com/api/users/select-trainer', {
          userId: currentUser?.id,
          trainerId: orderDetails.trainerId,
          plan: orderDetails.planName
        });
        
        await refreshUser();
        
        setIsProcessing(false);
        setIsSuccess(true);
        
        // Redirect after success
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
        
      } catch (err) {
        console.error(err);
        alert("Payment failed or session expired.");
        setIsProcessing(false);
      }
    }, 2000); // 2 second simulated delay
  };

  if (isSuccess) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <CheckCircle2 size={80} style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} className="animate-fade-in" />
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Payment Successful!</h2>
        <p style={{ color: 'var(--text-muted)' }}>Redirecting to your dashboard...</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="animate-fade-in" style={{ background: '#ffffff', color: '#121212', width: '100%', maxWidth: '900px', borderRadius: '12px', overflow: 'hidden', display: 'flex', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
        
        {/* Left Side: Order Summary */}
        <div style={{ flex: 1, background: '#f8f9fa', padding: '3rem', borderRight: '1px solid #e0e0e0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '3rem' }}>
            <ShieldCheck size={28} style={{ color: '#0052cc' }} />
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#0052cc', letterSpacing: '1px' }}>Razorpay Secure</span>
          </div>
          
          <h3 style={{ fontSize: '1.2rem', color: '#555', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Order Summary</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #e0e0e0', paddingBottom: '1rem' }}>
            <div>
              <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>{orderDetails.trainerName}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>Trainer Subscription</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: '#666' }}>Plan</span>
            <span style={{ fontWeight: '600' }}>{orderDetails.planName}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: '#666' }}>Tax (18% GST)</span>
            <span style={{ fontWeight: '600' }}>Included</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '2px solid #e0e0e0' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Total Amount</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0052cc' }}>{orderDetails.price}</span>
          </div>
        </div>

        {/* Right Side: Payment Form */}
        <div style={{ flex: 1.2, padding: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Payment Details</h2>
          
          <form onSubmit={handlePayment}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#555', marginBottom: '0.5rem' }}>CARD NUMBER</label>
              <div style={{ position: 'relative' }}>
                <input type="text" placeholder="4111 1111 1111 1111" required style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.5rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem' }} />
                <CreditCard size={18} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#555', marginBottom: '0.5rem' }}>EXPIRY</label>
                <input type="text" placeholder="MM/YY" required style={{ width: '100%', padding: '0.8rem 1rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#555', marginBottom: '0.5rem' }}>CVV</label>
                <input type="password" placeholder="•••" required maxLength="4" style={{ width: '100%', padding: '0.8rem 1rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem' }} />
              </div>
            </div>
            
            <div style={{ marginBottom: '2.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#555', marginBottom: '0.5rem' }}>CARDHOLDER NAME</label>
              <input type="text" placeholder="John Doe" required style={{ width: '100%', padding: '0.8rem 1rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem' }} />
            </div>
            
            <button 
              type="submit" 
              disabled={isProcessing}
              style={{ 
                width: '100%', padding: '1rem', background: '#3399cc', color: 'white', 
                border: 'none', borderRadius: '4px', fontSize: '1.1rem', fontWeight: 'bold',
                cursor: isProcessing ? 'not-allowed' : 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem',
                opacity: isProcessing ? 0.8 : 1
              }}
            >
              {isProcessing ? <><Loader2 size={20} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> Processing...</> : `Pay ${orderDetails.price}`}
            </button>
            
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.4rem', marginTop: '1.5rem', color: '#888', fontSize: '0.8rem' }}>
              <ShieldCheck size={14} /> Payments are 100% secure and encrypted
            </div>
          </form>
          
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
};

export default Checkout;
