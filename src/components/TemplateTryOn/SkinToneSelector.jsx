import React from 'react';
import fairImg from '../../assets/faces/fair.png';
import lightWheatishImg from '../../assets/faces/light_wheatish.png';
import wheatishImg from '../../assets/faces/wheatish.png';
import darkImg from '../../assets/faces/dark.png';

const skinTones = [
  { id: 'fair', name: 'Fair', image: fairImg },
  { id: 'light_wheatish', name: 'Light Wheatish', image: lightWheatishImg },
  { id: 'wheatish', name: 'Wheatish', image: wheatishImg },
  { id: 'dark', name: 'Dark', image: darkImg },
];

const SkinToneSelector = ({ selectedTone, onSelectTone }) => {
  return (
    <div className="skin-tone-selector">
      <h3 className="section-title">1. Skin Tone</h3>
      <div className="tone-grid">
        {skinTones.map((tone) => (
          <div 
            key={tone.id} 
            className={`tone-card ${selectedTone === tone.id ? 'active' : ''}`}
            onClick={() => onSelectTone(tone.id)}
          >
            <img src={tone.image} alt={tone.name} className="tone-thumbnail" />
            <span className="tone-name">{tone.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkinToneSelector;
