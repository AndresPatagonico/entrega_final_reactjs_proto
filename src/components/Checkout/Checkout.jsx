import { useState, useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { collection, doc, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { Link } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
    const { cart, clearCart } = useContext(CartContext);
    const [orderId, setOrderId] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const [buyer, setBuyer] = useState({
        name: '',
        phone: '',
        email: ''
    });

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleInputChange = (e) => {
        setBuyer({
            ...buyer,
            [e.target.name]: e.target.value
        });
    };

    const createOrder = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const randomNum = Math.floor(Math.random() * 9000000000) + 1000000000;
            const customOrderId = `mps-${randomNum}`;
            const objOrder = {
                buyer: buyer,
                items: cart,
                total: total,
                date: Timestamp.fromDate(new Date())
            };

            const orderRef = doc(db, 'orders', customOrderId);
            await setDoc(orderRef, objOrder);
            setOrderId(customOrderId);
            clearCart();

        } catch (error) {
            console.error("Error al generar la orden:", error);
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0 && !orderId) {
        return (
            <div className="checkout-container order-success">
                <h2 className="checkout-title">No hay productos en tu carrito 🐾</h2>
                <Link to="/" className="back-home-btn">← Volver a la tienda</Link>
            </div>
        );
    }

    if (orderId) {
        return (
            <div className="checkout-container order-success">
                <h1 className="checkout-title">¡Gracias por tu compra! 🐾</h1>
                <p>Tu pedido ha sido recibido por nuestro equipo.</p>
                <div className="order-id-badge">
                    Código de seguimiento: <br/>
                    <strong>{orderId}</strong>
                </div>
                <br />
                <Link to="/" className="back-home-btn">← Volver a la tienda</Link>
            </div>
        );
    }

    return (
        <div className="checkout-container">
            <h1 className="checkout-title">Finalizar Compra</h1>
            
            <form onSubmit={createOrder} className="checkout-form">
                <div className="form-group">
                    <label>Nombre Completo</label>
                    <input 
                        type="text" 
                        name="name" 
                        placeholder="Ej: Juan Pérez" 
                        value={buyer.name}
                        onChange={handleInputChange} 
                        required 
                    />
                </div>
                
                <div className="form-group">
                    <label>Teléfono de contacto</label>
                    <input 
                        type="tel" 
                        name="phone" 
                        placeholder="Ej: 1122334455" 
                        value={buyer.phone}
                        onChange={handleInputChange} 
                        required 
                    />
                </div>
                
                <div className="form-group">
                    <label>Email</label>
                    <input 
                        type="email" 
                        name="email" 
                        placeholder="mascota@ejemplo.com" 
                        value={buyer.email}
                        onChange={handleInputChange} 
                        required 
                    />
                </div>
                
                <button type="submit" className="submit-button" disabled={loading}>
                    {loading ? 'Procesando pedido...' : '🐾 Confirmar Compra'}
                </button>
            </form>
        </div>
    );
};

export default Checkout;