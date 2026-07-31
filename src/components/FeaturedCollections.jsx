import React from 'react';

const FeaturedCollections = () => {
  return (
    <section className="collections-section" id="collections-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Featured Collections</h2>
          <p className="section-subtitle">Handpicked collections curated just for you</p>
        </div>
        <div className="collections-grid">
          <div className="collection-banner banner-large">
            <div className="banner-bg" style={{ background: 'linear-gradient(135deg, #2D2019 0%, #4A3328 50%, #6B4C3B 100%)' }}></div>
            <div className="banner-content">
              <span className="banner-tag">SIGNATURE</span>
              <h3 className="banner-title">
                <span className="script">Shaya</span>
                <span className="by">by LuxeGlow</span>
              </h3>
              <p className="banner-desc">Silver jewellery reimagined for the modern woman</p>
              <a href="#collection" className="banner-cta">Discover →</a>
            </div>
          </div>
          <div className="collection-banner banner-medium">
            <div className="banner-bg" style={{ background: 'linear-gradient(135deg, #B76E79 0%, #D4A574 100%)' }}></div>
            <div className="banner-content">
              <span className="banner-tag">EXCLUSIVE</span>
              <h3 className="banner-title">
                <span className="serif-sm">Girl, get your</span>
                <span className="script">Sparkle</span>
              </h3>
              <a href="#collection" className="banner-cta">Shop Now →</a>
            </div>
          </div>
          <div className="collection-banner banner-medium">
            <div className="banner-bg" style={{ background: 'linear-gradient(135deg, #722F37 0%, #8B4558 50%, #B76E79 100%)' }}></div>
            <div className="banner-content">
              <span className="banner-tag">LIMITED EDITION</span>
              <h3 className="banner-title">
                <span className="serif-sm">Bridal</span>
                <span className="script">Dreams</span>
              </h3>
              <a href="#collection" className="banner-cta">Explore →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
