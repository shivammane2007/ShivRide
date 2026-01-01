import { Link } from 'react-router-dom';
import {
    Facebook,
    Instagram,
    Twitter,
    Youtube,
    Mail,
    Phone,
    MapPin,
    ArrowUpRight
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { label: 'Home', path: '/' },
        { label: 'Shop Bikes', path: '/shop' },
        { label: 'Ride Experience', path: '/experience' },
        { label: 'Gallery', path: '/gallery' },
        { label: 'About Us', path: '/about' },
        { label: 'Contact', path: '/contact' }
    ];

    const bikeCategories = [
        { label: 'Superbikes', path: '/shop?category=superbike' },
        { label: 'Sport Bikes', path: '/shop?category=sport' },
        { label: 'Naked Bikes', path: '/shop?category=naked' },
        { label: 'Adventure', path: '/shop?category=adventure' },
        { label: 'Cruisers', path: '/shop?category=cruiser' }
    ];

    const socialLinks = [
        { icon: Facebook, url: '#', label: 'Facebook' },
        { icon: Instagram, url: '#', label: 'Instagram' },
        { icon: Twitter, url: '#', label: 'Twitter' },
        { icon: Youtube, url: '#', label: 'YouTube' }
    ];

    return (
        <footer className="footer">
            {/* Main Footer */}
            <div className="footer__main">
                <div className="container">
                    <div className="footer__grid">
                        {/* Brand Column */}
                        <div className="footer__brand">
                            <Link to="/" className="footer__logo">
                                <span className="footer__logo-text">SHIV</span>
                                <span className="footer__logo-accent">BikeRide</span>
                            </Link>
                            <p className="footer__tagline">
                                Experience Power, Precision and Perfection. Premium sports motorcycles
                                for those who demand the extraordinary.
                            </p>
                            <div className="footer__social">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.url}
                                        className="footer__social-link"
                                        aria-label={social.label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <social.icon size={20} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer__column">
                            <h4 className="footer__heading">Quick Links</h4>
                            <ul className="footer__list">
                                {quickLinks.map((link) => (
                                    <li key={link.path}>
                                        <Link to={link.path} className="footer__link">
                                            {link.label}
                                            <ArrowUpRight size={14} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Categories */}
                        <div className="footer__column">
                            <h4 className="footer__heading">Categories</h4>
                            <ul className="footer__list">
                                {bikeCategories.map((category) => (
                                    <li key={category.path}>
                                        <Link to={category.path} className="footer__link">
                                            {category.label}
                                            <ArrowUpRight size={14} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="footer__column">
                            <h4 className="footer__heading">Contact Us</h4>
                            <ul className="footer__contact">
                                <li>
                                    <MapPin size={18} className="footer__contact-icon" />
                                    <span>123 Motor Street, Mumbai, Maharashtra 400001</span>
                                </li>
                                <li>
                                    <Phone size={18} className="footer__contact-icon" />
                                    <a href="tel:+919876543210">+91 98765 43210</a>
                                </li>
                                <li>
                                    <Mail size={18} className="footer__contact-icon" />
                                    <a href="mailto:info@shivbikeride.com">info@shivbikeride.com</a>
                                </li>
                            </ul>
                            <Link to="/contact" className="btn btn-outline-gold footer__cta">
                                Book a Test Ride
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer__bottom">
                <div className="container">
                    <div className="footer__bottom-content">
                        <p className="footer__copyright">
                            © {currentYear} SHIV BikeRide. All rights reserved.
                        </p>
                        <div className="footer__legal">
                            <Link to="/privacy">Privacy Policy</Link>
                            <Link to="/terms">Terms & Conditions</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
