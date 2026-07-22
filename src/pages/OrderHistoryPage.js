// src/pages/OrderHistoryPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getActiveOrders } from '../services/api';

const OrderHistoryPage = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const data = await getActiveOrders();
            // కేవలం ఈ లాగిన్ యూజర్ చేసిన ఆర్డర్‌లను మాత్రమే ఫిల్టర్ చేయడం
            const userOrders = data.filter(order => order.userId === (currentUser.id || 1));
            setOrders(userOrders.reverse()); // రీసెంట్ ఆర్డర్‌లు పైన రావడానికి
        } catch (error) {
            console.error("Error fetching order history:", error);
        } finally {
            setLoading(false);
        }
    };

    const handlePrintInvoice = (order) => {
        const printWindow = window.open('', '_blank');
        const invoiceHTML = `
            <html>
                <head>
                    <title>Invoice - ${order.orderId}</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
                        .header { border-bottom: 2px solid #ff4d4d; padding-bottom: 10px; margin-bottom: 20px; }
                        .title { color: #ff4d4d; font-size: 24px; margin: 0; }
                        .details { margin-bottom: 20px; line-height: 1.6; }
                        .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        .table th, .table td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                        .table th { background-color: #f2f2f2; }
                        .total { font-size: 18px; font-weight: bold; color: #ff4d4d; text-align: right; margin-top: 20px; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1 class="title">GMART Express</h1>
                        <p>Official Order Invoice</p>
                    </div>
                    <div class="details">
                        <p><strong>Order ID:</strong> ${order.orderId || ('GM' + order.id)}</p>
                        <p><strong>Shop Name:</strong> ${order.shopName || 'GMART Express'}</p>
                        <p><strong>Payment Method:</strong> ${order.paymentMethod || 'COD'}</p>
                        <p><strong>Delivery Address:</strong> ${order.customerAddress}</p>
                        <p><strong>Status:</strong> ${order.status}</p>
                    </div>
                    <div class="total">
                        Total Paid Amount: ₹${order.grandTotal}
                    </div>
                    <script>
                        window.onload = function() { window.print(); }
                    </script>
                </body>
            </html>
        `;
        printWindow.document.write(invoiceHTML);
        printWindow.document.close();
    };

    return (
        <div style={{ backgroundColor: '#0a192f', minHeight: '100vh', color: 'white', padding: '30px 15px', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #233554', paddingBottom: '15px', marginBottom: '20px' }}>
                    <div>
                        <h2 style={{ color: '#ff4d4d', margin: 0 }}>📜 Order History</h2>
                        <p style={{ color: '#8892b0', margin: '4px 0 0 0', fontSize: '13px' }}>Your past orders & receipts</p>
                    </div>
                    <button 
                        onClick={() => navigate('/menu')} 
                        style={{ background: 'transparent', border: '1px solid #64ffda', color: '#64ffda', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        ← Back to Menu
                    </button>
                </div>

                {loading ? (
                    <p style={{ color: '#64ffda', textAlign: 'center' }}>Loading your orders...</p>
                ) : orders.length === 0 ? (
                    <div style={{ background: '#172a45', padding: '40px', borderRadius: '12px', textAlign: 'center', border: '1px solid #233554' }}>
                        <p style={{ color: '#8892b0', fontSize: '18px' }}>No orders found in your history.</p>
                        <button onClick={() => navigate('/menu')} style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {orders.map((order) => (
                            <div key={order.id} style={{ background: '#172a45', padding: '20px', borderRadius: '12px', border: '1px solid #233554', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                                        <h4 style={{ margin: 0, color: '#64ffda', fontSize: '18px' }}>
                                            Order ID: {order.orderId || `GM${order.id}`}
                                        </h4>
                                        <span style={{ fontSize: '11px', background: '#0a192f', color: '#ff4d4d', padding: '3px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <p style={{ margin: '4px 0', color: '#8892b0', fontSize: '13px' }}>📍 {order.customerAddress}</p>
                                    <p style={{ margin: '4px 0', color: 'white', fontWeight: 'bold' }}>💳 {order.paymentMethod} | Total: <span style={{ color: '#ff4d4d' }}>₹{order.grandTotal}</span></p>
                                </div>

                                <div>
                                    <button 
                                        onClick={() => handlePrintInvoice(order)} 
                                        style={{ backgroundColor: '#233554', color: '#64ffda', border: '1px solid #64ffda', padding: '8px 14px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
                                    >
                                        📄 Print Bill
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderHistoryPage;