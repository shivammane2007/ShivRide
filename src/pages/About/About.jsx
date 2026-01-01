import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Award, Users, Shield, Zap } from 'lucide-react';
import { stats } from '../../data/bikes';
import './About.css';

const About = () => {
    const values = [
        {
            icon: Shield,
            title: 'Quality First',
            description: 'Every motorcycle in our collection meets the highest standards of engineering and craftsmanship.'
        },
        {
            icon: Zap,
            title: 'Performance Driven',
            description: 'We believe in delivering pure, uncompromising performance that thrills every rider.'
        },
        {
            icon: Users,
            title: 'Customer Focus',
            description: 'Your riding experience is our priority. We go above and beyond to exceed expectations.'
        },
        {
            icon: Award,
            title: 'Excellence',
            description: 'Striving for excellence in everything we do, from selection to service.'
        }
    ];

    return (
        <main className="about">
            {/* Hero Section */}
            <section className="about__hero">
                <div className="about__hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1558981359-219d50e32d0c?w=1920&h=800&fit=crop"
                        alt="About SHIV BikeRide"
                    />
                    <div className="about__hero-overlay"></div>
                </div>
                <div className="container">
                    <div className="about__hero-content">
                        <span className="section-tag">Our Story</span>
                        <h1 className="about__hero-title">
                            Born from <span className="text-gold">Passion</span>
                        </h1>
                        <p className="about__hero-text">
                            SHIV BikeRide was founded with a singular vision: to bring the world's most
                            extraordinary motorcycles to riders who demand nothing less than perfection.
                        </p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="about__story section">
                <div className="container">
                    <div className="about__story-grid">
                        <div className="about__story-image">
                            <img
                                src="https://images.unsplash.com/photo-1558980664-769d59546b3d?w=600&h=800&fit=crop"
                                alt="Motorcycle Workshop"
                            />
                            <div className="about__story-image-accent"></div>
                        </div>
                        <div className="about__story-content">
                            <span className="section-tag">The Beginning</span>
                            <h2 className="about__story-title">A Legacy of Excellence</h2>
                            <p>
                                What started as a passion project in 2015 has grown into one of India's most
                                trusted premium motorcycle dealerships. Our founder, an avid rider himself,
                                understood that buying a motorcycle is more than a transaction—it's the
                                beginning of countless adventures.
                            </p>
                            <p>
                                Today, SHIV BikeRide represents the finest brands from around the world,
                                offering an unparalleled selection of superbikes, sport bikes, adventure
                                machines, and luxury cruisers.
                            </p>
                            <div className="about__story-stats">
                                {stats.map((stat, index) => (
                                    <div key={index} className="about__stat">
                                        <span className="about__stat-value">{stat.value}</span>
                                        <span className="about__stat-label">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="about__mission section bg-secondary">
                <div className="container">
                    <div className="about__mission-grid">
                        <div className="about__mission-card">
                            <div className="about__mission-icon">
                                <Target size={32} />
                            </div>
                            <h3>Our Mission</h3>
                            <p>
                                To deliver an exceptional motorcycle ownership experience by offering
                                premium machines, expert service, and a community that shares our passion
                                for the open road.
                            </p>
                        </div>
                        <div className="about__mission-card">
                            <div className="about__mission-icon">
                                <Eye size={32} />
                            </div>
                            <h3>Our Vision</h3>
                            <p>
                                To be the definitive destination for motorcycle enthusiasts in India,
                                setting the standard for quality, service, and the pure joy of riding.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="about__values section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">What Drives Us</span>
                        <h2 className="section-title">Our Values</h2>
                    </div>
                    <div className="about__values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="value-card">
                                <div className="value-card__icon">
                                    <value.icon size={28} />
                                </div>
                                <h3 className="value-card__title">{value.title}</h3>
                                <p className="value-card__text">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="about__cta">
                <div className="about__cta-bg">
                    <div className="about__cta-gradient"></div>
                </div>
                <div className="container">
                    <div className="about__cta-content">
                        <h2>Join the SHIV BikeRide Family</h2>
                        <p>Experience the difference of riding with a team that truly understands your passion.</p>
                        <Link to="/contact" className="btn btn-primary btn-lg">
                            Get in Touch
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
