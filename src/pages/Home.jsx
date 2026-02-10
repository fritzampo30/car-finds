import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <h1 className="hero-title">Find Your Dream <span className="text-gradient">Performance</span></h1>
                <p className="hero-subtitle">
                    Discover our exclusive collection of premium vehicles and luxury sports cars.
                </p>

                <div className="search-bar-container">
                    <input type="text" placeholder="Search by model, make, or year..." className="hero-search" />
                    <button className="btn-primary">Search Inventory</button>
                </div>
            </section>

            {/* Featured Inventory Grid */}
            <section className="featured-section">
                <div className="section-header">
                    <h2>Featured Arrivals</h2>
                    <Link to="/about" className="view-all">View All Vehicles →</Link>
                </div>

                <div className="car-grid">
                    {/* Car 1: Porsche */}
                    <div className="car-card">
                        <div className="car-image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"
                                alt="Porsche 911 GT3"
                                className="car-image"
                            />
                        </div>
                        <div className="car-info">
                            <h3>2024 Porsche 911 GT3</h3>
                            <p className="car-price">$182,900</p>
                            <div className="car-specs">
                                <span>Twin-Turbo</span> • <span>Manual</span> • <span>502 HP</span>
                            </div>
                            <button className="btn-outline full-width">View Details</button>
                        </div>
                    </div>

                    {/* Car 2: BMW */}
                    <div className="car-card">
                        <div className="car-image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800"
                                alt="BMW M4 Competition"
                                className="car-image"
                            />
                        </div>
                        <div className="car-info">
                            <h3>2023 BMW M4 Comp.</h3>
                            <p className="car-price">$84,200</p>
                            <div className="car-specs">
                                <span>AWD</span> • <span>Automatic</span> • <span>503 HP</span>
                            </div>
                            <button className="btn-outline full-width">View Details</button>
                        </div>
                    </div>

                    {/* Car 3: Audi - FIXED IMAGE LINK */}
                    <div className="car-card">
                        <div className="car-image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800"
                                alt="Audi RS7 Sportback"
                                className="car-image"
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/800x500/0a0e17/ffffff?text=Audi+RS7+Coming+Soon';
                                }}
                            />
                        </div>
                        <div className="car-info">
                            <h3>2024 Porsche 911</h3>
                            <p className="car-price">$127,800</p>
                            <div className="car-specs">
                                <span>Flat 6</span> • <span>Automatic</span> • <span>651 HP</span>
                            </div>
                            <button className="btn-outline full-width">View Details</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;