
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
    const location = useLocation();
    const [user, setUser] = useState(null);

    // Check logged-in user
    useEffect(() => {
        const loggedInUser = localStorage.getItem("user");

        if (loggedInUser) {
            try {
                setUser(JSON.parse(loggedInUser));
            } catch (error) {
                console.error("Unable to read user details:", error);
                setUser(null);
            }
        } else {
            setUser(null);
        }
    }, [location]);

    // Logout function
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        window.location.href = "/login";
    };

    return (
        <nav className="navbar">

            {/* Cafe Logo */}
            <Link to="/" className="navbar-logo">
                <span className="logo-icon">☕</span>
                <span>Cafe Bliss</span>
            </Link>

            {/* Navigation Links */}
            <div className="navbar-links">

                <Link to="/">Home</Link>

                <Link to="/menu">Menu</Link>

                <Link to="/cart">Cart</Link>

                {user && (
                    <Link to="/orders">My Orders</Link>
                )}
                {user && <Link to="/profile">My Profile</Link>}

                {/* Admin Links */}
                {user?.role === "admin" && (
                    <>
                        <Link to="/admin">
                            Admin Dashboard
                        </Link>

                        <Link to="/admin/menu">
                            Manage Menu
                        </Link>
                    </>
                )}

                {/* Login and Register */}
                {!user ? (
                    <>
                        <Link to="/login">
                            Login
                        </Link>

                        <Link to="/register" className="nav-register">
                            Register
                        </Link>
                    </>
                ) : (

                    <button
                        className="nav-logout"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                )}

            </div>

        </nav>
    );
}

export default Navbar;




