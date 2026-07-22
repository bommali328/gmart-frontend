// src/pages/Menu.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const sampleProducts = [
    // ================= 🛒 GROCERIES (30 ITEMS) =================
    { id: 1, name: '1. Basmati Rice (1 kg)', price: 125, type: 'grocery', category: 'Grains', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400' },
    { id: 2, name: '2. Sona Masoori Rice (1 kg)', price: 58, type: 'grocery', category: 'Grains', image: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=400' },
    { id: 3, name: '3. Wheat Atta Whole (5 kg)', price: 210, type: 'grocery', category: 'Atta & Flours', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400' },
    { id: 4, name: '4. Maida Refined Flour (1 kg)', price: 42, type: 'grocery', category: 'Atta & Flours', image: 'https://images.unsplash.com/photo-1627485937980-221c88ab04f9?w=400' },
    { id: 5, name: '5. Besan Gram Flour (1 kg)', price: 95, type: 'grocery', category: 'Atta & Flours', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400' },
    { id: 6, name: '6. Toor / Arhar Dal (1 kg)', price: 123, type: 'grocery', category: 'Dals & Pulses', image: 'https://images.unsplash.com/photo-1585996877201-54830e2fe130?w=400' },
    { id: 7, name: '7. Moong Dal Yellow (1 kg)', price: 112, type: 'grocery', category: 'Dals & Pulses', image: 'https://images.unsplash.com/photo-1599307767316-77e774026362?w=400' },
    { id: 8, name: '8. Chana Dal (1 kg)', price: 86, type: 'grocery', category: 'Dals & Pulses', image: 'https://images.unsplash.com/photo-1612886622612-a7f4fae75a02?w=400' },
    { id: 9, name: '9. Urad Dal White (1 kg)', price: 121, type: 'grocery', category: 'Dals & Pulses', image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=400' },
    { id: 10, name: '10. Masoor Dal Red (1 kg)', price: 90, type: 'grocery', category: 'Dals & Pulses', image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=400' },
    { id: 11, name: '11. Poha Flattened Rice (1 kg)', price: 58, type: 'grocery', category: 'Grains', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400' },
    { id: 12, name: '12. Sooji / Rava (1 kg)', price: 47, type: 'grocery', category: 'Grains', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400' },
    { id: 13, name: '13. Kabuli Chana (1 kg)', price: 130, type: 'grocery', category: 'Dals & Pulses', image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=400' },
    { id: 14, name: '14. Rajma Red Kidney (1 kg)', price: 145, type: 'grocery', category: 'Dals & Pulses', image: 'https://images.unsplash.com/photo-1551462147-37885acc36f1?w=400' },
    { id: 15, name: '15. Sunflower Oil (1 Liter)', price: 189, type: 'grocery', category: 'Oils & Ghee', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400' },
    { id: 16, name: '16. Mustard Oil (1 Liter)', price: 195, type: 'grocery', category: 'Oils & Ghee', image: 'https://images.unsplash.com/photo-1620706857399-e1b9722e3642?w=400' },
    { id: 17, name: '17. Groundnut Oil (1 Liter)', price: 206, type: 'grocery', category: 'Oils & Ghee', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400' },
    { id: 18, name: '18. Pure Cow Ghee (500 ml)', price: 345, type: 'grocery', category: 'Oils & Ghee', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400' },
    { id: 19, name: '19. Fresh Milk Full Cream (1 Liter)', price: 61, type: 'grocery', category: 'Dairy', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400' },
    { id: 20, name: '20. Paneer (200 g)', price: 95, type: 'grocery', category: 'Dairy', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400' },
    { id: 21, name: '21. Butter Salted (100 g)', price: 60, type: 'grocery', category: 'Dairy', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400' },
    { id: 22, name: '22. Iodized Table Salt (1 kg)', price: 22, type: 'grocery', category: 'Salt & Sugar', image: 'https://images.unsplash.com/photo-1518110168401-f28423148750?w=400' },
    { id: 23, name: '23. Refined Sugar (1 kg)', price: 48, type: 'grocery', category: 'Salt & Sugar', image: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=400' },
    { id: 24, name: '24. Jaggery / Gud (1 kg)', price: 59, type: 'grocery', category: 'Salt & Sugar', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400' },
    { id: 25, name: '25. Turmeric / Haldi (200 g)', price: 48, type: 'grocery', category: 'Masalas', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400' },
    { id: 26, name: '26. Red Chilli Powder (200 g)', price: 75, type: 'grocery', category: 'Masalas', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400' },
    { id: 27, name: '27. Coriander Powder (200 g)', price: 44, type: 'grocery', category: 'Masalas', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400' },
    { id: 28, name: '28. Cumin Seeds / Jeera (100 g)', price: 41, type: 'grocery', category: 'Masalas', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400' },
    { id: 29, name: '29. Mustard Seeds / Rai (100 g)', price: 18, type: 'grocery', category: 'Masalas', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400' },
    { id: 30, name: '30. Garam Masala (100 g)', price: 78, type: 'grocery', category: 'Masalas', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400' },

    // ================= 🍔 FOOD ITEMS (40 ITEMS) =================
    { id: 101, name: '1. Pani Puri / Golgappa (6 pcs)', price: 40, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
    { id: 102, name: '2. Samosa (1 pc)', price: 15, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
    { id: 103, name: '3. Kachori with Sabzi (2 pcs)', price: 40, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400' },
    { id: 104, name: '4. Pav Bhaji (1 Plate)', price: 115, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400' },
    { id: 105, name: '5. Vada Pav (1 pc)', price: 20, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
    { id: 106, name: '6. Aloo Tikki Chaat (1 Plate)', price: 65, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
    { id: 107, name: '7. Bhel Puri (1 Plate)', price: 50, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
    { id: 108, name: '8. Momos Veg (8 pcs)', price: 80, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400' },
    { id: 109, name: '9. Momos Chicken (8 pcs)', price: 115, type: 'food', isVeg: false, category: 'Snacks', image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400' },
    { id: 110, name: '10. Spring Rolls Veg (1 Plate)', price: 100, type: 'food', isVeg: true, category: 'Snacks', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400' },
    { id: 111, name: '11. Plain Dosa (1 pc)', price: 75, type: 'food', isVeg: true, category: 'South Indian', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400' },
    { id: 112, name: '12. Masala Dosa (1 pc)', price: 105, type: 'food', isVeg: true, category: 'South Indian', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400' },
    { id: 113, name: '13. Idli Sambhar (2 pcs)', price: 50, type: 'food', isVeg: true, category: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
    { id: 114, name: '14. Medu Vada (2 pcs)', price: 60, type: 'food', isVeg: true, category: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
    { id: 115, name: '15. Chole Bhature (1 Plate / 2 pcs)', price: 130, type: 'food', isVeg: true, category: 'Main Course', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400' },
    { id: 116, name: '16. Poori Masala (3 pcs)', price: 75, type: 'food', isVeg: true, category: 'Main Course', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400' },
    { id: 117, name: '17. Aloo Paratha (1 pc)', price: 65, type: 'food', isVeg: true, category: 'Main Course', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400' },
    { id: 118, name: '18. Veg Thali (Standard Plate)', price: 170, type: 'food', isVeg: true, category: 'Thali', image: 'https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?w=400' },
    { id: 119, name: '19. Non-Veg Thali (Chicken Curry Plate)', price: 230, type: 'food', isVeg: false, category: 'Thali', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400' },
    { id: 120, name: '20. Dal Tadka (1 Portion)', price: 150, type: 'food', isVeg: true, category: 'Main Course', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400' },
    { id: 121, name: '21. Paneer Butter Masala (1 Portion)', price: 230, type: 'food', isVeg: true, category: 'Main Course', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400' },
    { id: 122, name: '22. Butter Chicken (1 Portion)', price: 320, type: 'food', isVeg: false, category: 'Main Course', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
    { id: 123, name: '23. Chicken Biryani (Single Portion)', price: 210, type: 'food', isVeg: false, category: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
    { id: 124, name: '24. Veg Hyderabadi Biryani (Single Portion)', price: 165, type: 'food', isVeg: true, category: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
    { id: 125, name: '25. Tandoori Roti (1 pc)', price: 15, type: 'food', isVeg: true, category: 'Breads', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400' },
    { id: 126, name: '26. Butter Naan (1 pc)', price: 45, type: 'food', isVeg: true, category: 'Breads', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400' },
    { id: 127, name: '27. Veg Fried Rice (1 Portion)', price: 140, type: 'food', isVeg: true, category: 'Chinese', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
    { id: 128, name: '28. Chicken Hakka Noodles (1 Portion)', price: 180, type: 'food', isVeg: false, category: 'Chinese', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400' },
    { id: 129, name: '29. Cutting Chai (1 Cup)', price: 12, type: 'food', isVeg: true, category: 'Beverages', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400' },
    { id: 130, name: '30. Filter Coffee (1 Cup)', price: 35, type: 'food', isVeg: true, category: 'Beverages', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
    { id: 131, name: '31. Soft Drink Can (350 ml)', price: 40, type: 'food', isVeg: true, category: 'Beverages', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400' },
    { id: 132, name: '32. Packaged Fruit Juice (1 Liter)', price: 125, type: 'food', isVeg: true, category: 'Beverages', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400' },
    { id: 133, name: '33. Fresh Sweet Lassi (1 Glass)', price: 55, type: 'food', isVeg: true, category: 'Beverages', image: 'https://images.unsplash.com/photo-1571006682888-28562d4e8c46?w=400' },
    { id: 134, name: '34. Gulab Jamun (2 pcs)', price: 55, type: 'food', isVeg: true, category: 'Desserts', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
    { id: 135, name: '35. Rasgulla (2 pcs)', price: 50, type: 'food', isVeg: true, category: 'Desserts', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
    { id: 136, name: '36. Jalebi (250 g)', price: 80, type: 'food', isVeg: true, category: 'Desserts', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
    { id: 137, name: '37. Fresh Cream Cake (500 g)', price: 400, type: 'food', isVeg: true, category: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
    { id: 138, name: '38. Veg Burger (1 pc)', price: 85, type: 'food', isVeg: true, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
    { id: 139, name: '39. Chicken Burger (1 pc)', price: 125, type: 'food', isVeg: false, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
    { id: 140, name: '40. Medium Cheese Pizza (Regular)', price: 300, type: 'food', isVeg: true, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400' }
];

const Menu = () => {
    const navigate = useNavigate();
    const [selectedType, setSelectedType] = useState('grocery');
    const [foodFilter, setFoodFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('ALL');

    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem('gmart_cart');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('gmart_cart', JSON.stringify(cart));
    }, [cart]);

    const handleAdd = (product) => {
        setCart(prevCart => {
            const index = prevCart.findIndex(item => item.id === product.id);
            if (index > -1) {
                const updated = [...prevCart];
                updated[index].quantity += 1;
                return updated;
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
    };

    const handleRemove = (productId) => {
        setCart(prevCart => {
            const index = prevCart.findIndex(item => item.id === productId);
            if (index > -1) {
                const updated = [...prevCart];
                if (updated[index].quantity > 1) {
                    updated[index].quantity -= 1;
                    return updated;
                } else {
                    return prevCart.filter(item => item.id !== productId);
                }
            }
            return prevCart;
        });
    };

    const getItemQuantity = (productId) => {
        const item = cart.find(i => i.id === productId);
        return item ? item.quantity : 0;
    };

    // 🔴 Cart Count (Total Quantity in Cart)
    const totalCartCount = cart.reduce((total, item) => total + (Number(item.quantity) || 1), 0);

    const filteredProducts = sampleProducts.filter(item => {
        if (item.type !== selectedType) return false;

        if (selectedType === 'food') {
            if (foodFilter === 'veg' && !item.isVeg) return false;
            if (foodFilter === 'non-veg' && item.isVeg) return false;
        }

        if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
            return false;
        }

        if (searchQuery.trim() !== '') {
            return item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                   item.category.toLowerCase().includes(searchQuery.toLowerCase());
        }

        return true;
    });

    const currentCategories = ['ALL', ...new Set(sampleProducts.filter(i => i.type === selectedType).map(i => i.category))];

    return (
        <div style={{ backgroundColor: '#0a192f', minHeight: '100vh', color: 'white', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #233554', paddingBottom: '15px' }}>
                <h2 style={{ color: '#ff4d4d', margin: 0 }}>GMART Express</h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => navigate('/order-history')} style={{ background: '#233554', color: '#64ffda', border: '1px solid #64ffda', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                        📦 My Orders
                    </button>
                    <button onClick={() => navigate('/profile')} style={{ background: '#233554', color: '#64ffda', border: 'none', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer' }}>
                        👤 Profile
                    </button>

                    {/* 🛒 VIEW CART WITH LIVE BADGE COUNTER */}
                    <button onClick={() => navigate('/cart')} style={{ background: '#64ffda', color: '#0a192f', border: 'none', padding: '8px 15px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        🛒 View Cart 
                        {totalCartCount > 0 && (
                            <span style={{ 
                                backgroundColor: '#ff4d4d', 
                                color: 'white', 
                                borderRadius: '50%', 
                                padding: '2px 8px', 
                                fontSize: '12px', 
                                fontWeight: 'bold',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
                            }}>
                                {totalCartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* 🔍 SEARCH BAR */}
            <div style={{ maxWidth: '600px', margin: '20px auto 10px auto' }}>
                <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="🔍 Search items by name or category (e.g., Biryani, Rice, Dal)..."
                    style={{
                        width: '100%',
                        padding: '12px 18px',
                        fontSize: '15px',
                        borderRadius: '25px',
                        border: '1px solid #64ffda',
                        backgroundColor: '#172a45',
                        color: 'white',
                        outline: 'none',
                        boxSizing: 'border-box'
                    }}
                />
            </div>

            {/* MAIN TABS */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', margin: '15px 0' }}>
                <button 
                    onClick={() => { setSelectedType('grocery'); setSelectedCategory('ALL'); }}
                    style={{
                        padding: '12px 28px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        borderRadius: '30px',
                        border: 'none',
                        cursor: 'pointer',
                        backgroundColor: selectedType === 'grocery' ? '#ff4d4d' : '#172a45',
                        color: selectedType === 'grocery' ? 'white' : '#8892b0'
                    }}
                >
                    🛒 Groceries (30)
                </button>

                <button 
                    onClick={() => { setSelectedType('food'); setSelectedCategory('ALL'); }}
                    style={{
                        padding: '12px 28px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        borderRadius: '30px',
                        border: 'none',
                        cursor: 'pointer',
                        backgroundColor: selectedType === 'food' ? '#ff4d4d' : '#172a45',
                        color: selectedType === 'food' ? 'white' : '#8892b0'
                    }}
                >
                    🍔 Food Items (40)
                </button>
            </div>

            {/* SUB FILTER FOR FOOD ITEMS */}
            {selectedType === 'food' && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '15px' }}>
                    <button onClick={() => setFoodFilter('all')} style={subFilterBtnStyle(foodFilter === 'all', '#64ffda')}>
                        All Foods
                    </button>
                    <button onClick={() => setFoodFilter('veg')} style={subFilterBtnStyle(foodFilter === 'veg', '#28a745')}>
                        🟢 Pure Veg
                    </button>
                    <button onClick={() => setFoodFilter('non-veg')} style={subFilterBtnStyle(foodFilter === 'non-veg', '#dc3545')}>
                        🔴 Non-Veg
                    </button>
                </div>
            )}

            {/* CATEGORY CHIPS */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {currentCategories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                            padding: '6px 14px',
                            fontSize: '12px',
                            borderRadius: '15px',
                            border: '1px solid #233554',
                            backgroundColor: selectedCategory === cat ? '#64ffda' : '#172a45',
                            color: selectedCategory === cat ? '#0a192f' : '#8892b0',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h3 style={{ color: '#64ffda', margin: '15px 0' }}>
                    {selectedType === 'grocery' ? '🛒 Grocery Essentials' : '🍔 Food Menu'} ({filteredProducts.length} Items)
                </h3>

                {filteredProducts.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', background: '#172a45', borderRadius: '12px' }}>
                        <p style={{ color: '#8892b0', fontSize: '18px' }}>No items match your search "{searchQuery}".</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {filteredProducts.map((product) => {
                            const qty = getItemQuantity(product.id);

                            return (
                                <div 
                                    key={product.id} 
                                    style={{ 
                                        background: '#172a45', 
                                        borderRadius: '12px', 
                                        border: '1px solid #233554', 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        padding: '15px', 
                                        gap: '20px',
                                        boxShadow: '0 4px 10px rgba(0,0,0,0.2)' 
                                    }}
                                >
                                    <div style={{ width: '120px', height: '100px', minWidth: '120px', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#0a192f' }}>
                                        <img 
                                            src={product.image} 
                                            alt={product.name} 
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            onError={(e) => { 
                                                e.target.onerror = null; 
                                                e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'; 
                                            }}
                                        />
                                    </div>

                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '5px' }}>
                                            <span style={{ fontSize: '11px', color: '#64ffda', background: '#0a192f', padding: '2px 8px', borderRadius: '4px' }}>
                                                {product.category}
                                            </span>
                                            {product.type === 'food' && (
                                                <span style={{ fontSize: '11px', fontWeight: 'bold', color: product.isVeg ? '#28a745' : '#dc3545' }}>
                                                    {product.isVeg ? '🟢 VEG' : '🔴 NON-VEG'}
                                                </span>
                                            )}
                                        </div>
                                        <h4 style={{ margin: '5px 0', fontSize: '18px', color: 'white' }}>{product.name}</h4>
                                        <p style={{ color: '#ff4d4d', fontWeight: 'bold', fontSize: '20px', margin: 0 }}>₹{product.price}</p>
                                    </div>

                                    {/* DYNAMIC + / - QUANTITY CONTROLLER */}
                                    <div>
                                        {qty === 0 ? (
                                            <button 
                                                onClick={() => handleAdd(product)} 
                                                style={{ 
                                                    backgroundColor: '#ff4d4d', 
                                                    color: 'white', 
                                                    border: 'none', 
                                                    padding: '10px 22px', 
                                                    borderRadius: '8px', 
                                                    fontWeight: 'bold', 
                                                    cursor: 'pointer',
                                                    whiteSpace: 'nowrap',
                                                    fontSize: '15px'
                                                }}
                                            >
                                                + Add
                                            </button>
                                        ) : (
                                            <div style={{ 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                backgroundColor: '#ff4d4d', 
                                                borderRadius: '8px', 
                                                padding: '4px 8px',
                                                gap: '12px'
                                            }}>
                                                <button 
                                                    onClick={() => handleRemove(product.id)}
                                                    style={{ background: 'transparent', border: 'none', color: 'white', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', padding: '0 6px' }}
                                                >
                                                    -
                                                </button>
                                                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '16px', minWidth: '16px', textAlign: 'center' }}>
                                                    {qty}
                                                </span>
                                                <button 
                                                    onClick={() => handleAdd(product)}
                                                    style={{ background: 'transparent', border: 'none', color: 'white', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', padding: '0 6px' }}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

        </div>
    );
};

const subFilterBtnStyle = (isActive, color) => ({
    padding: '6px 14px',
    fontSize: '13px',
    borderRadius: '20px',
    border: `1px solid ${color}`,
    background: isActive ? color : 'transparent',
    color: isActive ? '#0a192f' : color,
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.2s'
});

export default Menu;