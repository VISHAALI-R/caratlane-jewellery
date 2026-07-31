import React, { useState, useRef } from 'react';
import SkinToneSelector from './SkinToneSelector';
import JewelleryGallery from './JewelleryGallery';
import FaceTemplate from './FaceTemplate';
import Toolbar from './Toolbar';
import landmarks from '../../data/templateLandmarks.json';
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

const TemplateTryOn = () => {
  const [selectedTone, setSelectedTone] = useState('fair');
  const [selectedEarrings, setSelectedEarrings] = useState(null);
  const [selectedNecklace, setSelectedNecklace] = useState(null);
  const faceContainerRef = useRef(null);

  const handleSaveLook = () => {
    // In a real app, this might save to a database or local storage
    alert('Look saved successfully! \nSkin Tone: ' + selectedTone + 
          '\nEarrings: ' + (selectedEarrings?.name || 'None') + 
          '\nNecklace: ' + (selectedNecklace?.name || 'None'));
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const drawImage = (src, x, y, width, height, transformFn = null) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          ctx.save();
          if (transformFn) transformFn(ctx, img, x, y, width, height);
          else ctx.drawImage(img, x, y, width, height);
          ctx.restore();
          resolve();
        };
        img.src = src;
      });
    };

    const processDownload = async () => {
      const currentLandmarks = landmarks[selectedTone];

      // 1. Draw base face
      await drawImage(skinToneMap[selectedTone], 0, 0, 512, 512);

      // 2. Draw Necklace if selected
      if (selectedNecklace) {
        await new Promise(resolve => {
           const img = new Image();
           img.onload = () => {
             const aspect = img.height / img.width;
             const faceWidth = Math.abs(currentLandmarks.rightEar.x - currentLandmarks.leftEar.x);
             const drawWidth = faceWidth * 0.95;
             const drawHeight = drawWidth * aspect;
             const centerX = (currentLandmarks.leftEar.x + currentLandmarks.rightEar.x) / 2;
             const anchorY = currentLandmarks.jawCenter.y;
             const x = centerX - drawWidth / 2;
             const y = anchorY - drawHeight * 0.1;
             ctx.drawImage(img, x, y, drawWidth, drawHeight);
             resolve();
           };
           img.src = selectedNecklace.image;
        });
      }

      // 3. Draw Earrings if selected
      if (selectedEarrings) {
        const eWidth = 80;
        await new Promise(resolve => {
           const img = new Image();
           img.onload = () => {
             const aspect = img.height / img.width;
             const h = eWidth * aspect;
             const halfImgWidth = img.width / 2;
             
             // Left ear (Left half of image)
             ctx.save();
             const lx = currentLandmarks.leftEar.x;
             const ly = currentLandmarks.leftEar.y;
             ctx.translate(lx, ly);
             ctx.drawImage(img, 0, 0, halfImgWidth, img.height, -eWidth/4, 0, eWidth/2, h);
             ctx.restore();

             // Right ear (Right half of image)
             ctx.save();
             const rx = currentLandmarks.rightEar.x;
             const ry = currentLandmarks.rightEar.y;
             ctx.translate(rx, ry);
             ctx.drawImage(img, halfImgWidth, 0, halfImgWidth, img.height, -eWidth/4, 0, eWidth/2, h);
             ctx.restore();

             resolve();
           };
           img.src = selectedEarrings.image;
        });
      }

      // Export
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'my-jewellery-look.png';
      link.href = dataUrl;
      link.click();
    };

    processDownload();
  };

  return (
    <div className="template-try-on-page">
      <div className="try-on-header">
        <h1>Template Try-On</h1>
        <p>Preview our exquisite jewellery on various skin tones.</p>
      </div>
      
      <div className="try-on-layout">
        {/* Left Column */}
        <div className="try-on-left">
          <SkinToneSelector 
            selectedTone={selectedTone} 
            onSelectTone={setSelectedTone} 
          />
        </div>

        {/* Center Column */}
        <div className="try-on-center">
          <FaceTemplate 
            selectedTone={selectedTone}
            selectedEarrings={selectedEarrings}
            selectedNecklace={selectedNecklace}
            canvasRef={faceContainerRef}
          />
          <Toolbar 
            onSaveLook={handleSaveLook}
            onDownload={handleDownload}
          />
        </div>

        {/* Right Column */}
        <div className="try-on-right">
          <JewelleryGallery 
            selectedEarrings={selectedEarrings}
            onSelectEarrings={setSelectedEarrings}
            selectedNecklace={selectedNecklace}
            onSelectNecklace={setSelectedNecklace}
          />
        </div>
      </div>
    </div>
  );
};

export default TemplateTryOn;
