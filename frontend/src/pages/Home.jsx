
import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page">

            <section className="hero-section">
                <div className="hero-content">
                    <p className="hero-subtitle">
                        WELCOME TO OUR CAFE
                    </p>

                    <h1>
                        Fresh Coffee,<br />
                        Happy Moments.
                    </h1>

                    <p className="hero-description">
                        Enjoy delicious coffee, tasty snacks
                        and your favourite cafe moments.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/menu" className="primary-btn">
                            Explore Menu
                        </Link>

                        <Link to="/register" className="secondary-btn">
                            Join Us
                        </Link>
                    </div>
                </div>
            </section>

            <section className="features-section">
                <h2>Why Choose Our Cafe?</h2>

                <div className="features-container">
                    <div className="feature-card">
                        <h3>☕ Fresh Coffee</h3>
                        <p>Freshly prepared coffee for every mood.</p>
                    </div>

                    <div className="feature-card">
                        <h3>🍰 Delicious Food</h3>
                        <p>Enjoy tasty food made with care.</p>
                    </div>

                    <div className="feature-card">
                        <h3>🚀 Easy Ordering</h3>
                        <p>Order your favourite items online.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default Home;
