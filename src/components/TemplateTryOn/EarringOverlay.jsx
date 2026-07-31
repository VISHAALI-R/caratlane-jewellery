import React from 'react';
import landmarks from '../../data/templateLandmarks.json';

const EarringOverlay = ({ earring, selectedTone }) => {
  if (!earring || !selectedTone || !landmarks[selectedTone]) return null;
  const currentLandmarks = landmarks[selectedTone];

  return (
    <>
      {/* Left Earring */}
      <img 
        key={`left-${earring.id}`}
        src={earring.image} 
        alt="Left Earring" 
        className="overlay-item earring-anim" 
        style={{
          position: 'absolute',
          left: `${currentLandmarks.leftEar.x}px`,
          top: `${currentLandmarks.leftEar.y}px`,
          transform: 'translate(-25%, 0)', // Center the left half on the ear
          width: '80px', // Width for the full pair image
          height: 'auto',
          clipPath: 'inset(0 50% 0 0)', // Show only left half
          transformOrigin: 'top center',
          pointerEvents: 'none',
          zIndex: 10
        }}
      />
      {/* Right Earring */}
      <img 
        key={`right-${earring.id}`}
        src={earring.image} 
        alt="Right Earring" 
        className="overlay-item earring-anim" 
        style={{
          position: 'absolute',
          left: `${currentLandmarks.rightEar.x}px`,
          top: `${currentLandmarks.rightEar.y}px`,
          transform: 'translate(-75%, 0)', // Center the right half on the ear
          width: '80px', // Width for the full pair image
          height: 'auto',
          clipPath: 'inset(0 0 0 50%)', // Show only right half
          transformOrigin: 'top center',
          pointerEvents: 'none',
          zIndex: 10
        }}
      />
    </>
  );
};

export default EarringOverlay;
