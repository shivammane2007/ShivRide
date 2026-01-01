import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Form submitted:', formData);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        }, 3000);
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: 'Visit Us',
            details: ['123 Motor Street', 'Andheri West, Mumbai', 'Maharashtra 400053']
        },
        {
            icon: Phone,
            title: 'Call Us',
            details: ['+91 98765 43210', '+91 98765 43211']
        },
        {
            icon: Mail,
            title: 'Email Us',
            details: ['info@shivbikeride.com', 'sales@shivbikeride.com']
        },
        {
            icon: Clock,
            title: 'Working Hours',
            details: ['Mon - Sat: 10:00 AM - 8:00 PM', 'Sunday: 11:00 AM - 6:00 PM']
        }
    ];

    return (
        <main className="contact">
            {/* Hero Section */}
            <section className="contact__hero">
                <div className="container">
                    <span className="section-tag">Get in Touch</span>
                    <h1 className="contact__hero-title">Contact Us</h1>
                    <p className="contact__hero-text">
                        Have questions? Want to book a test ride? We're here to help you
                        find your perfect motorcycle.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="contact__content section">
                <div className="container">
                    <div className="contact__grid">
                        {/* Contact Form */}
                        <div className="contact__form-wrapper">
                            <h2 className="contact__form-title">Send us a Message</h2>
                            {isSubmitted ? (
                                <div className="contact__success">
                                    <CheckCircle size={48} />
                                    <h3>Message Sent!</h3>
                                    <p>Thank you for reaching out. We'll get back to you shortly.</p>
                                </div>
                            ) : (
                                <form className="contact__form" onSubmit={handleSubmit}>
                                    <div className="contact__form-row">
                                        <div className="contact__form-group">
                                            <label htmlFor="name">Full Name *</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                className="input"
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="contact__form-group">
                                            <label htmlFor="email">Email Address *</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                className="input"
                                                placeholder="john@example.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="contact__form-row">
                                        <div className="contact__form-group">
                                            <label htmlFor="phone">Phone Number</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                className="input"
                                                placeholder="+91 98765 43210"
                                                value={formData.phone}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="contact__form-group">
                                            <label htmlFor="subject">Subject *</label>
                                            <select
                                                id="subject"
                                                name="subject"
                                                className="input select"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select a subject</option>
                                                <option value="test-ride">Book a Test Ride</option>
                                                <option value="inquiry">General Inquiry</option>
                                                <option value="purchase">Purchase Inquiry</option>
                                                <option value="service">Service Request</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="contact__form-group">
                                        <label htmlFor="message">Your Message *</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            className="input textarea"
                                            placeholder="Tell us how we can help you..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-lg contact__submit">
                                        Send Message
                                        <Send size={18} />
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div className="contact__info">
                            <h2 className="contact__info-title">Contact Information</h2>
                            <p className="contact__info-text">
                                Visit our showroom to experience our collection in person,
                                or reach out through any of the channels below.
                            </p>
                            <div className="contact__info-list">
                                {contactInfo.map((item, index) => (
                                    <div key={index} className="contact__info-item">
                                        <div className="contact__info-icon">
                                            <item.icon size={22} />
                                        </div>
                                        <div className="contact__info-content">
                                            <h4>{item.title}</h4>
                                            {item.details.map((detail, i) => (
                                                <p key={i}>{detail}</p>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Map Placeholder */}
                            <div className="contact__map">
                                <div className="contact__map-placeholder">
                                    <MapPin size={48} />
                                    <p>Interactive Map</p>
                                    <span>Coming Soon</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contact;
