import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Sign In</h2>
                <p className="auth-subtitle"></p>

                <form className="auth-form">
                    <div className="input-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="name@gmail.com" required />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" placeholder="••••••••" required />
                    </div>

                    <div className="auth-actions">
                        <button type="submit" className="btn-primary">Sign in</button>
                        <Link to="/register" className="btn-outline">Create account</Link>
                    </div>
                </form>

                <div className="auth-footer">
                    <Link to="#">Forgot password?</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;