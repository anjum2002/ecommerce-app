import React from 'react';
import { ShoppingBag, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <Link to="/" className="nav-logo">
                        <div className="logo-icon">
                            <ShoppingBag size={24} />
                        </div>
                        <span className="logo-text">LuxeCart</span>
                    </Link>
                    <p className="footer-description">
                        Experience the future of shopping with LuxeCart. Premium products, unmatched quality, and global delivery.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-link"><Facebook size={20} /></a>
                        <a href="#" className="social-link"><Twitter size={20} /></a>
                        <a href="#" className="social-link"><Instagram size={20} /></a>
                        <a href="#" className="social-link"><Youtube size={20} /></a>
                    </div>
                </div>

                <div className="footer-links-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/shop">Shop All</Link></li>
                        <li><Link to="/categories">Categories</Link></li>
                        <li><Link to="/wishlist">Wishlist</Link></li>
                        <li><Link to="/profile">My Account</Link></li>
                    </ul>
                </div>

                <div className="footer-links-section">
                    <h3>Support</h3>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/terms">Terms & Privacy</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                    </ul>
                </div>

                <div className="footer-newsletter">
                    <h3>Newsletter</h3>
                    <p>Subscribe to get special offers and once-in-a-lifetime deals.</p>
                    <form className="newsletter-form">
                        <input type="email" placeholder="Your Email" className="form-input" />
                        <button type="submit" className="btn btn-primary">Subscribe</button>
                    </form>
                    <div className="contact-info">
                        <div className="contact-item"><Mail size={16} /> contact@luxecart.com</div>
                        <div className="contact-item"><Phone size={16} /> +1 (555) LUXE-CART</div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>© 2026 LuxeCart. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
