import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/shop', label: 'Shop' },
        { path: '/experience', label: 'Experience' },
        { path: '/gallery', label: 'Gallery' },
        { path: '/about', label: 'About' },
        { path: '/contact', label: 'Contact' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [isMobileMenuOpen]);

    return (
        <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
            <div className="header__container">
                {/* Logo */}
                <Link to="/" className="header__logo">
                    <span className="header__logo-text">SHIV</span>
                    <span className="header__logo-accent">BikeRide</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="header__nav">
                    <ul className="header__nav-list">
                        {navLinks.map((link) => (
                            <li key={link.path} className="header__nav-item">
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* CTA Button */}
                <div className="header__actions">
                    <Link to="/contact" className="btn btn-primary header__cta">
                        <Phone size={16} />
                        Book Ride
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="header__menu-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`header__mobile-menu ${isMobileMenuOpen ? 'header__mobile-menu--open' : ''}`}>
                <nav className="header__mobile-nav">
                    <ul className="header__mobile-list">
                        {navLinks.map((link, index) => (
                            <li
                                key={link.path}
                                className="header__mobile-item"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `header__mobile-link ${isActive ? 'header__mobile-link--active' : ''}`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <Link to="/contact" className="btn btn-primary btn-lg header__mobile-cta">
                        <Phone size={18} />
                        Book Your Ride
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
