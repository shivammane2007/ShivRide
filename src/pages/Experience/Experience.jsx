import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Users, MapPin } from 'lucide-react';
import { experiences } from '../../data/bikes';
import './Experience.css';

const Experience = () => {
    return (
        <main className="experience">
            {/* Hero Section */}
            <section className="experience__hero">
                <div className="experience__hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1558981033-0f0309284409?w=1920&h=800&fit=crop"
                        alt="Motorcycle Experience"
                    />
                    <div className="experience__hero-overlay"></div>
                </div>
                <div className="container">
                    <div className="experience__hero-content">
                        <span className="section-tag">Premium Experiences</span>
                        <h1 className="experience__hero-title">
                            Ride Beyond <span className="text-gold">Limits</span>
                        </h1>
                        <p className="experience__hero-text">
                            Discover the thrill of riding premium motorcycles through curated experiences.
                            From night rides to track days, adventure awaits.
                        </p>
                    </div>
                </div>
            </section>

            {/* Experiences Grid */}
            <section className="experience__grid section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Choose Your Adventure</span>
                        <h2 className="section-title">Our Experiences</h2>
                    </div>

                    <div className="experiences-grid">
                        {experiences.map((exp, index) => (
                            <article key={exp.id} className="experience-card">
                                <div className="experience-card__image-wrapper">
                                    <img
                                        src={exp.image}
                                        alt={exp.title}
                                        className="experience-card__image"
                                        onError={(e) => {
                                            e.target.src = `https://images.unsplash.com/photo-${index === 0 ? '1568772585407-9361f9bf3a87' : index === 1 ? '1558981359-219d50e32d0c' : index === 2 ? '1449426468159-d96dbf08f19f' : '1558981806-ec527fa84c39'}?w=600&h=400&fit=crop`;
                                        }}
                                    />
                                    <div className="experience-card__overlay"></div>
                                </div>
                                <div className="experience-card__content">
                                    <h3 className="experience-card__title">{exp.title}</h3>
                                    <p className="experience-card__description">{exp.description}</p>
                                    <div className="experience-card__meta">
                                        <div className="experience-card__meta-item">
                                            <Clock size={16} />
                                            <span>{exp.duration}</span>
                                        </div>
                                        <div className="experience-card__meta-item">
                                            <Users size={16} />
                                            <span>{exp.groupSize}</span>
                                        </div>
                                    </div>
                                    <Link to="/contact" className="btn btn-outline-gold experience-card__btn">
                                        Book Now
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="experience__cta">
                <div className="experience__cta-bg">
                    <div className="experience__cta-gradient"></div>
                </div>
                <div className="container">
                    <div className="experience__cta-content">
                        <h2>Ready for Your Next Adventure?</h2>
                        <p>Contact us to customize your perfect riding experience.</p>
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

export default Experience;
