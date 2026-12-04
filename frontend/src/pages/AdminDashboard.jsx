
import React, { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch all customer orders
    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/admin/orders", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setOrders(response.data.orders || []);

        } catch (err) {
            console.error("Admin orders error:", err.response?.data || err);

            setError(
                err.response?.data?.message ||
                "Unable to load orders. Please login as admin."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Update order status
    const handleStatusUpdate = async (orderId, newStatus) => {
        try {
            const token = localStorage.getItem("token");

            await API.put(
                `/admin/orders/${orderId}/status`,
                { status: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Order status updated successfully!");
            fetchOrders();

        } catch (err) {
            console.error("Status update error:", err.response?.data || err);

            alert(
                err.response?.data?.message ||
                "Unable to update order status."
            );
        }
    };

    // Available next statuses
    const getNextStatuses = (status) => {
        switch (status) {
            case "Placed":
                return ["Preparing", "Cancelled"];
            case "Preparing":
                return ["Ready", "Cancelled"];
            case "Ready":
                return ["Delivered"];
            default:
                return [];
        }
    };

    if (loading) {
        return <h2 className="admin-message">Loading dashboard...</h2>;
    }

    return (
        <div className="admin-page">

            <div className="admin-heading">
                <h1>Admin Dashboard</h1>
                <p>Manage customer orders at Cafe Bliss</p>
            </div>

            {error && <p className="admin-error">{error}</p>}

            {!error && (
                <>
                    <div className="admin-stats">
                        <div className="admin-stat-card">
                            <h3>Total Orders</h3>
                            <h2>{orders.length}</h2>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Placed Orders</h3>
                            <h2>
                                {orders.filter(
                                    order => order.status === "Placed"
                                ).length}
                            </h2>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Preparing</h3>
                            <h2>
                                {orders.filter(
                                    order => order.status === "Preparing"
                                ).length}
                            </h2>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Delivered</h3>
                            <h2>
                                {orders.filter(
                                    order => order.status === "Delivered"
                                ).length}
                            </h2>
                        </div>
                    </div>

                    <div className="admin-orders">
                        <h2>Customer Orders</h2>

                        {orders.length === 0 ? (
                            <p>No orders available.</p>
                        ) : (
                            orders.map(order => (
                                <div className="admin-order-card" key={order._id}>

                                    <div className="admin-order-top">
                                        <h3>
                                            Order #{order.orderNumber || order._id}
                                        </h3>

                                        <span className={`order-status ${String(order.status || "").toLowerCase()}`}>
                                            {order.status}
                                        </span>
                                    </div>

                                    <p>
                                        <strong>Customer:</strong>{" "}
                                        {order.user?.name || "Customer"}
                                    </p>

                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {order.user?.email || "Not available"}
                                    </p>

                                    <p>
                                        <strong>Date:</strong>{" "}
                                        {new Date(order.createdAt).toLocaleString()}
                                    </p>

                                    <div className="admin-order-items">
                                        <strong>Items:</strong>

                                        {order.items?.map((item, index) => (
                                            <p key={item._id || index}>
                                                {item.name || item.menuItem?.name}
                                                {" "} × {item.quantity}
                                                {" "} — ₹{item.price || item.menuItem?.price}
                                            </p>
                                        ))}
                                    </div>

                                    <h3>
                                        Total: ₹{order.totalAmount}
                                    </h3>

                                    {getNextStatuses(order.status).length > 0 && (
                                        <div className="status-update">
                                            <label>Update Status: </label>

                                            <select
                                                defaultValue=""
                                                onChange={(e) => {
                                                    if (e.target.value) {
                                                        handleStatusUpdate(
                                                            order._id,
                                                            e.target.value
                                                        );
                                                        e.target.value = "";
                                                    }
                                                }}
                                            >
                                                <option value="" disabled>
                                                    Select Status
                                                </option>

                                                {getNextStatuses(order.status).map(status => (
                                                    <option key={status} value={status}>
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    )}

                                </div>
                            ))
                        )}
                    </div>
                </>
            )}

        </div>
    );
}

export default AdminDashboard;
