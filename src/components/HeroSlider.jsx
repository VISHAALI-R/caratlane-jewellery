import React, { useState, useEffect } from 'react';
import { heroSlides } from '../data/products';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section className="hero-section" id="heroSection">
      <div className="hero-slider" id="heroSlider">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
            data-slide={idx}
          >
            {slide.bgGradient ? (
              <div className="hero-bg hero-bg-gradient"></div>
            ) : (
              <div
                className="hero-bg"
                style={{ backgroundImage: `url(${slide.bg})` }}
              ></div>
            )}
            <div className={`hero-overlay ${slide.overlayLight ? 'overlay-light' : ''}`}></div>
            <div className={`hero-content ${slide.badgeDark ? 'content-dark' : ''}`}>
              <div className={`hero-badge ${slide.badgeDark ? 'badge-dark' : ''}`}>{slide.badge}</div>
              <h1 className="hero-title">
                <span className="hero-title-script">{slide.titleScript}</span>
                <span className="hero-title-sub">{slide.titleSub}</span>
              </h1>
              <p className="hero-desc">{slide.desc}</p>
              <a href="#collection" className={`hero-cta ${slide.badgeDark ? 'cta-dark' : ''}`}>
                {slide.cta}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button className="slider-arrow slider-prev" onClick={handlePrev}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <button className="slider-arrow slider-next" onClick={handleNext}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>

      <div className="slider-dots">
        {heroSlides.map((_, idx) => (
          <span
            key={idx}
            className={`dot ${idx === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(idx)}
          ></span>
        ))}
      </div>
      <div className="slider-counter">
        <span>{currentSlide + 1}</span>/3
      </div>
    </section>
  );
};

export default HeroSlider;
