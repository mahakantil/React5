// src/Footer.js
import React from 'react';
import './Footer.css'; // We'll create this file next

function Footer() {
  return (
    <div className="footer">
      <div className="footer__container">
        {/* Placeholder for contact info */}
        <p>Questions? Call 987654321</p>

        <div className="footer__links">
          {/* Column 1 */}
          <div className="footer__column">
            <a href="/">FAQ</a>
            <a href="/">Investor Relations</a>
            <a href="/">Privacy</a>
            <a href="/">Speed Test</a>
          </div>

          {/* Column 2 */}
          <div className="footer__column">
            <a href="/">Help Centre</a>
            <a href="/">Jobs</a>
            <a href="/">Cookie Preferences</a>
            <a href="/">Legal Notices</a>
          </div>

          {/* Column 3 */}
          <div className="footer__column">
            <a href="/">Account</a>
            <a href="/">Ways to Watch</a>
            <a href="/">Corporate Information</a>
            <a href="/">Only on Netflix</a>
          </div>

          {/* Column 4 */}
          <div className="footer__column">
            <a href="/">Media Centre</a>
            <a href="/">Terms of Use</a>
            <a href="/">Contact Us</a>
          </div>
        </div>

        {/* Language Selector and Company Info */}
        <select className="footer__language">
          <option>English</option>
          <option>हिन्दी</option>
        </select>
        
        <p className="footer__country">Netflix India</p>
      </div>
    </div>
  );
}

export default Footer;