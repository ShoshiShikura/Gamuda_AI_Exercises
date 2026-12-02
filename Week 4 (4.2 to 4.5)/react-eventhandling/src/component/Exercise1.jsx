import { useState, useEffect, useCallback } from 'react';

// Sample array of high-quality gallery images
const GALLERY_IMAGES = [
    {
        id: 1,
        title: 'Neon Cyberpunk Metropolis',
        category: 'Architecture',
        author: 'Aleksandar Pasaric',
        url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
        thumb: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=300&q=80',
        description: 'Vibrant neon reflections illuminating a bustling nocturnal city street.'
    },
    {
        id: 2,
        title: 'Emerald Alpine Lake',
        category: 'Nature',
        author: 'Luca Bravo',
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
        thumb: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80',
        description: 'Crystal-clear alpine waters mirroring towering pine-covered mountain peaks.'
    },
    {
        id: 3,
        title: 'Golden Hour Desert Dunes',
        category: 'Landscape',
        author: 'Jeremy Bishop',
        url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
        thumb: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=300&q=80',
        description: 'Rippling sand dunes sculpted by wind under a warm sunset horizon.'
    },
    {
        id: 4,
        title: 'Cosmic Nebula & Starlight',
        category: 'Astronomy',
        author: 'NASA Hubble',
        url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
        thumb: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=300&q=80',
        description: 'Deep celestial colors swirl across interstellar dust and distant stars.'
    },
    {
        id: 5,
        title: 'Misty Redwood Sanctuary',
        category: 'Forest',
        author: 'Casey Horner',
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
        thumb: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=300&q=80',
        description: 'Golden morning light filtering through ancient fog-shrouded redwoods.'
    },
    {
        id: 6,
        title: 'Cascading Nordic Falls',
        category: 'Water',
        author: 'Robert Bye',
        url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
        thumb: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=300&q=80',
        description: 'Powerful glacial waterfalls tumbling down rugged basalt volcanic cliffs.'
    }
];

function ImageGallery() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activeKey, setActiveKey] = useState(null);

    const images = GALLERY_IMAGES;
    const currentImage = images[currentIndex];

    // Navigate forward (with wrap-around)
    const handleNext = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    }, [images.length]);

    // Navigate backward (with wrap-around)
    const handlePrev = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }, [images.length]);

    // Toggle fullscreen mode
    const toggleFullscreen = useCallback(() => {
        setIsFullscreen((prev) => !prev);
    }, []);

    // Close fullscreen mode
    const closeFullscreen = useCallback(() => {
        setIsFullscreen(false);
    }, []);

    // Global keyboard event handling
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Flash key indicator in UI
            setActiveKey(e.key);
            const timer = setTimeout(() => setActiveKey(null), 250);

            switch (e.key) {
                case 'ArrowRight':
                case 'ArrowDown':
                    e.preventDefault();
                    handleNext();
                    break;

                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    handlePrev();
                    break;

                case ' ': // Space bar
                    e.preventDefault(); // Prevent page scroll
                    toggleFullscreen();
                    break;

                case 'Escape':
                    closeFullscreen();
                    break;

                default:
                    break;
            }

            return () => clearTimeout(timer);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleNext, handlePrev, toggleFullscreen, closeFullscreen]);

    return (
        <div style={styles.container} role="region" aria-label="Interactive Image Gallery">
            {/* Header section */}
            <div style={styles.header}>
                <div style={styles.badge}>Interactive Keyboard Gallery</div>
                <h1 style={styles.title}>Visual Showcase</h1>
                <p style={styles.subtitle}>
                    Use your keyboard or click below to explore high-resolution imagery.
                </p>
            </div>

            {/* Main Feature Display Card */}
            <div style={styles.featuredCard}>
                <div style={styles.imageWrapper}>
                    <img
                        src={currentImage.url}
                        alt={currentImage.title}
                        style={styles.mainImage}
                        onClick={toggleFullscreen}
                        title="Click or press Space for Fullscreen"
                    />

                    {/* Overlay Navigation Buttons */}
                    <button
                        onClick={handlePrev}
                        style={{ ...styles.navButton, left: '16px' }}
                        aria-label="Previous image"
                        title="Previous (Left Arrow)"
                    >
                        &#8592;
                    </button>
                    <button
                        onClick={handleNext}
                        style={{ ...styles.navButton, right: '16px' }}
                        aria-label="Next image"
                        title="Next (Right Arrow)"
                    >
                        &#8594;
                    </button>

                    {/* Fullscreen Button Overlay */}
                    <button
                        onClick={toggleFullscreen}
                        style={styles.fullscreenBadgeBtn}
                        title="Toggle Fullscreen (Space)"
                    >
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ marginRight: '6px' }}
                        >
                            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                        </svg>
                        Fullscreen <kbd style={styles.badgeKbd}>Space</kbd>
                    </button>
                </div>

                {/* Image Metadata Bar */}
                <div style={styles.metaBar}>
                    <div>
                        <div style={styles.categoryPill}>{currentImage.category}</div>
                        <h2 style={styles.imageTitle}>{currentImage.title}</h2>
                        <p style={styles.imageDesc}>{currentImage.description}</p>
                        <small style={styles.authorText}>Photo by {currentImage.author}</small>
                    </div>
                    <div style={styles.counterBadge}>
                        {currentIndex + 1} / {images.length}
                    </div>
                </div>
            </div>

            {/* Thumbnail Strip (Click to select image) */}
            <div style={styles.thumbnailSection}>
                <div style={styles.thumbnailLabelRow}>
                    <span style={styles.sectionHeading}>Thumbnails (Click to Select)</span>
                    <span style={styles.hintText}>Navigate with &larr; &rarr;</span>
                </div>
                <div style={styles.thumbnailGrid}>
                    {images.map((item, index) => {
                        const isSelected = index === currentIndex;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setCurrentIndex(index)}
                                style={{
                                    ...styles.thumbnailButton,
                                    ...(isSelected ? styles.thumbnailSelected : styles.thumbnailIdle)
                                }}
                                aria-label={`Select ${item.title}`}
                                aria-pressed={isSelected}
                            >
                                <img
                                    src={item.thumb}
                                    alt={item.title}
                                    style={styles.thumbnailImg}
                                />
                                <span style={styles.thumbnailIndex}>{index + 1}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Keyboard Controls Guide */}
            <div style={styles.controlsBar}>
                <div style={styles.controlHeading}>Keyboard Controls:</div>
                <div style={styles.keysList}>
                    <div style={{ ...styles.keyChip, ...(activeKey === 'ArrowLeft' || activeKey === 'ArrowUp' ? styles.keyChipActive : {}) }}>
                        <kbd style={styles.kbd}>&larr; / &uarr;</kbd> Previous
                    </div>
                    <div style={{ ...styles.keyChip, ...(activeKey === 'ArrowRight' || activeKey === 'ArrowDown' ? styles.keyChipActive : {}) }}>
                        <kbd style={styles.kbd}>&rarr; / &darr;</kbd> Next
                    </div>
                    <div style={{ ...styles.keyChip, ...(activeKey === ' ' ? styles.keyChipActive : {}) }}>
                        <kbd style={styles.kbd}>Space</kbd> Fullscreen
                    </div>
                    <div style={{ ...styles.keyChip, ...(activeKey === 'Escape' ? styles.keyChipActive : {}) }}>
                        <kbd style={styles.kbd}>Esc</kbd> Exit Fullscreen
                    </div>
                </div>
            </div>

            {/* Fullscreen Overlay Modal */}
            {isFullscreen && (
                <div
                    style={styles.fullscreenModal}
                    onClick={closeFullscreen}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Fullscreen image viewer"
                >
                    {/* Top floating actions */}
                    <div style={styles.modalHeader} onClick={(e) => e.stopPropagation()}>
                        <span style={styles.modalTitle}>
                            {currentImage.title} ({currentIndex + 1} of {images.length})
                        </span>
                        <button
                            style={styles.modalCloseBtn}
                            onClick={closeFullscreen}
                            title="Close Fullscreen (Esc)"
                            aria-label="Close fullscreen"
                        >
                            &times; Close <kbd style={styles.badgeKbd}>Esc</kbd>
                        </button>
                    </div>

                    {/* Fullscreen Image Container */}
                    <div style={styles.modalBody} onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={handlePrev}
                            style={{ ...styles.navButtonLarge, left: '24px' }}
                            title="Previous (&larr;)"
                        >
                            &#8592;
                        </button>

                        <img
                            src={currentImage.url}
                            alt={currentImage.title}
                            style={styles.fullscreenImage}
                            onClick={toggleFullscreen}
                            title="Click or press Esc / Space to exit"
                        />

                        <button
                            onClick={handleNext}
                            style={{ ...styles.navButtonLarge, right: '24px' }}
                            title="Next (&rarr;)"
                        >
                            &#8594;
                        </button>
                    </div>

                    {/* Bottom Caption */}
                    <div style={styles.modalFooter} onClick={(e) => e.stopPropagation()}>
                        <p style={styles.modalDesc}>{currentImage.description}</p>
                        <span style={styles.modalKeyHint}>Press Space to toggle, Esc to exit</span>
                    </div>
                </div>
            )}
        </div>
    );
}

// Inline Styles for a sleek, modern, zero-dependency aesthetic
const styles = {
    container: {
        maxWidth: '960px',
        margin: '0 auto',
        padding: '24px 16px 40px',
        color: '#e2e8f0',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        boxSizing: 'border-box'
    },
    header: {
        textAlign: 'center',
        marginBottom: '28px'
    },
    badge: {
        display: 'inline-block',
        padding: '4px 14px',
        borderRadius: '9999px',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        color: '#c084fc',
        backgroundColor: 'rgba(192, 132, 252, 0.12)',
        border: '1px solid rgba(192, 132, 252, 0.25)',
        marginBottom: '10px'
    },
    title: {
        fontSize: '32px',
        fontWeight: '700',
        letterSpacing: '-0.02em',
        margin: '0 0 8px 0',
        color: '#f8fafc'
    },
    subtitle: {
        fontSize: '15px',
        color: '#94a3b8',
        margin: '0'
    },
    featuredCard: {
        backgroundColor: '#1e2029',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid #334155',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5)'
    },
    imageWrapper: {
        position: 'relative',
        width: '100%',
        height: '460px',
        backgroundColor: '#0f172a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
    },
    mainImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        cursor: 'pointer',
        transition: 'transform 0.3s ease'
    },
    navButton: {
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '50%',
        width: '44px',
        height: '44px',
        fontSize: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        backdropFilter: 'blur(8px)',
        transition: 'all 0.2s ease',
        zIndex: 10
    },
    fullscreenBadgeBtn: {
        position: 'absolute',
        bottom: '16px',
        right: '16px',
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        color: '#f8fafc',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        padding: '6px 12px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '500',
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        backdropFilter: 'blur(8px)',
        transition: 'all 0.2s ease',
        zIndex: 10
    },
    badgeKbd: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        padding: '2px 6px',
        borderRadius: '4px',
        fontSize: '11px',
        fontFamily: 'monospace',
        marginLeft: '6px'
    },
    metaBar: {
        padding: '20px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        backgroundColor: '#1e293b'
    },
    categoryPill: {
        display: 'inline-block',
        fontSize: '11px',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: '#38bdf8',
        marginBottom: '6px'
    },
    imageTitle: {
        fontSize: '20px',
        fontWeight: '600',
        color: '#f1f5f9',
        margin: '0 0 6px 0'
    },
    imageDesc: {
        fontSize: '14px',
        color: '#94a3b8',
        margin: '0 0 8px 0',
        lineHeight: '1.4'
    },
    authorText: {
        fontSize: '12px',
        color: '#64748b'
    },
    counterBadge: {
        padding: '6px 14px',
        backgroundColor: '#0f172a',
        borderRadius: '9999px',
        fontSize: '13px',
        fontWeight: '600',
        color: '#a855f7',
        border: '1px solid rgba(168, 85, 247, 0.3)'
    },
    thumbnailSection: {
        marginTop: '28px'
    },
    thumbnailLabelRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px'
    },
    sectionHeading: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#cbd5e1'
    },
    hintText: {
        fontSize: '12px',
        color: '#64748b'
    },
    thumbnailGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '12px'
    },
    thumbnailButton: {
        position: 'relative',
        height: '85px',
        padding: 0,
        border: '2px solid transparent',
        borderRadius: '10px',
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: '#0f172a',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    thumbnailIdle: {
        borderColor: '#334155',
        opacity: 0.65
    },
    thumbnailSelected: {
        borderColor: '#a855f7',
        transform: 'scale(1.04)',
        boxShadow: '0 0 16px rgba(168, 85, 247, 0.5)',
        opacity: 1
    },
    thumbnailImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
    },
    thumbnailIndex: {
        position: 'absolute',
        top: '4px',
        left: '4px',
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        color: '#ffffff',
        fontSize: '10px',
        fontWeight: '700',
        width: '18px',
        height: '18px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(4px)'
    },
    controlsBar: {
        marginTop: '28px',
        padding: '16px 20px',
        backgroundColor: '#1e293b',
        borderRadius: '12px',
        border: '1px solid #334155',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '16px'
    },
    controlHeading: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#94a3b8'
    },
    keysList: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        alignItems: 'center'
    },
    keyChip: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '5px 12px',
        backgroundColor: '#0f172a',
        border: '1px solid #334155',
        borderRadius: '8px',
        fontSize: '12px',
        color: '#cbd5e1',
        transition: 'all 0.2s ease'
    },
    keyChipActive: {
        backgroundColor: '#6b21a8',
        borderColor: '#c084fc',
        color: '#ffffff',
        transform: 'scale(1.08)'
    },
    kbd: {
        backgroundColor: '#1e293b',
        border: '1px solid #475569',
        borderRadius: '4px',
        padding: '2px 6px',
        fontFamily: 'monospace',
        fontWeight: '700',
        fontSize: '11px',
        color: '#f8fafc'
    },
    fullscreenModal: {
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(8, 10, 15, 0.95)',
        backdropFilter: 'blur(16px)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px',
        boxSizing: 'border-box'
    },
    modalHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
    },
    modalTitle: {
        color: '#f8fafc',
        fontSize: '18px',
        fontWeight: '600'
    },
    modalCloseBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        padding: '8px 16px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        transition: 'background-color 0.2s ease'
    },
    modalBody: {
        flex: 1,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '16px 0'
    },
    fullscreenImage: {
        maxWidth: '90vw',
        maxHeight: '75vh',
        objectFit: 'contain',
        borderRadius: '10px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75)'
    },
    navButtonLarge: {
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '50%',
        width: '54px',
        height: '54px',
        fontSize: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        backdropFilter: 'blur(8px)',
        transition: 'all 0.2s ease',
        zIndex: 20
    },
    modalFooter: {
        textAlign: 'center',
        color: '#94a3b8'
    },
    modalDesc: {
        fontSize: '15px',
        color: '#e2e8f0',
        margin: '0 0 6px 0'
    },
    modalKeyHint: {
        fontSize: '12px',
        color: '#64748b'
    }
};

export default ImageGallery;