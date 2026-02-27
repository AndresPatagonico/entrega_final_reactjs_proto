import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addItem = (item, quantity) => {
        if (isInCart(item.id)) {
            setCart(cart.map(prod => {
                if (prod.id === item.id) {
                    return { ...prod, quantity: prod.quantity + quantity };
                } else {
                    return prod;
                }
            }));
        } else {
            setCart([...cart, { ...item, quantity }]);
        }
    };

    const increaseQuantity = (id) => {
        setCart(cart.map(prod => {
            if (prod.id === id) {
                return { ...prod, quantity: prod.quantity + 1 };
            }
            return prod;
        }));
    };

    const decreaseQuantity = (id) => {
        setCart(cart.map(prod => {
            if (prod.id === id) {
                return { ...prod, quantity: prod.quantity > 1 ? prod.quantity - 1 : 1 };
            }
            return prod;
        }));
    };

    const removeItem = (id) => {
        setCart(cart.filter(prod => prod.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    const isInCart = (id) => {
        return cart.some(prod => prod.id === id);
    };

    return (
        <CartContext.Provider value={{ 
            cart, 
            addItem, 
            removeItem, 
            clearCart, 
            increaseQuantity, 
            decreaseQuantity 
        }}>
            {children}
        </CartContext.Provider>
    );
};