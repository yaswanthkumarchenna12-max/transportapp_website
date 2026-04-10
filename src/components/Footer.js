import React from 'react';
import './Footer.css';

// Simple functional component - JSX demonstration
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span>🚌 TransportHub</span>
          <p>Your trusted transport partner across India.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Services</li>
            <li>Book Now</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>📞 +91-9876543210</p>
          <p>✉️ support@transporthub.in</p>
          <p>📍 Chennai, Tamil Nadu</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 TransportHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
