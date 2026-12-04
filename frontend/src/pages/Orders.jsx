
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // Fetch customer orders
    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/orders/my-orders", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const orderList = Array.isArray(response.data)
                ? response.data
                : response.data.orders || [];

            setOrders(orderList);

        } catch (err) {
            console.error("Orders error:", err.response?.data || err);
            setError(
                err.response?.data?.message ||
                "Unable to load your orders."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        fetchOrders();
    }, []);

    // Cancel order
    const handleCancelOrder = async (orderId) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        try {
            const token = localStorage.getItem("token");

            await API.put(
                `/orders/${orderId}/cancel`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Order cancelled successfully!");
            fetchOrders();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to cancel order."
            );
        }
    };

    if (loading) {
        return <h2 className="orders-message">Loading your orders...</h2>;
    }

    return (
        <div className="orders-page">

            <div className="orders-heading">
                <h1>My Orders</h1>
                <p>Track your delicious Cafe Bliss orders</p>
            </div>

            {error && (
                <p className="orders-error">{error}</p>
            )}

            {!error && orders.length === 0 ? (

                <div className="empty-orders">
                    <h2>No Orders Yet!</h2>
                    <p>Your orders will appear here.</p>

                    <button onClick={() => navigate("/menu")}>
                        Explore Menu
                    </button>
                </div>

            ) : (

                <div className="orders-container">

                    {orders.map((order) => (

                        <div className="order-card" key={order._id}>

                            <div className="order-top">
                                <h3>
                                    Order #{order.orderNumber || order._id}
                                </h3>

                                <span className={`order-status ${String(order.status || "").toLowerCase()}`}>
                                    {order.status}
                                </span>
                            </div>

                            <p>
                                <strong>Order Date:</strong>{" "}
                                {new Date(order.createdAt).toLocaleString()}
                            </p>

                            <div className="order-items">
                                <h4>Ordered Items</h4>

                                {order.items?.map((item, index) => (
                                    <p key={item._id || index}>
                                        {item.name || item.menuItem?.name}
                                        {" "} × {item.quantity}
                                        {" "} — ₹
                                        {item.price || item.menuItem?.price}
                                    </p>
                                ))}
                            </div>

                            <h3 className="order-total">
                                Total: ₹{order.totalAmount}
                            </h3>

                            {["Placed", "Preparing"].includes(order.status) && (
                                <button
                                    className="cancel-order-btn"
                                    onClick={() => handleCancelOrder(order._id)}
                                >
                                    Cancel Order
                                </button>
                            )}

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Orders;
