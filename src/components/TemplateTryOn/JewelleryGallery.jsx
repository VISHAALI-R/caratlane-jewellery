import React, { useState } from 'react';
import diamondEarrings from '../../assets/earrings/diamond earrings.png';
import goldEarring1 from '../../assets/earrings/gold earring 1.png';
import goldEarringRemoveBg from '../../assets/earrings/gold_earring_image-removebg-preview.png';

import diamondNecklace from '../../assets/necklaces/diamond necklace.png';
import goldNecklace from '../../assets/necklaces/gold necklace.png';

const earringsList = [
  { id: 'diamond_earrings', name: 'Diamond Elegance', image: diamondEarrings },
  { id: 'gold_earring_1', name: 'Classic Gold', image: goldEarring1 },
  { id: 'gold_earring_2', name: 'Gold Drop', image: goldEarringRemoveBg },
];

const necklacesList = [
  { id: 'diamond_necklace', name: 'Diamond Collar', image: diamondNecklace },
  { id: 'gold_necklace', name: 'Gold Pendant', image: goldNecklace },
];

const JewelleryGallery = ({ selectedEarrings, onSelectEarrings, selectedNecklace, onSelectNecklace }) => {
  const [activeTab, setActiveTab] = useState('earrings'); // 'earrings' or 'necklaces'

  return (
    <div className="jewellery-gallery">
      <h3 className="section-title">2. Jewellery</h3>
      <div className="gallery-tabs">
        <button 
          className={`tab-btn ${activeTab === 'earrings' ? 'active' : ''}`}
          onClick={() => setActiveTab('earrings')}
        >
          Earrings
        </button>
        <button 
          className={`tab-btn ${activeTab === 'necklaces' ? 'active' : ''}`}
          onClick={() => setActiveTab('necklaces')}
        >
          Necklaces
        </button>
      </div>

      <div className="jewellery-grid">
        {activeTab === 'earrings' && earringsList.map((item) => (
          <div 
            key={item.id} 
            className={`jewellery-card ${selectedEarrings?.id === item.id ? 'active' : ''}`}
            onClick={() => onSelectEarrings(selectedEarrings?.id === item.id ? null : item)}
          >
            <div className="jewellery-img-container">
              <img src={item.image} alt={item.name} />
            </div>
            <span className="jewellery-name">{item.name}</span>
          </div>
        ))}

        {activeTab === 'necklaces' && necklacesList.map((item) => (
          <div 
            key={item.id} 
            className={`jewellery-card ${selectedNecklace?.id === item.id ? 'active' : ''}`}
            onClick={() => onSelectNecklace(selectedNecklace?.id === item.id ? null : item)}
          >
            <div className="jewellery-img-container">
              <img src={item.image} alt={item.name} />
            </div>
            <span className="jewellery-name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JewelleryGallery;
