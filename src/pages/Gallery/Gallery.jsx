import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [activeFilter, setActiveFilter] = useState('all');

    const galleryItems = [
        { id: 1, type: 'photo', category: 'bikes', src: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&h=600&fit=crop', alt: 'Sports Motorcycle' },
        { id: 2, type: 'photo', category: 'action', src: 'https://images.unsplash.com/photo-1558981359-219d50e32d0c?w=800&h=600&fit=crop', alt: 'Motorcycle Racing' },
        { id: 3, type: 'photo', category: 'bikes', src: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&h=600&fit=crop', alt: 'Classic Motorcycle' },
        { id: 4, type: 'photo', category: 'action', src: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&h=600&fit=crop', alt: 'Night Ride' },
        { id: 5, type: 'photo', category: 'bikes', src: 'https://images.unsplash.com/photo-1558981033-0f0309284409?w=800&h=600&fit=crop', alt: 'Superbike' },
        { id: 6, type: 'video', category: 'action', src: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop', alt: 'Track Day' },
        { id: 7, type: 'photo', category: 'lifestyle', src: 'https://images.unsplash.com/photo-1558980394-0a06c4631733?w=800&h=600&fit=crop', alt: 'Rider Portrait' },
        { id: 8, type: 'photo', category: 'bikes', src: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=800&h=600&fit=crop', alt: 'Adventure Bike' },
        { id: 9, type: 'photo', category: 'action', src: 'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=800&h=600&fit=crop', alt: 'Mountain Ride' },
        { id: 10, type: 'photo', category: 'lifestyle', src: 'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=800&h=600&fit=crop', alt: 'Biker Lifestyle' },
        { id: 11, type: 'video', category: 'bikes', src: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800&h=600&fit=crop', alt: 'Bike Showcase' },
        { id: 12, type: 'photo', category: 'action', src: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&h=600&fit=crop', alt: 'Racing Action' },
    ];

    const filters = [
        { id: 'all', label: 'All' },
        { id: 'bikes', label: 'Bikes' },
        { id: 'action', label: 'Action Shots' },
        { id: 'lifestyle', label: 'Lifestyle' },
    ];

    const filteredItems = activeFilter === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeFilter);

    const openLightbox = (item) => {
        setSelectedImage(item);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setSelectedImage(null);
        document.body.style.overflow = '';
    };

    const navigateLightbox = (direction) => {
        const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
        let newIndex;
        if (direction === 'next') {
            newIndex = currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1;
        } else {
            newIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
        }
        setSelectedImage(filteredItems[newIndex]);
    };

    return (
        <main className="gallery-page">
            {/* Header */}
            <section className="gallery-page__header">
                <div className="container">
                    <span className="section-tag">Visual Stories</span>
                    <h1 className="gallery-page__title">Gallery</h1>
                    <p className="gallery-page__subtitle">
                        Explore the world of premium motorcycles through our cinematic gallery
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="gallery-page__filters">
                <div className="container">
                    <div className="gallery-filters">
                        {filters.map((filter) => (
                            <button
                                key={filter.id}
                                className={`gallery-filter ${activeFilter === filter.id ? 'gallery-filter--active' : ''}`}
                                onClick={() => setActiveFilter(filter.id)}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="gallery-page__grid section">
                <div className="container">
                    <div className="gallery-grid">
                        {filteredItems.map((item, index) => (
                            <div
                                key={item.id}
                                className={`gallery-item ${index % 5 === 0 ? 'gallery-item--large' : ''}`}
                                onClick={() => openLightbox(item)}
                            >
                                <img src={item.src} alt={item.alt} className="gallery-item__image" />
                                <div className="gallery-item__overlay">
                                    {item.type === 'video' && (
                                        <div className="gallery-item__play">
                                            <Play size={32} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {selectedImage && (
                <div className="lightbox" onClick={closeLightbox}>
                    <button className="lightbox__close" onClick={closeLightbox}>
                        <X size={24} />
                    </button>
                    <button
                        className="lightbox__nav lightbox__nav--prev"
                        onClick={(e) => { e.stopPropagation(); navigateLightbox('prev'); }}
                    >
                        <ChevronLeft size={32} />
                    </button>
                    <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
                        <img src={selectedImage.src} alt={selectedImage.alt} className="lightbox__image" />
                        <p className="lightbox__caption">{selectedImage.alt}</p>
                    </div>
                    <button
                        className="lightbox__nav lightbox__nav--next"
                        onClick={(e) => { e.stopPropagation(); navigateLightbox('next'); }}
                    >
                        <ChevronRight size={32} />
                    </button>
                </div>
            )}
        </main>
    );
};

export default Gallery;
