import React from 'react';

const Settings = () => {
    return (
        <div className="dashboard-content">
            <div className="section-header">
                <h1 className="hero-title" style={{ fontSize: '2rem', marginBottom: '0' }}>
                    <span className="sidebar-icon">⚙️</span> Admin Settings
                </h1>
            </div>
            <p className="hero-subtitle" style={{ margin: '10px 0 30px' }}>
                Configure dealership preferences and system notifications.
            </p>

            <div className="inventory-section" style={{ maxWidth: '600px' }}>
                <div className="input-group">
                    <label>Dealership Name</label>
                    <input type="text" placeholder="e.g. Turbo Sales" defaultValue="Turbo Sales" />
                </div>

                <div className="input-group">
                    <label>Notification Email</label>
                    <input type="email" placeholder="admin@turbo.com" defaultValue="admin@turbo.com" />
                </div>

                <div className="input-group">
                    <label>System Theme</label>
                    <select className="hero-search" style={{ width: '100%', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '10px' }}>
                        <option>Dark Mode (Default)</option>
                        <option>High Contrast</option>
                        <option>System Default</option>
                    </select>
                </div>

                <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
                    <button className="btn-primary">Save Changes</button>
                    <button className="btn-outline" style={{ padding: '12px 25px' }}>Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default Settings; // Critical: Ensure this is here to fix the "Element type is invalid" error