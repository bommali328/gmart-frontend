// src/pages/CartPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getActiveOrders } from '../services/api';

const CartPage = () => {
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};

    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem('gmart_cart');
        return saved ? JSON.parse(saved) : [];
    });

    const [address, setAddress] = useState(currentUser.address || '');
    const [userOrderCount, setUserOrderCount] = useState(0);
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [couponApplied, setCouponApplied] = useState(false);

    useEffect(() => {
        localStorage.setItem('gmart_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    // యూజర్ పాత ఆర్డర్ల కౌంట్ తెలుసుకోవడం
    useEffect(() => {
        const fetchOrderCount = async () => {
            try {
                const orders = await getActiveOrders();
                const myOrders = orders.filter(o => o.userId === (currentUser.id || 1));
                setUserOrderCount(myOrders.length);
            } catch (err) {
                console.error(err);
            }
        };
        fetchOrderCount();
    }, [currentUser.id]);

    const updateQuantity = (id, delta) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = (Number(item.quantity) || 1) + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : null;
            }
            return item;
        }).filter(Boolean));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.quantity) || 1)), 0);
    
    // 🚚 FIRST 3 ORDERS FREE DELIVERY LOGIC
    const isFreeDelivery = userOrderCount < 3;
    const deliveryFee = subtotal > 0 ? (isFreeDelivery ? 0 : 30) : 0;
    const grandTotal = Math.max(0, subtotal + deliveryFee - discount);

    // 🎟️ COUPON APPLY HANDLER
    const handleApplyCoupon = () => {
        if (!couponCode.trim()) return;

        const code = couponCode.toUpperCase().trim();
        if (code === 'GMART50') {
            setDiscount(50);
            setCouponApplied(true);
            alert('🎉 Coupon GMART50 Applied! ₹50 Discount');
        } else if (code === 'WELCOME10' && subtotal >= 200) {
            const disc = Math.round(subtotal * 0.10);
            setDiscount(disc);
            setCouponApplied(true);
            alert(`🎉 Coupon WELCOME10 Applied! ₹${disc} Discount`);
        } else {
            alert('❌ Invalid Coupon Code or Minimum order amount not met!');
        }
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        if (!address.trim()) {
            alert('Please enter a delivery address!');
            return;
        }

        navigate('/payment', { 
            state: { 
                totalAmount: grandTotal, 
                address: address,
                discount: discount 
            } 
        });
    };

    return (
        <div style={{ backgroundColor: '#0a192f', minHeight: '100vh', color: 'white', padding: '30px 15px', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ maxWidth: '700px', margin: '0 auto', background: '#172a45', padding: '25px', borderRadius: '12px', border: '1px solid #233554' }}>
                
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #233554', paddingBottom: '10px' }}>
                    <h2 style={{ color: '#ff4d4d', margin: 0 }}>🛒 Shopping Cart</h2>
                    <button 
                        onClick={() => navigate('/menu')} 
                        style={{ background: 'transparent', border: '1px solid #64ffda', color: '#64ffda', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        ← Back to Menu
                    </button>
                </div>

                {cartItems.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <p style={{ color: '#8892b0', fontSize: '18px' }}>Your cart is empty.</p>
                        <button onClick={() => navigate('/menu')} style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                            Explore Menu
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Cart Items */}
                        <div style={{ margin: '20px 0' }}>
                            {cartItems.map((item) => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #233554', padding: '12px 0' }}>
                                    <div>
                                        <h4 style={{ margin: 0, color: 'white' }}>{item.name}</h4>
                                        <span style={{ color: '#8892b0', fontSize: '13px' }}>₹{item.price} each</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <button onClick={() => updateQuantity(item.id, -1)} style={qtyBtn}>-</button>
                                        <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)} style={qtyBtn}>+</button>
                                        <span style={{ color: '#64ffda', minWidth: '60px', textAlign: 'right', fontWeight: 'bold' }}>₹{item.price * item.quantity}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* 🎟️ COUPONS SECTION */}
                        <div style={{ backgroundColor: '#0a192f', padding: '15px', borderRadius: '8px', border: '1px solid #233554', margin: '20px 0' }}>
                            <h4 style={{ color: '#64ffda', margin: '0 0 10px 0' }}>🏷️ Apply Promo Code / Coupon</h4>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input 
                                    type="text" 
                                    value={couponCode} 
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    placeholder="Enter Code (e.g. GMART50)" 
                                    disabled={couponApplied}
                                    style={{ flex: 1, padding: '10px', background: '#172a45', color: 'white', border: '1px solid #233554', borderRadius: '6px', outline: 'none' }}
                                />
                                <button 
                                    onClick={handleApplyCoupon} 
                                    disabled={couponApplied}
                                    style={{ backgroundColor: couponApplied ? '#28a745' : '#64ffda', color: '#0a192f', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                    {couponApplied ? 'Applied ✓' : 'Apply'}
                                </button>
                            </div>
                        </div>

                        {/* Address Box */}
                        <div style={{ marginTop: '20px' }}>
                            <h4 style={{ color: '#64ffda', margin: '0 0 10px 0' }}>📍 Delivery Address</h4>
                            <textarea 
                                rows="3" 
                                value={address} 
                                onChange={(e) => setAddress(e.target.value)} 
                                placeholder="Enter your delivery address"
                                style={{ width: '100%', padding: '10px', background: '#0a192f', color: 'white', borderRadius: '6px', border: '1px solid #233554', boxSizing: 'border-box' }} 
                            />
                        </div>

                        {/* Bill Breakdown */}
                        <div style={{ borderTop: '1px solid #233554', marginTop: '20px', paddingTop: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8892b0', marginBottom: '5px' }}>
                                <span>Subtotal</span>
                                <span>₹{subtotal}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', color: isFreeDelivery ? '#28a745' : '#8892b0', marginBottom: '5px' }}>
                                <span>Delivery Fee {isFreeDelivery && '(First 3 Orders Offer 🎉)'}</span>
                                <span>{isFreeDelivery ? 'FREE (₹0)' : `₹${deliveryFee}`}</span>
                            </div>

                            {discount > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64ffda', marginBottom: '5px' }}>
                                    <span>Discount</span>
                                    <span>- ₹{discount}</span>
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px', marginTop: '10px' }}>
                                <span>Grand Total</span>
                                <span style={{ color: '#ff4d4d' }}>₹{grandTotal}</span>
                            </div>

                            <button 
                                onClick={handleCheckout} 
                                style={{ width: '100%', backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '20px', fontSize: '16px' }}
                            >
                                Proceed to Checkout →
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

const qtyBtn = { background: '#0a192f', color: '#64ffda', border: '1px solid #233554', padding: '2px 10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };

export default CartPage;