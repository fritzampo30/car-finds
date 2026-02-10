import React from 'react';
import { NavLink } from 'react-router-dom';
// Optional: If you want icons, you can install 'react-icons'
// import { FaChartPie, FaUsers, FaFileAlt, FaCog } from 'react-icons/fa';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <span className="text-gradient">Admin</span> Portal
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <NavLink
                    to="/dashboard/home"
                    className={({ isActive }) => isActive ? "sidebar-item active" : "sidebar-item"}
                >
                    📊 Dashboard
                </NavLink>

                <NavLink
                    to="/dashboard/users"
                    className={({ isActive }) => isActive ? "sidebar-item active" : "sidebar-item"}
                >
                    👥 Users
                </NavLink>

                <NavLink
                    to="/dashboard/reports"
                    className={({ isActive }) => isActive ? "sidebar-item active" : "sidebar-item"}
                >
                    📈 Reports
                </NavLink>

                <NavLink
                    to="/dashboard/settings"
                    className={({ isActive }) => isActive ? "sidebar-item active" : "sidebar-item"}
                >
                    ⚙️ Settings
                </NavLink>
            </nav>

            {/* Footer area of the sidebar for account/logout */}
            <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="sidebar-item" style={{ fontSize: '0.85rem', opacity: 0.7 }}>
                    System v1.0.4
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;