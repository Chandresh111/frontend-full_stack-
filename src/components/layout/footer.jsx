import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'; // Import the dedicated CSS

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        {/* Column 1: Brand and Mission */}
        <div className="footer-column brand-info">
          <Link to="/" className="footer-brand-logo">
            News<span className="brand-highlight">Curate</span>
          </Link>
          <p className="brand-mission">
            Your source for objective, timely, and personalized news from around the globe. Curated for you.
          </p>
          <div className="social-icons">
            {/* Placeholder for social media links */}
            <a href="#" className="social-link">F</a>
            <a href="#" className="social-link">T</a>
            <a href="#" className="social-link">L</a>
          </div>
        </div>
        
        {/* Column 2: Quick Links (Navigation) */}
        <div className="footer-column">
          <h3 className="column-title">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/feed">Latest News</Link></li>
            <li><Link to="/reading-list">Saved Articles</Link></li>
            <li><Link to="/admin">Admin Dashboard</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>
        
        {/* Column 3: Topics (Based on your seed data) */}
        <div className="footer-column">
          <h3 className="column-title">Categories</h3>
          <ul className="footer-links">
            <li><Link to="/feed?topic=finance">Finance</Link></li>
            <li><Link to="/feed?topic=technology">Technology</Link></li>
            <li><Link to="/feed?topic=sports">Sports</Link></li>
            <li><Link to="/feed?topic=health">Health</Link></li>
          </ul>
        </div>
        
        {/* Column 4: Legal and Contact */}
        <div className="footer-column">
          <h3 className="column-title">Support</h3>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar: Copyright */}
      <div className="footer-bottom">
        <p>&copy; {currentYear} NewsCurate. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;