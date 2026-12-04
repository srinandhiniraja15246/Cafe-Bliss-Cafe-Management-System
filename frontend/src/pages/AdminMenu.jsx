
import React, { useEffect, useState } from "react";
import API from "../services/api";

function AdminMenu() {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: ""
    });

    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    // FETCH ALL MENU ITEMS
    const fetchMenu = async () => {
        try {
            const response = await API.get("/menu");

            const items = Array.isArray(response.data)
                ? response.data
                : response.data.menuItems ||
                  response.data.items ||
                  [];

            setMenuItems(items);
        } catch (err) {
            setError("Unable to load menu items.");
            console.error(err.response?.data || err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMenu();
    }, []);

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // ADD OR UPDATE MENU ITEM
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const data = {
                ...formData,
                price: Number(formData.price)
            };

            if (editingId) {
                await API.put(`/menu/${editingId}`, data, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                alert("Menu item updated successfully!");
            } else {
                await API.post("/menu", data, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                alert("Menu item added successfully!");
            }

            setFormData({
                name: "",
                description: "",
                price: "",
                category: ""
            });

            setEditingId(null);
            fetchMenu();

        } catch (err) {
            console.error("Menu save error:", err.response?.data || err);
            setError(
                err.response?.data?.message ||
                "Unable to save menu item."
            );
        }
    };

    // EDIT MENU ITEM
    const handleEdit = (item) => {
        setEditingId(item._id);

        setFormData({
            name: item.name || "",
            description: item.description || "",
            price: item.price ?? "",
            category: item.category || ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE MENU ITEM
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this menu item?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/menu/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Menu item deleted successfully!");

            if (editingId === id) {
                handleCancel();
            }

            fetchMenu();

        } catch (err) {
            console.error("Delete error:", err.response?.data || err);

            alert(
                err.response?.data?.message ||
                "Unable to delete menu item."
            );
        }
    };

    // CHANGE MENU AVAILABILITY
    const handleAvailability = async (item) => {
        try {
            const updatedData = {
                name: item.name,
                description: item.description,
                price: item.price,
                category: item.category,
                image: item.image || "",
                available: item.available === false
            };

            await API.put(`/menu/${item._id}`, updatedData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert(
                item.available === false
                    ? "Menu item is now Available!"
                    : "Menu item is now Unavailable!"
            );

            fetchMenu();

        } catch (err) {
            console.error(
                "Availability update error:",
                err.response?.data || err
            );

            alert(
                err.response?.data?.message ||
                "Unable to update menu availability."
            );
        }
    };

    // CANCEL EDIT
    const handleCancel = () => {
        setEditingId(null);

        setFormData({
            name: "",
            description: "",
            price: "",
            category: ""
        });
    };

    if (loading) {
        return (
            <h2 className="admin-message">
                Loading menu...
            </h2>
        );
    }

    return (
        <div className="admin-menu-page">

            {/* PAGE HEADING */}
            <div className="admin-menu-heading">
                <h1>Menu Management</h1>
                <p>Add, edit and manage Cafe Bliss menu items</p>
            </div>

            {error && (
                <p className="admin-error">
                    {error}
                </p>
            )}

            {/* ADD / EDIT FORM */}
            <div className="admin-menu-form">

                <h2>
                    {editingId
                        ? "Edit Menu Item"
                        : "Add New Menu Item"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Item Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Item Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0.01"
                        step="0.01"
                        required
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category (Coffee, Tea, Snacks...)"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {editingId
                            ? "Update Item"
                            : "Add Item"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="cancel-edit-btn"
                            onClick={handleCancel}
                        >
                            Cancel Edit
                        </button>
                    )}

                </form>
            </div>

            {/* EXISTING MENU ITEMS */}
            <div className="admin-menu-list">

                <h2>Existing Menu Items</h2>

                {menuItems.length === 0 ? (
                    <p>No menu items available.</p>
                ) : (

                    <div className="admin-menu-container">

                        {menuItems.map((item) => (

                            <div
                                className="admin-menu-card"
                                key={item._id}
                            >

                                <span className="menu-category">
                                    {item.category}
                                </span>

                                <h3>{item.name}</h3>

                                <p>{item.description}</p>

                                <h4>₹{item.price}</h4>

                                {/* AVAILABILITY STATUS */}
                                <p
                                    className={
                                        item.available === false
                                            ? "item-unavailable"
                                            : "item-available"
                                    }
                                >
                                    Status:{" "}
                                    {item.available === false
                                        ? "Unavailable"
                                        : "Available"}
                                </p>

                                {/* AVAILABILITY BUTTON */}
                                <button
                                    className="availability-btn"
                                    onClick={() => handleAvailability(item)}
                                >
                                    {item.available === false
                                        ? "Mark Available"
                                        : "Mark Unavailable"}
                                </button>

                                {/* EDIT AND DELETE */}
                                <div className="admin-menu-actions">

                                    <button
                                        className="edit-menu-btn"
                                        onClick={() => handleEdit(item)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-menu-btn"
                                        onClick={() => handleDelete(item._id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default AdminMenu;

