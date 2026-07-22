// src/context/AppContext.js
import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // --- Authentication & User States ---
    const [user, setUser] = useState(null);
    const [wallet, setWallet] = useState(0); // Wallet Balance

    // --- Shopping Cart States ---
    const [cart, setCart] = useState([]);

    // --- Order & Live Tracking States ---
    const [currentOrder, setCurrentOrder] = useState(null);
    const [orderHistory, setOrderHistory] = useState([]);

    // --- Restaurant / Shop Owner States ---
    const [shopStatus, setShopStatus] = useState(true); // true = OPEN, false = CLOSED

    // --- Actions & Functions ---

    // 1. Signup Handle (User Name = Name & Joining Bonus 50rs Credit)
    const handleSignup = (userData) => {
        setUser({ 
            username: userData.name, // user name = name
            email: userData.email,
            mobile: userData.mobile 
        });
        setWallet(50); // Joining Bonus 50 RS Wallet లో యాడ్ అవుతుంది
    };

    // 2. Refer and Earn (Adds 50 RS to Wallet)
    const addReferralBonus = () => {
        setWallet(prev => prev + 50);
        alert("🎉 మీ స్నేహితుడిని రిఫర్ చేసినందుకు ₹50 వాలెట్‌లో యాడ్ అయ్యాయి!");
    };

    // 3. Add Money to Wallet (Wallet లోకి మనీ యాడ్ చేసుకొనే ఆప్షన్)
    const addMoneyToWallet = (amount) => {
        const parsedAmount = parseFloat(amount);
        if (parsedAmount > 0) {
            setWallet(prev => prev + parsedAmount);
            alert(`₹${parsedAmount} విజయవంతంగా వాలెట్‌లో యాడ్ అయింది.`);
        }
    };

    // 4. Cart Logic: Add Food Item
    const addToCart = (item) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
            }
            return [...prev, { ...item, qty: 1 }];
        });
    };

    // 5. Cart Logic: Remove Food Item
    const removeFromCart = (itemId) => {
        setCart(prev => {
            return prev.map(i => i.id === itemId ? { ...i, qty: i.qty - 1 } : i)
                       .filter(i => i.qty > 0); // Quantity 0 కన్నా తగ్గితే కార్ట్ నుండి తీసేస్తుంది
        });
    };

    // 6. Complete Order Management (Payment సక్సెస్ అయ్యాక హిస్టరీ లో సేవ్ అవుతుంది)
    const placeNewOrder = (orderDetails) => {
        setCurrentOrder(orderDetails);
        setOrderHistory(prev => [orderDetails, ...prev]);
    };

    return (
        <AppContext.Provider value={{
            // States
            user, 
            setUser, 
            wallet, 
            setWallet, 
            cart, 
            setCart, 
            currentOrder, 
            setCurrentOrder,
            orderHistory, 
            setOrderHistory, 
            shopStatus, 
            setShopStatus,
            
            // Functions
            handleSignup, 
            addReferralBonus, 
            addMoneyToWallet,
            addToCart, 
            removeFromCart,
            placeNewOrder
        }}>
            {children}
        </AppContext.Provider>
    );
};

// Custom Hook to use AppContext easily across components
export const useApp = () => useContext(AppContext);