import { useParams, Link } from 'react-router-dom';
import {
    ArrowLeft,
    Heart,
    Share2,
    Gauge,
    Zap,
    Flame,
    Weight,
    Fuel,
    Ruler,
    Check,
    ChevronRight
} from 'lucide-react';
import { bikes, formatPrice } from '../../data/bikes';
import './BikeDetails.css';

const BikeDetails = () => {
    const { id } = useParams();
    const bike = bikes.find(b => b.id === parseInt(id));

    if (!bike) {
        return (
            <main className="bike-details">
                <div className="container">
                    <div className="bike-details__not-found">
                        <h2>Motorcycle Not Found</h2>
                        <p>The motorcycle you're looking for doesn't exist.</p>
                        <Link to="/shop" className="btn btn-primary">
                            <ArrowLeft size={18} />
                            Back to Shop
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const { name, tagline, category, origin, price, image, specs, features, colors, emi } = bike;

    const specsList = [
        { icon: Zap, label: 'Engine', value: specs.engine },
        { icon: Flame, label: 'Power', value: specs.power },
        { icon: Gauge, label: 'Torque', value: specs.torque },
        { icon: Gauge, label: 'Top Speed', value: specs.topSpeed },
        { icon: Weight, label: 'Weight', value: specs.weight },
        { icon: Fuel, label: 'Mileage', value: specs.mileage },
        { icon: Fuel, label: 'Fuel Capacity', value: specs.fuelCapacity },
        { icon: Ruler, label: 'Seat Height', value: specs.seatHeight },
    ];

    return (
        <main className="bike-details">
            {/* Hero Section */}
            <section className="bike-details__hero">
                <div className="bike-details__hero-bg">
                    <div className="bike-details__hero-glow"></div>
                </div>
                <div className="container">
                    {/* Breadcrumb */}
                    <nav className="bike-details__breadcrumb">
                        <Link to="/">Home</Link>
                        <ChevronRight size={14} />
                        <Link to="/shop">Shop</Link>
                        <ChevronRight size={14} />
                        <span>{name}</span>
                    </nav>

                    <div className="bike-details__hero-grid">
                        {/* Image */}
                        <div className="bike-details__image-section">
                            <div className="bike-details__image-wrapper">
                                <img
                                    src={image}
                                    alt={name}
                                    className="bike-details__image"
                                    onError={(e) => {
                                        e.target.src = 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&h=600&fit=crop';
                                    }}
                                />
                                <div className="bike-details__image-glow"></div>
                            </div>

                            {/* 360 View Placeholder */}
                            <div className="bike-details__360">
                                <button className="btn btn-secondary">
                                    <Gauge size={18} />
                                    View 360°
                                </button>
                            </div>
                        </div>

                        {/* Info */}
                        <div className="bike-details__info">
                            <div className="bike-details__meta">
                                <span className="bike-details__category">{category}</span>
                                <span className="bike-details__origin">{origin}</span>
                            </div>

                            <h1 className="bike-details__name">{name}</h1>
                            <p className="bike-details__tagline">{tagline}</p>

                            {/* Price */}
                            <div className="bike-details__price-section">
                                <div className="bike-details__price">
                                    <span className="bike-details__price-label">Price</span>
                                    <span className="bike-details__price-value">{formatPrice(price)}</span>
                                </div>
                                {emi && (
                                    <div className="bike-details__emi">
                                        <span className="bike-details__emi-label">EMI Starting</span>
                                        <span className="bike-details__emi-value">{formatPrice(emi)}/month</span>
                                    </div>
                                )}
                            </div>

                            {/* Colors */}
                            <div className="bike-details__colors">
                                <span className="bike-details__colors-label">Available Colors</span>
                                <div className="bike-details__colors-list">
                                    {colors.map((color, index) => (
                                        <button key={index} className="bike-details__color" title={color}>
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="bike-details__actions">
                                <Link to="/contact" className="btn btn-primary btn-lg">
                                    Book Now
                                </Link>
                                <button className="btn btn-secondary btn-lg">
                                    Test Ride
                                </button>
                                <button className="bike-details__action-btn" aria-label="Add to favorites">
                                    <Heart size={20} />
                                </button>
                                <button className="bike-details__action-btn" aria-label="Share">
                                    <Share2 size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specs Section */}
            <section className="bike-details__specs section">
                <div className="container">
                    <h2 className="bike-details__section-title">Specifications</h2>
                    <div className="bike-details__specs-grid">
                        {specsList.map((spec, index) => (
                            <div key={index} className="spec-card">
                                <div className="spec-card__icon">
                                    <spec.icon size={24} />
                                </div>
                                <div className="spec-card__content">
                                    <span className="spec-card__label">{spec.label}</span>
                                    <span className="spec-card__value">{spec.value}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bike-details__features section bg-secondary">
                <div className="container">
                    <h2 className="bike-details__section-title">Key Features</h2>
                    <div className="bike-details__features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-item">
                                <div className="feature-item__icon">
                                    <Check size={18} />
                                </div>
                                <span className="feature-item__text">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bike-details__cta section">
                <div className="container">
                    <div className="bike-details__cta-content">
                        <h2>Ready to Experience the {name}?</h2>
                        <p>Book a test ride today and feel the power firsthand.</p>
                        <div className="bike-details__cta-actions">
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                Book Test Ride
                            </Link>
                            <Link to="/shop" className="btn btn-secondary btn-lg">
                                <ArrowLeft size={18} />
                                Back to Collection
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default BikeDetails;
