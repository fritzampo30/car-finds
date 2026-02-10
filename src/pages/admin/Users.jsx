import React from 'react';

const Users = () => (
    <div className="dashboard-content">
        <h1 className="hero-title"><span className="text-gradient">User</span> Management</h1>
        <p className="hero-subtitle">Manage administrative roles and system permissions.</p>

        <div className="inventory-section">
            <div className="inventory-table">
                <div className="table-row header">
                    <span>Full Name</span>
                    <span>Role</span>
                    <span>Last Login</span>
                    <span>Status</span>
                </div>
                {/* Example Admin User */}
                <div className="table-row">
                    <span>Admin User</span>
                    <span style={{ color: 'var(--accent-blue)' }}>Super Admin</span>
                    <span className="stat-trend">2 mins ago</span>
                    <span><span className="status-tag available">Active</span></span>
                </div>
                {/* Example Staff User */}
                <div className="table-row">
                    <span>Sales Manager</span>
                    <span>Editor</span>
                    <span className="stat-trend">1 day ago</span>
                    <span><span className="status-tag available">Active</span></span>
                </div>
            </div>
        </div>
    </div>
);

export default Users;