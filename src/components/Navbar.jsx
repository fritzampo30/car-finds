import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-brand">
                    <span className="brand-icon"></span> CarFinds
                </div>

                <div className="nav-links">
                    <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>About</NavLink>
                    <Link to="/dashboard">Dashboard</Link>
                    <NavLink to="/register" className={({ isActive }) => isActive ? "active-link" : ""}>Register</NavLink>
                    <Link to="/login" className="login-btn">Login</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;