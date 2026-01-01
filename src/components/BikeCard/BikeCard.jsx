import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Gauge, Zap, Flame } from 'lucide-react';
import { formatPrice } from '../../data/bikes';
import './BikeCard.css';

const BikeCard = ({ bike, index = 0 }) => {
    const { id, name, tagline, category, origin, price, image, specs, emi } = bike;

    return (
        <article
            className="bike-card reveal"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Card Header */}
            <div className="bike-card__header">
                <span className="bike-card__category">{category}</span>
                <button className="bike-card__favorite" aria-label="Add to favorites">
                    <Heart size={18} />
                </button>
            </div>

            {/* Image */}
            <Link to={`/bike/${id}`} className="bike-card__image-wrapper">
                <div className="bike-card__image-bg"></div>
                <img
                    src={image}
                    alt={name}
                    className="bike-card__image"
                    loading="lazy"
                    onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop';
                    }}
                />
                <div className="bike-card__glow"></div>
            </Link>

            {/* Content */}
            <div className="bike-card__content">
                <div className="bike-card__origin">{origin}</div>
                <Link to={`/bike/${id}`}>
                    <h3 className="bike-card__name">{name}</h3>
                </Link>
                <p className="bike-card__tagline">{tagline}</p>

                {/* Quick Specs */}
                <div className="bike-card__specs">
                    <div className="bike-card__spec">
                        <Flame size={14} className="bike-card__spec-icon" />
                        <span>{specs.power}</span>
                    </div>
                    <div className="bike-card__spec">
                        <Gauge size={14} className="bike-card__spec-icon" />
                        <span>{specs.topSpeed}</span>
                    </div>
                    <div className="bike-card__spec">
                        <Zap size={14} className="bike-card__spec-icon" />
                        <span>{specs.engine}</span>
                    </div>
                </div>

                {/* Footer */}
                <div className="bike-card__footer">
                    <div className="bike-card__price">
                        <span className="bike-card__price-value">{formatPrice(price)}</span>
                        {emi && <span className="bike-card__emi">EMI from {formatPrice(emi)}/mo</span>}
                    </div>
                    <Link to={`/bike/${id}`} className="bike-card__cart" aria-label="View details">
                        <ShoppingCart size={18} />
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default BikeCard;
