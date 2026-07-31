import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Navigation from './components/Navigation';
import HeroSlider from './components/HeroSlider';
import LatestDesigns from './components/LatestDesigns';
import CategorySection from './components/CategorySection';
import FeaturedCollections from './components/FeaturedCollections';
import CollectionPage from './components/CollectionPage';
import TrendingSection from './components/TrendingSection';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import BackToTop from './components/BackToTop';
import LiveTryOn from './components/LiveTryOn';
import TemplateTryOn from './components/TemplateTryOn/TemplateTryOn';

function App() {
  return (
    <ShopProvider>
      <Router>
        <div className="app-container">
          <AnnouncementBar />
          <Header />
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={
                <>
                  <div style={{ textAlign: 'center', padding: '15px', background: '#f9f9f9', borderBottom: '1px solid #eee' }}>
                    <Link to="/live-try-on" style={{ 
                      padding: '12px 28px', 
                      background: 'linear-gradient(135deg, #d4af37 0%, #aa8c2c 100%)', 
                      color: '#fff', 
                      textDecoration: 'none', 
                      borderRadius: '30px', 
                      fontWeight: '600', 
                      fontSize: '1.1rem', 
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)',
                      transition: 'transform 0.2s ease, boxShadow 0.2s ease',
                      marginRight: '15px'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.3)';
                    }}
                    >
                      <span>✨</span> Try Jewellery Live
                    </Link>
                    <Link to="/template-try-on" style={{ 
                      padding: '12px 28px', 
                      background: '#fff', 
                      color: '#d4af37', 
                      border: '2px solid #d4af37',
                      textDecoration: 'none', 
                      borderRadius: '30px', 
                      fontWeight: '600', 
                      fontSize: '1.1rem', 
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.background = '#fcf8eb';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.background = '#fff';
                    }}
                    >
                      <span>🖼️</span> Template Try-On
                    </Link>
                  </div>
                  <HeroSlider />
                  <LatestDesigns />
                  <CategorySection />
                  <FeaturedCollections />
                  <CollectionPage />
                  <TrendingSection />
                  <TrustSection />
                </>
              } />
              <Route path="/live-try-on" element={<LiveTryOn />} />
              <Route path="/template-try-on" element={<TemplateTryOn />} />
            </Routes>
          </main>
          <Footer />
          <QuickViewModal />
          <CartDrawer />
          <Toast />
          <BackToTop />
        </div>
      </Router>
    </ShopProvider>
  );
}

export default App;
