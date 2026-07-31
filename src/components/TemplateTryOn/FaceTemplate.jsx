import React from 'react';
import EarringOverlay from './EarringOverlay';
import NecklaceOverlay from './NecklaceOverlay';
import fairImg from '../../assets/faces/fair.png';
import lightWheatishImg from '../../assets/faces/light_wheatish.png';
import wheatishImg from '../../assets/faces/wheatish.png';
import darkImg from '../../assets/faces/dark.png';

const skinToneMap = {
  'fair': fairImg,
  'light_wheatish': lightWheatishImg,
  'wheatish': wheatishImg,
  'dark': darkImg
};

const FaceTemplate = ({ selectedTone, selectedEarrings, selectedNecklace, canvasRef }) => {
  const faceImage = skinToneMap[selectedTone] || fairImg;

  return (
    <div className="face-template-container" ref={canvasRef}>
      <div className="face-wrapper" style={{ position: 'relative', width: '512px', height: '512px', margin: '0 auto' }}>
        <img 
          src={faceImage} 
          alt="Face Template" 
          className="base-face-image" 
          style={{ width: '100%', height: '100%', display: 'block', borderRadius: '12px' }}
        />
        <EarringOverlay earring={selectedEarrings} selectedTone={selectedTone} />
        <NecklaceOverlay necklace={selectedNecklace} selectedTone={selectedTone} />
      </div>
    </div>
  );
};

export default FaceTemplate;
