// src/pages/OrderTrackingPage.js
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getLatestOrder } from '../services/api';

const OrderTrackingPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [order, setOrder] = useState(location.state?.order || null);

    useEffect(() => {
        if (!order) {
            getLatestOrder().then(data => setOrder(data)).catch(err => console.error(err));
        }
    }, [order]);

    return (
        <div style={{ backgroundColor: '#0a192f', minHeight: '100vh', color: 'white', padding: '30px 15px', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto', background: '#172a45', padding: '25px', borderRadius: '12px', border: '1px solid #233554', textAlign: 'center' }}>
                <h2 style={{ color: '#64ffda' }}>🎉 Order Placed Successfully!</h2>

                {order ? (
                    <div style={{ margin: '20px 0', textAligned: 'left', background: '#0a192f', padding: '20px', borderRadius: '8px', border: '1px solid #233554' }}>
                        <p><strong>Order ID:</strong> <span style={{ color: '#ff4d4d' }}>{order.orderId}</span></p>
                        <p><strong>Status:</strong> <span style={{ color: '#64ffda' }}>{order.status}</span></p>
                        <p><strong>Amount Paid:</strong> ₹{order.grandTotal}</p>
                        <p><strong>Delivery Address:</strong> {order.customerAddress}</p>
                    </div>
                ) : (
                    <p style={{ color: '#8892b0' }}>Fetching latest order details...</p>
                )}

                <button onClick={() => navigate('/menu')} style={{ backgroundColor: '#233554', color: '#64ffda', border: '1px solid #64ffda', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Back to Menu
                </button>
            </div>
        </div>
    );
};

export default OrderTrackingPage;