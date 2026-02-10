import React from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Create Account</h2>
                <p className="auth-subtitle">Join the CarFinds Community</p>

                <form className="auth-form">
                    <div className="input-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Name" required />
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="name@gmail.com" required />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" placeholder="Min. 8 characters" required />
                    </div>

                    <div className="auth-actions">
                        <button type="submit" className="btn-primary">Register</button>
                        <Link to="/login" className="btn-outline">Sign in instead</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;