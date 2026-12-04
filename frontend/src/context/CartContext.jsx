
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const saveCart = (items) => {
        setCartItems(items);
        localStorage.setItem("cart", JSON.stringify(items));
    };

    const addToCart = (item) => {
        const existingItem = cartItems.find(
            (cartItem) => cartItem._id === item._id
        );

        if (existingItem) {
            const updatedItems = cartItems.map((cartItem) =>
                cartItem._id === item._id
                    ? { ...cartItem, quantity: cartItem.quantity + 1 }
                    : cartItem
            );

            saveCart(updatedItems);
        } else {
            saveCart([
                ...cartItems,
                { ...item, quantity: 1 }
            ]);
        }
    };

    const removeFromCart = (id) => {
        saveCart(cartItems.filter((item) => item._id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity < 1) return;

        saveCart(
            cartItems.map((item) =>
                item._id === id ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        saveCart([]);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
