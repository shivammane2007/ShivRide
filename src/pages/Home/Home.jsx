import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, ChevronRight, Zap, Shield, Award, Clock } from 'lucide-react';
import BikeCard from '../../components/BikeCard';
import { bikes, testimonials, stats } from '../../data/bikes';
import './Home.css';

const Home = () => {
    // Scroll reveal effect
    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal');

        const revealOnScroll = () => {
            reveals.forEach((element) => {
                const windowHeight = window.innerHeight;
                const revealTop = element.getBoundingClientRect().top;
                const revealPoint = 150;

                if (revealTop < windowHeight - revealPoint) {
                    element.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll(); // Initial check

        return () => window.removeEventListener('scroll', revealOnScroll);
    }, []);

    const featuredBikes = bikes.filter(bike => bike.featured).slice(0, 4);

    const features = [
        {
            icon: Zap,
            title: "Ultimate Performance",
            description: "Race-derived engineering for unmatched power and precision on every ride."
        },
        {
            icon: Shield,
            title: "Premium Quality",
            description: "Only the finest materials and craftsmanship for lasting excellence."
        },
        {
            icon: Award,
            title: "Award Winning",
            description: "Recognized globally for innovation, design, and customer satisfaction."
        },
        {
            icon: Clock,
            title: "Lifetime Support",
            description: "Dedicated service network and 24/7 roadside assistance worldwide."
        }
    ];

    return (
        <main className="home">
            {/* ===== HERO SECTION ===== */}
            <section className="hero">
                {/* Background Elements */}
                <div className="hero__bg">
                    <div className="hero__bg-gradient"></div>
                    <div className="hero__bg-pattern"></div>
                    <div className="hero__particles">
                        <span className="particle"></span>
                        <span className="particle"></span>
                        <span className="particle"></span>
                        <span className="particle"></span>
                        <span className="particle"></span>
                        <span className="particle"></span>
                        <span className="particle"></span>
                        <span className="particle"></span>
                    </div>
                </div>

                {/* Hero Content */}
                <div className="hero__container container">
                    <div className="hero__content">
                        <span className="hero__badge animate-fade-in">Premium Motorcycles</span>
                        <h1 className="hero__title animate-fade-in-up">
                            <span className="hero__title-line">Power.</span>
                            <span className="hero__title-line">Precision.</span>
                            <span className="hero__title-line hero__title-accent">Perfection.</span>
                        </h1>
                        <p className="hero__description animate-fade-in-up delay-200">
                            Experience the thrill of riding the world's most exclusive sports motorcycles.
                            Engineered for those who demand nothing but the extraordinary.
                        </p>
                        <div className="hero__actions animate-fade-in-up delay-300">
                            <Link to="/shop" className="btn btn-primary btn-lg">
                                Explore Bikes
                                <ArrowRight size={18} />
                            </Link>
                            <Link to="/contact" className="btn btn-secondary btn-lg">
                                <Play size={18} />
                                Book a Ride
                            </Link>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="hero__visual">
                        <div className="hero__image-wrapper animate-subtle-float">
                            <img
                                src="/assets/images/hero-bike.png"
                                alt="Premium Sports Motorcycle"
                                className="hero__image"
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&h=600&fit=crop';
                                }}
                            />
                            <div className="hero__image-glow"></div>
                        </div>
                        {/* Stats Overlay */}
                        <div className="hero__stats">
                            {stats.map((stat, index) => (
                                <div key={index} className="hero__stat">
                                    <span className="hero__stat-value">{stat.value}</span>
                                    <span className="hero__stat-label">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="hero__scroll">
                    <span>Scroll to explore</span>
                    <div className="hero__scroll-line"></div>
                </div>
            </section>

            {/* ===== FEATURED BIKES SECTION ===== */}
            <section className="section featured">
                <div className="container">
                    <div className="section-header reveal">
                        <span className="section-tag">Featured Collection</span>
                        <h2 className="section-title">Premium Machines</h2>
                        <p className="section-description">
                            Discover our handpicked selection of the most powerful and exclusive motorcycles
                        </p>
                    </div>

                    <div className="featured__grid">
                        {featuredBikes.map((bike, index) => (
                            <BikeCard key={bike.id} bike={bike} index={index} />
                        ))}
                    </div>

                    <div className="featured__cta reveal">
                        <Link to="/shop" className="btn btn-outline-gold btn-lg">
                            View All Motorcycles
                            <ChevronRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== FEATURES SECTION ===== */}
            <section className="section features">
                <div className="container">
                    <div className="features__grid">
                        <div className="features__content reveal-left">
                            <span className="section-tag">Why Choose Us</span>
                            <h2 className="section-title">Built for <span className="text-gold">Excellence</span></h2>
                            <p className="features__description">
                                At SHIV BikeRide, we don't just sell motorcycles – we deliver an experience.
                                Every machine in our collection represents the pinnacle of engineering,
                                design, and pure riding pleasure.
                            </p>
                            <Link to="/about" className="btn btn-primary">
                                Learn More
                                <ArrowRight size={18} />
                            </Link>
                        </div>

                        <div className="features__list">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="feature-card reveal"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="feature-card__icon">
                                        <feature.icon size={24} />
                                    </div>
                                    <div className="feature-card__content">
                                        <h3 className="feature-card__title">{feature.title}</h3>
                                        <p className="feature-card__text">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== EXPERIENCE BANNER ===== */}
            <section className="experience-banner">
                <div className="experience-banner__bg">
                    <img
                        src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1920&h=800&fit=crop"
                        alt="Night Ride Experience"
                        className="experience-banner__image"
                    />
                    <div className="experience-banner__overlay"></div>
                </div>
                <div className="container">
                    <div className="experience-banner__content reveal">
                        <span className="section-tag">Premium Experience</span>
                        <h2 className="experience-banner__title">Feel the Thrill of the Night</h2>
                        <p className="experience-banner__text">
                            Join our exclusive night ride experiences. Professional guides,
                            premium motorcycles, and unforgettable memories await.
                        </p>
                        <Link to="/experience" className="btn btn-primary btn-lg">
                            Explore Experiences
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== TESTIMONIALS SECTION ===== */}
            <section className="section testimonials">
                <div className="container">
                    <div className="section-header reveal">
                        <span className="section-tag">Testimonials</span>
                        <h2 className="section-title">What Riders Say</h2>
                    </div>

                    <div className="testimonials__grid">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={testimonial.id}
                                className="testimonial-card reveal"
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                <div className="testimonial-card__stars">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <span key={i} className="testimonial-card__star">★</span>
                                    ))}
                                </div>
                                <p className="testimonial-card__content">"{testimonial.content}"</p>
                                <div className="testimonial-card__author">
                                    <div className="testimonial-card__avatar">
                                        <img
                                            src={`https://i.pravatar.cc/100?img=${testimonial.id + 10}`}
                                            alt={testimonial.name}
                                        />
                                    </div>
                                    <div className="testimonial-card__info">
                                        <span className="testimonial-card__name">{testimonial.name}</span>
                                        <span className="testimonial-card__role">{testimonial.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FINAL CTA SECTION ===== */}
            <section className="cta-section">
                <div className="cta-section__bg">
                    <div className="cta-section__gradient"></div>
                </div>
                <div className="container">
                    <div className="cta-section__content reveal">
                        <h2 className="cta-section__title">Ready to <span className="text-gold">Ride</span>?</h2>
                        <p className="cta-section__text">
                            Book a test ride today and experience the power of premium motorcycles firsthand.
                        </p>
                        <div className="cta-section__actions">
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                Book Test Ride
                                <ArrowRight size={18} />
                            </Link>
                            <Link to="/shop" className="btn btn-secondary btn-lg">
                                Browse Collection
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
