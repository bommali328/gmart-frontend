// src/pages/Auth.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../services/api';

const Auth = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', address: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                const user = await loginUser({ email: formData.email, password: formData.password });
                localStorage.setItem('currentUser', JSON.stringify(user));
                alert('Login Successful! Welcome to GMART.');
                navigate('/menu');
            } else {
                await registerUser(formData);
                alert('Registration Successful! Please login.');
                setIsLogin(true);
            }
        } catch (error) {
            alert(error.response?.data || 'Authentication failed. Please check credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: '#0a192f', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ background: '#172a45', padding: '30px', borderRadius: '12px', width: '100%', maxWidth: '400px', border: '1px solid #233554' }}>
                <h2 style={{ color: '#ff4d4d', textAlign: 'center', margin: '0 0 20px 0' }}>GMART Express</h2>
                <h4 style={{ textAlign: 'center', color: '#64ffda', marginBottom: '20px' }}>{isLogin ? 'Sign In' : 'Create Account'}</h4>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {!isLogin && (
                        <>
                            <input type="text" placeholder="Full Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={inputStyle} />
                            <input type="text" placeholder="Phone Number" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} style={inputStyle} />
                            <input type="text" placeholder="Delivery Address" required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} style={inputStyle} />
                        </>
                    )}
                    <input type="email" placeholder="Email Address" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={inputStyle} />
                    <input type="password" placeholder="Password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} style={inputStyle} />

                    <button type="submit" disabled={loading} style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
                        {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
                    </button>
                </form>

                <p style={{ textAlign: 'center', color: '#8892b0', marginTop: '15px', cursor: 'pointer' }} onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                </p>
            </div>
        </div>
    );
};

const inputStyle = { padding: '10px', borderRadius: '6px', border: '1px solid #233554', background: '#0a192f', color: 'white' };

export default Auth;