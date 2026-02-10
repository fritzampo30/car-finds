import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 1. Layout & Shared Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// 2. Main Pages
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';

// 3. Admin Layout & Subpages (Check your folder paths!)
import Dashboard from './pages/Dashboard';
import AdminHome from './pages/admin/AdminHome';
import Users from './pages/admin/Users';
import Reports from './pages/admin/Reports';
import Settings from './pages/admin/Settings';

import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar /> {/* Requirement: Navbar on all pages */}

        <main className="main-content">
          <Routes>
            {/* Standard Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin Section: Uses Nested Routes */}
            <Route path="/dashboard" element={<Dashboard />}>
              <Route index element={<AdminHome />} />       {/* Admin dashboard subpage */}
              <Route path="users" element={<Users />} />     {/* Admin users subpage */}
              <Route path="reports" element={<Reports />} /> {/* Admin reports subpage */}
              <Route path="settings" element={<Settings />} /> {/* Admin settings subpage */}
            </Route>
          </Routes>
        </main>

        <Footer /> {/* Requirement: Footer on all pages */}
      </div>
    </Router>
  );
}

export default App;