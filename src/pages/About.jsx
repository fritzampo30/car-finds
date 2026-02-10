import React from 'react';

const About = () => {
    return (
        <div className="page-container">
            <div className="about-card">
                <header className="about-header">
                    <h1>Experience Premium Driving</h1>
                    <p>
                        Our Dealership is your premier destination for luxury vehicles,
                        certified pre-owned inventory, and world-class automotive maintenance.
                    </p>
                </header>

                <div className="about-grid">
                    {/* Section 1: Why Choose Us */}
                    <div className="info-box">
                        <h3><span className="icon">🏎️</span> Our Inventory</h3>
                        <ul>
                            <li>Exclusive New Model Launches</li>
                            <li>Multi-Point Certified Inspections</li>
                            <li>Flexible Financing Options</li>
                        </ul>
                    </div>

                    {/* Section 2: Showroom Hours */}
                    <div className="info-box">
                        <h3><span className="icon">🏁</span> Showroom Hours</h3>
                        <p><strong>Mon - Sat:</strong> 8:00 AM – 8:00 PM</p>
                        <p><strong>Sunday:</strong> 10:00 AM – 4:00 PM</p>
                        <p className="text-muted">Service center closed on Sundays.</p>
                    </div>
                </div>

                {/* Section 3: Department Contacts */}
                <div className="info-box full-width">
                    <h3><span className="icon">📱</span> Contact Departments</h3>
                    <div className="contacts-row">
                        <div className="contact-col">
                            <strong>Sales Team</strong>
                            <p>Inquiries & Test Drives</p>
                        </div>
                        <div className="contact-col">
                            <strong>Service Center</strong>
                            <p>Maintenance & Parts</p>
                        </div>
                        <div className="contact-col">
                            <strong>Finance Office</strong>
                            <p>Leasing & Credit Support</p>
                        </div>
                    </div>
                </div>

                <div className="about-actions">
                    <button className="btn-primary">View Inventory</button>
                    <button className="btn-outline">Book a Service</button>
                </div>
            </div>
        </div>
    );
};

export default About;