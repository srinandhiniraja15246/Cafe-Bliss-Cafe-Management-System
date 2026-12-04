
import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Menu() {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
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
            } finally {
                setLoading(false);
            }
        };

        fetchMenu();
    }, []);

    const handleAddToCart = (item) => {
        addToCart(item);
        alert(`${item.name} added to cart successfully!`);
    };

    return (
        <div className="menu-page">

            <div className="menu-heading">
                <h1>Our Delicious Menu</h1>
                <p>Discover your favourite food and beverages</p>

                <button
                    className="view-cart-btn"
                    onClick={() => navigate("/cart")}
                >
                    View Cart
                </button>
            </div>

            {loading && <p className="menu-message">Loading menu...</p>}

            {error && <p className="menu-error">{error}</p>}

            {!loading && !error && (
                <div className="menu-container">
                    {menuItems
                        .filter((item) => item.available !== false)
                        .map((item) => (
                            <div className="menu-card" key={item._id}>
                                <span className="menu-category">
                                    {item.category}
                                </span>

                                <h3>{item.name}</h3>
                                <p>{item.description}</p>
                                <h4>₹{item.price}</h4>

                                <button
                                    onClick={() => handleAddToCart(item)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        ))}
                </div>
            )}
        </div>
    );
}

export default Menu;

