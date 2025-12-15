import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Registration successful!');
    navigate('/login');
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f9fa', paddingTop: '80px' }}>
      <div style={{ background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', maxWidth: '400px', width: '100%' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>Create Account</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required style={{ width: '100%', padding: '14px', marginBottom: '15px', borderRadius: '8px', border: '2px solid #e0e0e0', fontSize: '16px' }}
            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          <input type="email" placeholder="Email Address" required style={{ width: '100%', padding: '14px', marginBottom: '15px', borderRadius: '8px', border: '2px solid #e0e0e0', fontSize: '16px' }}
            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="Password" required style={{ width: '100%', padding: '14px', marginBottom: '20px', borderRadius: '8px', border: '2px solid #e0e0e0', fontSize: '16px' }}
            value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', backgroundColor: '#667eea', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'background-color 0.3s' }}>Register</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '20px' }}>Already have an account? <Link to="/login" style={{ color: '#667eea', textDecoration: 'none' }}>Login</Link></p>
      </div>
    </div>
  );
};

export default Register;
