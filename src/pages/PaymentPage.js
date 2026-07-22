// src/pages/PaymentPage.js
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createOrder } from '../services/api';

const PaymentPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Local Storage నుండి లాగిన్ యూజర్ వివరాలు
    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {
        id: 1,
        address: '',
        walletBalance: 50,
        hasTransacted: false
    };

    // CartPage నుండి వచ్చిన వివరాలు
    const passedAddress = location.state?.address || currentUser.address || '';
    const totalAmount = location.state?.totalAmount || 0;
    const discountAmount = location.state?.discount || 0;

    const [address, setAddress] = useState(passedAddress);
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('UPI');

    // 📲 UPI APP REDIRECT LOGIC (PhonePe / GPay / Paytm)
    const initiateUpiPayment = () => {
        // ⚠️ గమనిక: 'gmart@upi' స్థానంలో మీ నిజమైన Merchant/Personal UPI ID ఇవ్వండి (e.g. 9876543210@ybl)
        const merchantUpiId = 'nbommali52@ybl'; 
        const merchantName = 'GMART Express';
        const transactionNote = 'Order Payment GMART';

        // Deep Link URL for Mobile App Handlers
        const upiUrl = `upi://pay?pa=${merchantUpiId}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;

        // మొబైల్‌లో PhonePe/GPay కి పంపడం
        window.location.href = upiUrl;
    };

    const handlePlaceOrder = async () => {
        if (!address.trim()) {
            alert('Please enter a valid delivery address!');
            return;
        }

        setLoading(true);

        const deviceId = localStorage.getItem('gmart_device_id') || 'DEV_MOB_1';

        // Spring Boot Backend Entity కి పంపే డేటా
        const orderData = {
            userId: currentUser.id || 1,
            grandTotal: parseFloat(totalAmount) || 0,
            paymentMethod: paymentMethod || 'COD',
            customerAddress: address,
            shopName: 'GMART Express',
            status: 'ASSIGNED',
            deliveryFeeEarned: 30.0,
            deviceId: deviceId,
            referredByCode: currentUser.referredByCode || ''
        };

        try {
            const createdOrder = await createOrder(orderData);

            // 🎁 FIRST TRANSACTION REWARD
            let rewardMsg = '';
            if (!currentUser.hasTransacted) {
                const currentBalance = Number(currentUser.walletBalance) || 50;
                currentUser.walletBalance = currentBalance + 30;
                currentUser.hasTransacted = true;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                rewardMsg = '\n🎁 First Order Reward: ₹30 credited to your GMART Wallet!';
            }

            // 📱 ఒకవేళ యూజర్ UPI ఎంచుకుంటే - PhonePe/GPay యాప్‌కి రీడైరెక్ట్ చేయడం
            if (paymentMethod === 'UPI') {
                initiateUpiPayment();
            }

            alert(`🎉 Order Placed Successfully!\nOrder ID: ${createdOrder.orderId || createdOrder.id}${rewardMsg}`);

            // ఆర్డర్ పూర్తి కాగానే కార్ట్ ఖాళీ చేయడం
            localStorage.removeItem('gmart_cart');

            // Order Tracking పేజీకి తీసుకెళ్లడం
            navigate('/order-tracking', { state: { order: createdOrder } });
        } catch (error) {
            console.error("Order Creation Error:", error);
            alert('Failed to place order. Please check backend connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: '#0a192f', minHeight: '100vh', color: 'white', padding: '30px 15px', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto', background: '#172a45', padding: '25px', borderRadius: '12px', border: '1px solid #233554', boxShadow: '0 8px 20px rgba(0,0,0,0.4)' }}>

                {/* Header Section */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #233554', paddingBottom: '15px' }}>
                    <div>
                        <h2 style={{ color: '#ff4d4d', margin: 0 }}>💳 Payment & Checkout</h2>
                        <p style={{ color: '#8892b0', margin: '4px 0 0 0', fontSize: '13px' }}>Complete your order safely</p>
                    </div>
                    <button
                        onClick={() => navigate('/cart')}
                        style={{ background: 'transparent', border: '1px solid #64ffda', color: '#64ffda', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        ← Back to Cart
                    </button>
                </div>

                {/* Delivery Address Section */}
                <div style={{ margin: '20px 0' }}>
                    <h4 style={{ color: '#64ffda', marginBottom: '8px' }}>📍 Confirm Delivery Address</h4>
                    <textarea
                        rows="3"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Enter full address with landmark"
                        style={{ width: '100%', padding: '12px', background: '#0a192f', color: 'white', borderRadius: '6px', border: '1px solid #233554', boxSizing: 'border-box', outline: 'none' }}
                    />
                </div>

                {/* Payment Methods */}
                <div style={{ margin: '20px 0' }}>
                    <h4 style={{ color: '#64ffda', marginBottom: '8px' }}>Select Payment Method</h4>

                    {[
                        { id: 'UPI', label: '📱 UPI App (PhonePe / Google Pay / Paytm)' },
                        { id: 'COD', label: '💵 Cash on Delivery (COD)' },
                        { id: 'CARD', label: '💳 Credit / Debit Card' }
                    ].map(method => (
                        <label
                            key={method.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '12px 15px',
                                background: paymentMethod === method.id ? '#233554' : '#0a192f',
                                marginBottom: '10px',
                                borderRadius: '8px',
                                border: `1px solid ${paymentMethod === method.id ? '#64ffda' : '#233554'}`,
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                        >
                            <input
                                type="radio"
                                name="payment"
                                checked={paymentMethod === method.id}
                                onChange={() => setPaymentMethod(method.id)}
                            />
                            <span style={{ fontSize: '15px', fontWeight: paymentMethod === method.id ? 'bold' : 'normal' }}>{method.label}</span>
                        </label>
                    ))}
                </div>

                {/* UPI Instant Pay Note */}
                {paymentMethod === 'UPI' && (
                    <div style={{ background: '#0a192f', border: '1px solid #64ffda', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>
                        <p style={{ color: '#64ffda', margin: 0, fontSize: '13px' }}>
                            ⚡ Clicking confirm will automatically open PhonePe/GPay on your mobile with <strong>₹{totalAmount}</strong> ready to pay.
                        </p>
                    </div>
                )}

                {/* Offer Note */}
                {!currentUser.hasTransacted && (
                    <div style={{ background: '#0a192f', border: '1px solid #28a745', padding: '10px 15px', borderRadius: '8px', marginBottom: '20px' }}>
                        <span style={{ color: '#28a745', fontSize: '13px', fontWeight: 'bold' }}>
                            🎉 First Transaction Reward: Complete this order to earn ₹30 in your GMART Wallet!
                        </span>
                    </div>
                )}

                {/* Amount & Confirm Order Button */}
                <div style={{ borderTop: '1px solid #233554', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '25px' }}>
                    <div>
                        {discountAmount > 0 && (
                            <span style={{ color: '#64ffda', fontSize: '12px', display: 'block' }}>Discount Applied: ₹{discountAmount}</span>
                        )}
                        <span style={{ color: '#8892b0', fontSize: '13px' }}>Total Amount to Pay</span>
                        <h2 style={{ margin: 0, color: '#ff4d4d', fontSize: '26px' }}>₹{totalAmount}</h2>
                    </div>

                    <button
                        onClick={handlePlaceOrder}
                        disabled={loading}
                        style={{
                            backgroundColor: loading ? '#8892b0' : '#ff4d4d',
                            color: 'white',
                            border: 'none',
                            padding: '14px 24px',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            fontSize: '15px',
                            boxShadow: '0 4px 10px rgba(255, 77, 77, 0.3)'
                        }}
                    >
                        {loading ? 'Processing...' : (paymentMethod === 'UPI' ? 'Pay via UPI 🚀' : 'Confirm Order 🚀')}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default PaymentPage;