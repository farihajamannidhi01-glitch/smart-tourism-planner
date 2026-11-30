import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <span className="logo-accent">Smart</span>Tourists
                    </Link>
                    <p className="footer-desc">
                        Your ultimate smart companion for planning trips, exploring top destinations, calculating travel budgets, and organizing custom itineraries across beautiful Bangladesh.
                    </p>
                </div>
                
                <div className="footer-links-group">
                    <div className="footer-col">
                        <h4>Explore</h4>
                        <Link to="/destinations">Destinations</Link>
                        <Link to="/packages">Travel Packages</Link>
                        <Link to="/trip-planner">Trip Planner</Link>
                    </div>

                    <div className="footer-col">
                        <h4>Community</h4>
                        <Link to="/wishlist">Wishlist</Link>
                        <Link to="/contact">Support Contact</Link>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <a href="#">About Us</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Smart Tourists. Designed for premium travel experiences.</p>
            </div>
        </footer>
    );
};

export default Footer;
