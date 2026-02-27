import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
    const { cart, clearCart, removeItem, increaseQuantity, decreaseQuantity } = useContext(CartContext);

    if (cart.length === 0) {
        return (
            <div className="CartEmpty">
                <h2>Tu carrito está vacío 🐾</h2>
                <Link to="/" className="BtnReturn">Volver a la tienda</Link>
            </div>
        );
    }

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <div className="CartContainer">
            <h1 className="CartTitle">Tu Carrito</h1>
            
            <div className="CartItemsList">
                {cart.map(item => (
                    <div key={item.id} className="CartItemRow">
                        <img src={item.img} alt={item.name} className="CartItemImg" />
                        
                        <div className="CartItemInfo">
                            <h3 className="CartItemName">{item.name}</h3>
                            <p className="CartItemPrice">Precio u.: ${item.price}</p>
                        </div>

                        <div className="CartItemQuantityControls">
                            <button className="QtyBtn" onClick={() => decreaseQuantity(item.id)}>-</button>
                            <span className="QtyNumber">{item.quantity}</span>
                            <button className="QtyBtn" onClick={() => increaseQuantity(item.id)}>+</button>
                        </div>

                        <div className="CartItemSubtotal">
                            <p>Subtotal: <strong>${item.price * item.quantity}</strong></p>
                            <button className="BtnRemove" onClick={() => removeItem(item.id)}>Eliminar</button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="CartSummary">
                <h2>Total: ${total}</h2>
                <div className="CartActions">
                    <button onClick={clearCart} className="BtnClear">Vaciar Carrito</button>
                    <Link to="/checkout" className="BtnCheckout">Finalizar Compra</Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;