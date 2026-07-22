import React from 'react';
import Logo from '../components/Logo';
import { useApp } from '../context/AppContext';

const ShopOwner = () => {
    const { shopStatus, setShopStatus } = useApp();

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <Logo />
            <h2>🏪 Restaurant Management Panel</h2>
            
            <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '6px' }}>
                <h3>Shop Operational Status</h3>
                <p>Current Status: <strong>{shopStatus ? "🟢 OPEN" : "🔴 CLOSED"}</strong></p>
                <button onClick={() => setShopStatus(!shopStatus)} style={{ padding: '10px 20px', background: shopStatus ? '#ff4d4d' : '#4caf50', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px' }}>
                    {shopStatus ? "CLOSE SHOP" : "OPEN SHOP"}
                </button>
            </div>

            <div style={{ marginTop: '25px', padding: '15px', border: '1px solid #ddd', borderRadius: '6px' }}>
                <h3>Menu Control Center</h3>
                <p>Modify or add food items available to customers:</p>
                <button onClick={() => alert("Feature coming soon: Integration with Spring Boot /api/menu/update Endpoint")} style={{ padding: '8px 15px', cursor: 'pointer' }}>
                    + Add New Menu Item
                </button>
            </div>
        </div>
    );
};

export default ShopOwner;