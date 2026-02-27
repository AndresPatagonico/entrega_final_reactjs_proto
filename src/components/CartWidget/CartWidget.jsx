import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

const CartWidget = () => {
    const { cart } = useContext(CartContext);
    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <Link to="/cart" style={{ textDecoration: 'none' }}>
            <div className="CartWidget" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                padding: '8px 15px', 
                backgroundColor: '#f0f0f0', 
                borderRadius: '20px',
                cursor: 'pointer',
                border: '1px solid #ddd'
            }}>
                <span style={{ fontSize: '1.2rem' }}>🛒</span>
                <span style={{ fontWeight: 'bold', color: '#333' }}>
                    {totalQuantity}
                </span>
            </div>
        </Link>
    );
};

export default CartWidget;