// src/pages/ProfilePage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
    const navigate = useNavigate();

    // LocalStorage నుండి యూజర్ వివరాలు లేదా డిఫాల్ట్
    const savedUser = JSON.parse(localStorage.getItem('currentUser')) || {
        name: 'Naveen',
        phone: '9876543210',
        email: 'naveen@gmail.com',
        address: 'Hyderabad, Telangana',
        walletBalance: 50, // 💰 JOINING BONUS ₹50
        referralCode: 'GMART' + Math.floor(1000 + Math.random() * 9000)
    };

    const [user, setUser] = useState(savedUser);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        // ఒకవేళ పాత లోకల్ స్టోరేజ్‌లో వాలెట్ బ్యాలెన్స్ లేకపోతే 50 క్రెడిట్ చేస్తుంది
        if (user.walletBalance === undefined) {
            const updated = { 
                ...user, 
                walletBalance: 50, 
                referralCode: 'GMART' + Math.floor(1000 + Math.random() * 9000) 
            };
            setUser(updated);
            localStorage.setItem('currentUser', JSON.stringify(updated));
        }
    }, [user]);

    const handleSave = () => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        setIsEditing(false);
        alert('Profile updated successfully! 🎉');
    };

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('currentUser');
            navigate('/auth');
        }
    };

    const handleCopyReferral = () => {
        navigator.clipboard.writeText(user.referralCode);
        alert(`Referral Code copied: ${user.referralCode}\nShare with friends to earn ₹30 on their 1st transaction!`);
    };

    return (
        <div style={{ backgroundColor: '#0a192f', minHeight: '100vh', color: 'white', padding: '30px 15px', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto', background: '#172a45', padding: '25px', borderRadius: '12px', border: '1px solid #233554', boxShadow: '0 8px 20px rgba(0,0,0,0.4)' }}>
                
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #233554', paddingBottom: '15px' }}>
                    <div>
                        <h2 style={{ color: '#ff4d4d', margin: 0 }}>👤 User Profile</h2>
                        <p style={{ color: '#8892b0', margin: '4px 0 0 0', fontSize: '13px' }}>Manage account & rewards</p>
                    </div>
                    <button 
                        onClick={() => navigate('/menu')} 
                        style={{ background: 'transparent', border: '1px solid #64ffda', color: '#64ffda', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        ← Back to Menu
                    </button>
                </div>

                {/* Profile Avatar */}
                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#ff4d4d', color: 'white', fontSize: '28px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px auto' }}>
                        {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <h3 style={{ margin: 0, color: '#64ffda' }}>{user.name}</h3>
                </div>

                {/* 💰 WALLET & REFERRAL SECTION */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                    
                    {/* Wallet Box */}
                    <div style={{ background: '#0a192f', padding: '15px', borderRadius: '10px', border: '1px solid #28a745', textAlign: 'center' }}>
                        <span style={{ color: '#8892b0', fontSize: '12px' }}>💰 GMART Wallet</span>
                        <h2 style={{ color: '#28a745', margin: '5px 0' }}>₹{user.walletBalance || 50}</h2>
                        <span style={{ color: '#64ffda', fontSize: '11px' }}>Includes ₹50 Joining Bonus!</span>
                    </div>

                    {/* Refer & Earn Box */}
                    <div style={{ background: '#0a192f', padding: '15px', borderRadius: '10px', border: '1px solid #64ffda', textAlign: 'center' }}>
                        <span style={{ color: '#8892b0', fontSize: '12px' }}>🎁 Refer & Earn ₹30</span>
                        <p style={{ color: '#ff4d4d', fontWeight: 'bold', margin: '5px 0', fontSize: '14px' }}>Code: {user.referralCode}</p>
                        <button 
                            onClick={handleCopyReferral} 
                            style={{ background: '#64ffda', color: '#0a192f', border: 'none', padding: '4px 10px', borderRadius: '4px', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}
                        >
                            📋 Copy Code
                        </button>
                    </div>

                </div>

                {/* 📦 MY ORDERS BUTTON */}
                <div style={{ marginBottom: '20px' }}>
                    <button 
                        onClick={() => navigate('/order-history')} 
                        style={{ 
                            width: '100%', 
                            backgroundColor: '#233554', 
                            color: '#64ffda', 
                            border: '1px solid #64ffda', 
                            padding: '12px', 
                            borderRadius: '8px', 
                            fontWeight: 'bold', 
                            cursor: 'pointer',
                            fontSize: '15px',
                            display: 'flex',
                            alignItems: 'center',
                            justify: 'center',
                            gap: '10px'
                        }}
                    >
                        📦 View My Orders & Invoice History →
                    </button>
                </div>

                {/* Form Fields */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div>
                        <label style={{ color: '#8892b0', fontSize: '13px', display: 'block', marginBottom: '5px' }}>Full Name</label>
                        <input 
                            type="text" 
                            disabled={!isEditing} 
                            value={user.name} 
                            onChange={(e) => setUser({ ...user, name: e.target.value })} 
                            style={inputStyle(isEditing)}
                        />
                    </div>

                    <div>
                        <label style={{ color: '#8892b0', fontSize: '13px', display: 'block', marginBottom: '5px' }}>Phone Number</label>
                        <input 
                            type="text" 
                            disabled={!isEditing} 
                            value={user.phone} 
                            onChange={(e) => setUser({ ...user, phone: e.target.value })} 
                            style={inputStyle(isEditing)}
                        />
                    </div>

                    <div>
                        <label style={{ color: '#8892b0', fontSize: '13px', display: 'block', marginBottom: '5px' }}>Default Delivery Address</label>
                        <textarea 
                            rows="3" 
                            disabled={!isEditing} 
                            value={user.address} 
                            onChange={(e) => setUser({ ...user, address: e.target.value })} 
                            style={inputStyle(isEditing)}
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={{ borderTop: '1px solid #233554', paddingTop: '20px', marginTop: '25px', display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                    {isEditing ? (
                        <button onClick={handleSave} style={{ flex: 1, backgroundColor: '#28a745', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                            💾 Save Profile
                        </button>
                    ) : (
                        <button onClick={() => setIsEditing(true)} style={{ flex: 1, backgroundColor: '#64ffda', color: '#0a192f', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                            ✏️ Edit Profile
                        </button>
                    )}

                    <button onClick={handleLogout} style={{ flex: 1, backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                        🚪 Logout
                    </button>
                </div>

            </div>
        </div>
    );
};

const inputStyle = (isEditing) => ({
    width: '100%',
    padding: '10px',
    background: isEditing ? '#0a192f' : '#112240',
    color: 'white',
    border: `1px solid ${isEditing ? '#64ffda' : '#233554'}`,
    borderRadius: '6px',
    boxSizing: 'border-box',
    outline: 'none'
});

// src/pages/ProfilePage.js లో చేర్చాల్సిన డివైజ్ ఫ్రింగర్ ప్రింట్ లాజిక్

const getDeviceId = () => {
    let deviceId = localStorage.getItem('gmart_device_id');
    if (!deviceId) {
        // window.screen అని స్పష్టంగా ఇవ్వాలి
        const navigatorInfo = window.navigator.userAgent + window.navigator.language + window.screen.width + window.screen.height;
        let hash = 0;
        for (let i = 0; i < navigatorInfo.length; i++) {
            hash = (hash << 5) - hash + navigatorInfo.charCodeAt(i);
            hash |= 0;
        }
        deviceId = 'DEV_' + Math.abs(hash);
        localStorage.setItem('gmart_device_id', deviceId);
    }
    return deviceId;
};

export default ProfilePage;