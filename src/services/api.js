// src/services/api.js
import axios from 'axios';

// 🌐 మీ ల్యాప్‌టాప్/పిసి యొక్క స్థానిక IP అడ్రస్
const API_BASE_URL = 'http://192.168.1.9:8080/api';

// Axios Instance కాన్ఫిగరేషన్
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000 // 10 సెకన్ల టైమ్‌అవుట్
});

// -------------------------------------------------------------
// 🔐 1. AUTHENTICATION APIs (Register & Login)
// -------------------------------------------------------------

export const registerUser = async (userData) => {
    try {
        const response = await api.post('/auth/register', userData);
        return response.data;
    } catch (error) {
        console.warn("Backend API Error/Offline. Saving User locally for testing:", error);
        
        // 🛠️ బ్యాకెండ్ అందుబాటులో లేనప్పుడు ఫాల్‌బ్యాక్
        const newUser = {
            id: Date.now(),
            name: userData.name || userData.username || 'User',
            email: userData.email,
            phone: userData.phone || '9876543210',
            address: userData.address || 'Hyderabad',
            walletBalance: 50.0, // 💰 ₹50 Joining Bonus
            hasTransacted: false,
            referralCode: 'GMART' + Math.floor(1000 + Math.random() * 9000)
        };
        
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        return newUser;
    }
};

export const loginUser = async (credentials) => {
    try {
        const response = await api.post('/auth/login', credentials);
        return response.data;
    } catch (error) {
        console.warn("Backend API Error/Offline. Logging in locally:", error);
        
        const existingUser = JSON.parse(localStorage.getItem('currentUser')) || {
            id: 1,
            name: 'Naveen',
            email: credentials.email || 'naveen@gmail.com',
            walletBalance: 50.0,
            hasTransacted: false,
            referralCode: 'GMART513'
        };
        
        localStorage.setItem('currentUser', JSON.stringify(existingUser));
        return existingUser;
    }
};

// -------------------------------------------------------------
// 🛒 2. ORDER APIs (Create, Fetch & Update Status)
// -------------------------------------------------------------

export const createOrder = async (orderData) => {
    try {
        const response = await api.post('/orders/create', orderData);
        return response.data;
    } catch (error) {
        console.error("Order Creation Failed on Server. Creating local offline order:", error);
        
        // 🛠️ సర్వర్ అందుబాటులో లేకున్నా ఫ్రంటెండ్ ఆగిపోకుండా ఆర్డర్ ఐడీ జనరేట్ చేయడం
        const localOrder = {
            id: Date.now(),
            orderId: 'GM' + Math.floor(100000 + Math.random() * 900000),
            userId: orderData.userId || 1,
            grandTotal: orderData.grandTotal,
            paymentMethod: orderData.paymentMethod,
            customerAddress: orderData.customerAddress,
            status: 'ASSIGNED',
            shopName: 'GMART Express'
        };
        
        return localOrder;
    }
};

export const getActiveOrders = async () => {
    try {
        const response = await api.get('/orders/active');
        return response.data;
    } catch (error) {
        console.warn("Unable to fetch active orders from server:", error);
        return [];
    }
};

export const updateOrderStatus = async (statusData) => {
    try {
        const response = await api.put('/orders/update-status', statusData);
        return response.data;
    } catch (error) {
        console.warn("Failed to update status on server:", error);
        return { 
            orderId: statusData.orderId, 
            status: statusData.status 
        };
    }
};

export const getLatestOrder = async () => {
    try {
        const response = await api.get('/orders/latest');
        return response.data;
    } catch (error) {
        console.warn("Unable to fetch latest order from server:", error);
        return null;
    }
};

// -------------------------------------------------------------
// 👤 3. USER PROFILE & WALLET APIs
// -------------------------------------------------------------

export const getUserProfile = async (userId) => {
    try {
        const response = await api.get(`/users/${userId}`);
        return response.data;
    } catch (error) {
        console.warn("Failed to fetch profile:", error);
        return JSON.parse(localStorage.getItem('currentUser')) || {};
    }
};

export default api;
