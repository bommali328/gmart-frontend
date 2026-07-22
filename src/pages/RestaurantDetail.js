import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Logo from '../components/Logo';
import { useApp } from '../context/AppContext';

const RestaurantDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { cart, addToCart, removeFromCart } = useApp();

    const menuItems = [
        { id: 101, name: "Plain Dosa", price: 50 },
        { id: 102, name: "Babai Hotel Idli", price: 40 },
        { id: 103, name: "Ceylon Parota", price: 60 },
        { id: 104, name: "Ghee Puri", price: 50 },
        { id: 105, name: "Butter Chapathi", price: 30 },
        { id: 106, name: "Gari Vada", price: 40 }
    ];

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
                <Logo />
                <button onClick={() => navigate('/menu')}>← Back to Menu</button>
            </div>

            <h2 style={{ marginTop: '20px' }}>Welcome to {id === "1" ? "Sree G-Mart Grand Restaurant" : "Palleturu Roochulu Premium"}</h2>
            <p style={{ color: '#666' }}>Select your favorite food items below:</p>

            <div style={{ marginTop: '20px', maxWidth: '600px' }}>
                {menuItems.map(item => {
                    const cartItem = cart.find(c => c.id === item.id);
                    return (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid #eee' }}>
                            <div>
                                <h4 style={{ margin: '0' }}>{item.name}</h4>
                                <p style={{ margin: '5px 0 0 0', color: '#ff4d4d', fontWeight: 'bold' }}>₹{item.price}</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <button onClick={() => removeFromCart(item.id)} style={{ padding: '5px 10px', cursor: 'pointer', background: '#ddd', border: 'none', borderRadius: '4px' }}>-</button>
                                <span style={{ fontWeight: 'bold' }}>{cartItem ? cartItem.qty : 0}</span>
                                <button onClick={() => addToCart(item)} style={{ padding: '5px 10px', cursor: 'pointer', background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px' }}>+</button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {totalAmount > 0 && (
                <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#fff', boxShadow: '0 -4px 10px rgba(0,0,0,0.1)', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <span style={{ color: '#666' }}>Total Amount: </span>
                        <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#ff4d4d' }}>₹{totalAmount}</span>
                    </div>
                    <button onClick={() => navigate('/payment')} style={{ background: '#4caf50', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '25px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
                        Proceed to Payment ➔
                    </button>
                </div>
            )}
        </div>
    );
};

export default RestaurantDetail;