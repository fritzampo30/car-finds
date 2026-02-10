import React from 'react';

const AdminHome = () => {
    return (
        <div className="dashboard-content">
            <h1 className="hero-title"><span className="text-gradient">Dashboard</span> Overview</h1>
            <p className="hero-subtitle">Real-time performance metrics for CarFinds.</p>

            {/* Requirement: Dashboard subpage content */}
            <div className="stats-grid">
                <div className="stat-card">
                    <span className="stat-trend up">↑ 12.5%</span>
                    <div className="stat-number">42</div>
                    <p className="stat-trend">Units Sold This Month</p>
                </div>
                <div className="stat-card">
                    <span className="stat-trend up">↑ 8.2%</span>
                    <div className="stat-number">$128.4k</div>
                    <p className="stat-trend">Total Revenue</p>
                </div>
                <div className="stat-card">
                    <span className="stat-trend" style={{ color: 'var(--warning-orange)' }}>↓ 2.1%</span>
                    <div className="stat-number">156</div>
                    <p className="stat-trend">Active Listings</p>
                </div>
            </div>

            <div className="inventory-section">
                <div className="section-header">
                    <h3>Recent Inventory</h3>
                    <button className="view-all" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>View All Inventory</button>
                </div>

                <div className="inventory-table">
                    <div className="table-row header">
                        <span>Vehicle Model</span>
                        <span>Price</span>
                        <span>Status</span>
                        <span>Date Added</span>
                    </div>
                    <div className="table-row">
                        <span>2024 Tesla Model 3</span>
                        <span className="car-price">$38,990</span>
                        <span><span className="status-tag available">Available</span></span>
                        <span className="stat-trend">Feb 10, 2026</span>
                    </div>
                    <div className="table-row">
                        <span>2023 Porsche 911</span>
                        <span className="car-price">$114,200</span>
                        <span><span className="status-tag pending">Pending</span></span>
                        <span className="stat-trend">Feb 08, 2026</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminHome;