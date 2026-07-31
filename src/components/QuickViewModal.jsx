import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';

const QuickViewModal = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, wishlist, toggleWishlist, showToast } = useShop();
  const [pincode, setPincode] = useState('');
  const [pincodeMsg, setPincodeMsg] = useState('');

  if (!quickViewProduct) return null;

  const isWishlisted = wishlist.includes(quickViewProduct.id);
  const discountPercent = quickViewProduct.originalPrice
    ? Math.round(((quickViewProduct.originalPrice - quickViewProduct.price) / quickViewProduct.originalPrice) * 100)
    : null;

  const handleCheckPincode = () => {
    if (pincode.length === 6 && /^\d+$/.test(pincode)) {
      setPincodeMsg('✨ Express Delivery available by tomorrow!');
    } else {
      setPincodeMsg('Please enter a valid 6-digit PIN code.');
    }
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && setQuickViewProduct(null)}>
      <div className="modal-content">
        <button className="modal-close" onClick={() => setQuickViewProduct(null)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <div className="modal-grid">
          <div className="modal-images">
            {quickViewProduct.img ? (
              <div className="modal-main-img" style={{ backgroundImage: `url(${quickViewProduct.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            ) : (
              <div className="modal-main-img" style={{ background: quickViewProduct.gradient || 'linear-gradient(135deg, #FFF8F0 0%, #F7E7CE 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#D4A574" strokeWidth="1">
                  <path d="M12 2L15 8.5L22 9.5L17 14.5L18 21.5L12 18.5L6 21.5L7 14.5L2 9.5L9 8.5L12 2Z"/>
                </svg>
              </div>
            )}
          </div>
          <div className="modal-details">
            {quickViewProduct.badge && (
              <span className="modal-tag">{quickViewProduct.badge.toUpperCase()}</span>
            )}
            <h2 className="modal-product-name">{quickViewProduct.name}</h2>
            <div className="modal-pricing">
              <span className="modal-price">₹{quickViewProduct.price.toLocaleString('en-IN')}</span>
              {quickViewProduct.originalPrice && (
                <span className="modal-original-price">₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}</span>
              )}
              {discountPercent && (
                <span className="modal-discount">{discountPercent}% OFF</span>
              )}
            </div>
            <p className="modal-desc">Exquisitely crafted in 18KT gold with certified diamonds. Designed for timeless elegance and daily elegance.</p>
            <div className="modal-meta">
              <div className="meta-row">
                <span className="meta-label">Metal:</span>
                <span className="meta-value">18KT Rose Gold / Yellow Gold</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Diamond:</span>
                <span className="meta-value">0.15 Ct, IJ-SI Certified</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Purity:</span>
                <span className="meta-value">BIS Hallmarked</span>
              </div>
            </div>
            <div className="modal-delivery">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              <span>Check Delivery:</span>
              <input 
                type="text" 
                placeholder="Enter Pincode" 
                className="pincode-input"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                maxLength={6}
              />
              <button 
                onClick={handleCheckPincode}
                style={{ padding: '6px 12px', background: 'var(--rose-gold)', color: '#fff', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}
              >
                Check
              </button>
            </div>
            {pincodeMsg && (
              <p style={{ fontSize: '12px', color: pincodeMsg.includes('Express') ? '#2e7d32' : '#d32f2f', marginTop: '4px' }}>
                {pincodeMsg}
              </p>
            )}
            <div className="modal-actions" style={{ marginTop: '20px' }}>
              <button 
                className="add-to-cart-btn"
                onClick={() => {
                  addToCart(quickViewProduct);
                  setQuickViewProduct(null);
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                Add to Bag
              </button>
              <button 
                className={`add-to-wishlist-btn ${isWishlisted ? 'active' : ''}`}
                onClick={() => toggleWishlist(quickViewProduct.id)}
                style={isWishlisted ? { background: '#B76E79', color: '#fff', borderColor: '#B76E79' } : {}}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
