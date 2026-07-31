import React, { useState, useEffect } from 'react';
import landmarks from '../../data/templateLandmarks.json';

const NecklaceOverlay = ({ necklace, selectedTone }) => {
  const [imgAspect, setImgAspect] = useState(1);

  useEffect(() => {
    if (!necklace) return;
    const img = new Image();
    img.onload = () => {
      setImgAspect(img.naturalHeight / img.naturalWidth);
    };
    img.src = necklace.image;
  }, [necklace]);

  if (!necklace || !selectedTone || !landmarks[selectedTone]) return null;
  const currentLandmarks = landmarks[selectedTone];

  // Per-necklace scale and vertical offset adjustments
  const necklaceScale = {
    'diamond_necklace': 0.95,
    'gold_necklace': 1.35,
  };
  const necklaceOffsetY = {
    'diamond_necklace': 0,
    'gold_necklace': 15,
  };

  // Match live try-on: scale necklace relative to face width (ear-to-ear distance)
  const faceWidth = Math.abs(currentLandmarks.rightEar.x - currentLandmarks.leftEar.x);
  const scaleFactor = necklaceScale[necklace.id] || 0.95;
  const drawWidth = faceWidth * scaleFactor;
  const drawHeight = drawWidth * imgAspect;

  // Anchor at jawCenter (like chin landmark in live try-on)
  // Use the horizontal center between the two ears for perfect symmetry
  const centerX = (currentLandmarks.leftEar.x + currentLandmarks.rightEar.x) / 2 + 40;
  const anchorY = currentLandmarks.jawCenter.y;

  return (
    <img 
      key={necklace.id}
      src={necklace.image} 
      alt="Necklace" 
      className="overlay-item necklace-anim" 
      style={{
        position: 'absolute',
        left: `${centerX - drawWidth / 2}px`,
        top: `${anchorY - drawHeight * 0.1 + 20 + (necklaceOffsetY[necklace.id] || 0)}px`,
        width: `${drawWidth}px`,
        height: `${drawHeight}px`,
        pointerEvents: 'none',
        zIndex: 9
      }}
    />
  );
};

export default NecklaceOverlay;
