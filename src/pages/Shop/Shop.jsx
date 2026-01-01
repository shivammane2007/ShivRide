import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import BikeCard from '../../components/BikeCard';
import { bikes, categories, priceRanges } from '../../data/bikes';
import './Shop.css';

const Shop = () => {
    const [filteredBikes, setFilteredBikes] = useState(bikes);
    const [activeCategory, setActiveCategory] = useState('all');
    const [activePriceRange, setActivePriceRange] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('default');
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        let result = [...bikes];

        // Filter by category
        if (activeCategory !== 'all') {
            result = result.filter(
                bike => bike.category.toLowerCase() === activeCategory.toLowerCase()
            );
        }

        // Filter by price range
        if (activePriceRange !== 'all') {
            const range = priceRanges.find(r => r.id === activePriceRange);
            if (range) {
                result = result.filter(
                    bike => bike.price >= range.min && bike.price <= range.max
                );
            }
        }

        // Filter by search query
        if (searchQuery) {
            result = result.filter(
                bike =>
                    bike.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    bike.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Sort
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }

        setFilteredBikes(result);
    }, [activeCategory, activePriceRange, searchQuery, sortBy]);

    // Scroll reveal
    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal');
        const revealOnScroll = () => {
            reveals.forEach((element) => {
                const windowHeight = window.innerHeight;
                const revealTop = element.getBoundingClientRect().top;
                if (revealTop < windowHeight - 100) {
                    element.classList.add('active');
                }
            });
        };
        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();
        return () => window.removeEventListener('scroll', revealOnScroll);
    }, [filteredBikes]);

    return (
        <main className="shop">
            {/* Page Header */}
            <section className="shop__header">
                <div className="container">
                    <span className="section-tag">Our Collection</span>
                    <h1 className="shop__title">Premium Motorcycles</h1>
                    <p className="shop__subtitle">
                        Discover our exclusive range of high-performance machines
                    </p>
                </div>
            </section>

            {/* Filter Bar */}
            <section className="shop__filters">
                <div className="container">
                    <div className="filter-bar">
                        {/* Search */}
                        <div className="filter-bar__search">
                            <Search size={18} className="filter-bar__search-icon" />
                            <input
                                type="text"
                                placeholder="Search motorcycles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="filter-bar__input"
                            />
                            {searchQuery && (
                                <button
                                    className="filter-bar__clear"
                                    onClick={() => setSearchQuery('')}
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>

                        {/* Category Tabs */}
                        <div className="filter-bar__categories hide-mobile">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    className={`filter-bar__tab ${activeCategory === category.id ? 'filter-bar__tab--active' : ''
                                        }`}
                                    onClick={() => setActiveCategory(category.id)}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>

                        {/* Mobile Filter Toggle */}
                        <button
                            className="filter-bar__toggle hide-desktop"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <SlidersHorizontal size={18} />
                            Filters
                        </button>

                        {/* Sort & Count */}
                        <div className="filter-bar__actions">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="filter-bar__select"
                            >
                                <option value="default">Sort by: Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="name">Name: A to Z</option>
                            </select>
                            <span className="filter-bar__count">
                                {filteredBikes.length} motorcycles
                            </span>
                        </div>
                    </div>

                    {/* Mobile Filters Panel */}
                    <div className={`filter-panel ${showFilters ? 'filter-panel--open' : ''}`}>
                        <div className="filter-panel__section">
                            <h4 className="filter-panel__title">Category</h4>
                            <div className="filter-panel__options">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        className={`filter-panel__option ${activeCategory === category.id ? 'filter-panel__option--active' : ''
                                            }`}
                                        onClick={() => setActiveCategory(category.id)}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="filter-panel__section">
                            <h4 className="filter-panel__title">Price Range</h4>
                            <div className="filter-panel__options">
                                {priceRanges.map((range) => (
                                    <button
                                        key={range.id}
                                        className={`filter-panel__option ${activePriceRange === range.id ? 'filter-panel__option--active' : ''
                                            }`}
                                        onClick={() => setActivePriceRange(range.id)}
                                    >
                                        {range.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bikes Grid */}
            <section className="shop__grid">
                <div className="container">
                    {filteredBikes.length > 0 ? (
                        <div className="bikes-grid">
                            {filteredBikes.map((bike, index) => (
                                <BikeCard key={bike.id} bike={bike} index={index} />
                            ))}
                        </div>
                    ) : (
                        <div className="shop__empty">
                            <h3>No motorcycles found</h3>
                            <p>Try adjusting your filters or search query</p>
                            <button
                                className="btn btn-outline-gold"
                                onClick={() => {
                                    setActiveCategory('all');
                                    setActivePriceRange('all');
                                    setSearchQuery('');
                                }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Shop;
