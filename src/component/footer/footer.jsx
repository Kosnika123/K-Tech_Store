import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin, FiGlobe, FiCreditCard,  } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand & Socials */}
        <div className="footer-section">
          <NavLink to="/" className="footer-logo" aria-label="K-TECH Home">K-TECH</NavLink>
          <p className="footer-description">
            Premium technology for the modern digital lifestyle. Innovation meets performance.
          </p>
          <div className="social-icons">
            <a href="https://facebook.com" className="social-btn" aria-label="Facebook"><FiFacebook /></a>
            <a href="https://twitter.com" className="social-btn" aria-label="Twitter" ><FiTwitter /></a>
            <a href="https://instagram.com" className="social-btn" aria-label="Instagram" ><FiInstagram /></a>
            <a href="https://linkedin.com" className="social-btn" aria-label="LinkedIn"><FiLinkedin /></a>
          </div>
        </div>

        {/* Company */}
        <div className="footer-section">
          <h3>Company</h3>
          <ul className="footer-links">
            <li><NavLink to="/aboutUs" className="footer-link"><FiGlobe /> About</NavLink></li>
            <li><a href="/" className="footer-link">Careers</a></li>
            <li><NavLink to="/blog" className="footer-link">Blog</NavLink></li>
            <li><a href="/" className="footer-link">Press</a></li>
          </ul>
        </div>

        {/* Shop */}
        <div className="footer-section">
          <h3>Shop</h3>
          <ul className="footer-links">
            <li><NavLink to="/products" className="footer-link">All Products</NavLink></li>
            <li><NavLink to="/category/laptops" className="footer-link">Laptops</NavLink></li>
            <li><NavLink to="/category/phones" className="footer-link">Phones</NavLink></li>
            <li><NavLink to="/category/audio" className="footer-link">Audio Gear</NavLink></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3>Support</h3>
          <ul className="footer-links">
            <li className="footer-link"><FiMapPin /> 123 Tech Avenue, Lagos, NG</li>
            <li className="footer-link"><FiPhone /> +234 800 KTECH (24/7)</li>
            <li className="footer-link"><FiMail /> support@k-tech.com</li>
            <li><a href="/" className="footer-link">Help Center</a></li>
          </ul>
        </div>

        {/* Newsletter & Payments */}
        <div className="footer-section">
          <h3>Stay Connected</h3>
          <p style={{color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem'}}>
            Latest deals & tech updates
          </p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()} aria-label="Newsletter subscription">
            <input 
              type="email" 
              placeholder="your@email.com" 
              className="newsletter-input" 
              required 
            />
            <button type="submit" className="newsletter-btn">Subscribe</button>
          </form>
          
          <div className="payment-methods">
            <div className="payment-badge"><FiCreditCard /> Cards</div>
            <div className="payment-badge">Paystack</div>
            <div className="payment-badge">Flutterwave</div>
          </div>

          <div className="app-stores" style={{marginTop: '1rem'}}>
            {/* <a href="#" className="app-badge" aria-label="Download App Store"><FiApple /> App Store</a> */}
            {/* <a href="#" className="app-badge" aria-label="Download Google Play"><FiAndroid /> Play Store</a> */}
          </div>
        </div>
      </div>

      <div className="footer-divider"></div>
      
      <div className="footer-bottom">
         
          © {currentYear} K-TECH Store. All rights reserved 
         <p>
          <NavLink to="/privacy" className="footer-link"> Privacy Policy</NavLink> | 
          <NavLink to="/terms" className="footer-link"> Terms of Service</NavLink>
        </p>
      </div>
    </footer>
  );
};

export default Footer;