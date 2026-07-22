// src/components/Logo.js
import React from 'react';

const Logo = () => {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Loads your new logo from the public folder */}
            <img 
                src="/gmart-logo.png" 
                alt="G Mart Express Delivery Logo" 
                style={{ 
                    width: '50px', 
                    height: '50px', 
                    objectFit: 'contain',
                    borderRadius: '50%' 
                }} 
            />
            <span style={{ 
                fontWeight: 'bold', 
                fontSize: '22px', 
                color: '#2b7a9b', // Matches the blue tone in your new logo
                letterSpacing: '1px' 
            }}>
                G-MART
            </span>
        </div>
    );
};

export default Logo;