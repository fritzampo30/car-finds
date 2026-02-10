import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
    return (
        <div className="dashboard-layout">
            {/* Requirement: A sidebar for the admin page */}
            <Sidebar />

            {/* This renders AdminHome, Users, Reports, or Settings */}
            <div className="main-content">
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;