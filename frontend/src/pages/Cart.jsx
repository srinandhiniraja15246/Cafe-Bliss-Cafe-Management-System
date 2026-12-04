
import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../services/api";

function Cart() {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        clearCart
    } = useCart();

    const navigate = useNavigate();

    // Calculate total price
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Place order
    const handleCheckout = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login before placing an order.");
                navigate("/login");
                return;
            }

            if (cartItems.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            const orderItems = cartItems.map((item) => ({
                menuItem: item._id,
                quantity: item.quantity
            }));

            const response = await API.post(
                "/orders",
                { items: orderItems },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(
                response.data.message || "Order placed successfully!"
            );

            clearCart();
            navigate("/orders");

        } catch (error) {
            console.error(
                "Checkout error:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Unable to place order. Please try again."
            );
        }
    };

    return (
        <div className="cart-page">

            <div className="cart-heading">
                <h1>Your Shopping Cart</h1>
                <p>Review your favourite items before checkout</p>
            </div>

            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <h2>Your cart is empty!</h2>
                    <p>Add some delicious items from our menu.</p>

                    <button onClick={() => navigate("/menu")}>
                        Explore Menu
                    </button>
                </div>

            ) : (

                <div className="cart-container">

                    <div className="cart-items">

                        {cartItems.map((item) => (

                            <div className="cart-item" key={item._id}>

                                <div className="cart-item-details">
                                    <h3>{item.name}</h3>
                                    <p>Price: ₹{item.price}</p>
                                    <p>
                                        Subtotal: ₹
                                        {item.price * item.quantity}
                                    </p>
                                </div>

                                <div className="cart-quantity">

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                item._id,
                                                item.quantity - 1
                                            )
                                        }
                                        disabled={item.quantity <= 1}
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                item._id,
                                                item.quantity + 1
                                            )
                                        }
                                    >
                                        +
                                    </button>

                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() =>
                                        removeFromCart(item._id)
                                    }
                                >
                                    Remove
                                </button>

                            </div>

                        ))}

                    </div>

                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <p>
                            Total Items: {cartItems.reduce(
                                (total, item) =>
                                    total + item.quantity,
                                0
                            )}
                        </p>

                        <h3>Total Amount: ₹{totalPrice}</h3>

                        <button
                            className="checkout-btn"
                            onClick={handleCheckout}
                        >
                            Proceed to Checkout
                        </button>

                        <button
                            className="clear-cart-btn"
                            onClick={clearCart}
                        >
                            Clear Cart
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Cart;

