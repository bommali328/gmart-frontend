// src/pages/DeliveryPartner.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getActiveOrders, updateOrderStatus } from '../services/api';

const DeliveryPartner = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const data = await getActiveOrders();
            setOrders(data.reverse()); // రీసెంట్ ఆర్డర్లు పైన రావడానికి
        } catch (error) {
            console.error("Error fetching delivery orders:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await updateOrderStatus({ orderId, status: newStatus });
            alert(`Order ${orderId} updated to ${newStatus}! 🚀`);
            fetchOrders(); // రీఫ్రెష్ చేయడం
        } catch (error) {
            alert("Failed to update status.");
        }
    };

    return (
        <div style={{ backgroundColor: '#0a192f', minHeight: '100vh', color: 'white', padding: '30px 15px', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #233554', paddingBottom: '15px', marginBottom: '20px' }}>
                    <div>
                        <h2 style={{ color: '#ff4d4d', margin: 0 }}>🛵 Delivery Dashboard</h2>
                        <p style={{ color: '#8892b0', margin: '4px 0 0 0', fontSize: '13px' }}>Manage & Update Active Deliveries</p>
                    </div>
                    <button 
                        onClick={() => navigate('/menu')} 
                        style={{ background: 'transparent', border: '1px solid #64ffda', color: '#64ffda', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        ← Back to Menu
                    </button>
                </div>

                {loading ? (
                    <p style={{ color: '#64ffda', textAlign: 'center' }}>Loading active deliveries...</p>
                ) : orders.length === 0 ? (
                    <div style={{ background: '#172a45', padding: '40px', borderRadius: '12px', textAlign: 'center', border: '1px solid #233554' }}>
                        <p style={{ color: '#8892b0', fontSize: '18px' }}>No active orders for delivery.</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {orders.map((order) => (
                            <div key={order.id} style={{ background: '#172a45', padding: '20px', borderRadius: '12px', border: '1px solid #233554' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <h3 style={{ margin: 0, color: '#64ffda' }}>Order ID: {order.orderId || `GM${order.id}`}</h3>
                                    <span style={{ fontSize: '12px', background: '#0a192f', color: '#ff4d4d', padding: '4px 10px', borderRadius: '4px', fontWeight: 'bold' }}>
                                        {order.status}
                                    </span>
                                </div>

                                <p style={{ margin: '6px 0', color: 'white' }}>📍 <strong>Address:</strong> {order.customerAddress}</p>
                                <p style={{ margin: '6px 0', color: '#8892b0' }}>💳 <strong>Payment:</strong> {order.paymentMethod} | <strong>Amount:</strong> ₹{order.grandTotal}</p>

                                {/* ACTION BUTTONS BASED ON STATUS */}
                                <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
                                    {order.status === 'ASSIGNED' && (
                                        <button 
                                            onClick={() => handleStatusChange(order.orderId || `GM${order.id}`, 'ACCEPTED')} 
                                            style={actionBtn('#28a745')}
                                        >
                                            ✅ Accept Order
                                        </button>
                                    )}

                                    {order.status === 'ACCEPTED' && (
                                        <button 
                                            onClick={() => handleStatusChange(order.orderId || `GM${order.id}`, 'PICKED_UP')} 
                                            style={actionBtn('#ffc107', '#0a192f')}
                                        >
                                            📦 Picked Up Order
                                        </button>
                                    )}

                                    {order.status === 'PICKED_UP' && (
                                        <button 
                                            onClick={() => handleStatusChange(order.orderId || `GM${order.id}`, 'DELIVERED')} 
                                            style={actionBtn('#17a2b8')}
                                        >
                                            🎉 Mark Delivered
                                        </button>
                                    )}

                                    {order.status === 'DELIVERED' && (
                                        <span style={{ color: '#28a745', fontWeight: 'bold', fontSize: '14px' }}>
                                            ✔️ Order Delivered Successfully
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const actionBtn = (bgColor, textColor = 'white') => ({
    backgroundColor: bgColor,
    color: textColor,
    border: 'none',
    padding: '10px 18px',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '14px'
});

export default DeliveryPartner;