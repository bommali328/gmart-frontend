// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Auth from './pages/Auth';
import Menu from './pages/Menu';
import CartPage from './pages/CartPage';
import PaymentPage from './pages/PaymentPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import DeliveryPartner from './pages/DeliveryPartner';
import ProfilePage from './pages/ProfilePage';
import OrderHistoryPage from './pages/OrderHistoryPage'; // <-- 1. Import OrderHistoryPage

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/auth" />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/order-tracking" element={<OrderTrackingPage />} />
        <Route path="/delivery" element={<DeliveryPartner />} />
        <Route path="/profile" element={<ProfilePage />} />
        
        {/* 2. Add Route */}
        <Route path="/order-history" element={<OrderHistoryPage />} />
      </Routes>
    </Router>
  );
}

export default App;