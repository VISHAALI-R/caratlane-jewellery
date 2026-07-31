import React, { useState, useCallback, useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import { useNavigate } from 'react-router-dom';
import { setupFaceLandmarker } from '../utils/faceLandmarkerHelper';
import diamondEarringSrc from '../assets/earrings/diamond earrings.png';
import goldEarringSrc from '../assets/earrings/gold_earring_image-removebg-preview.png';
import goldEarring1Src from '../assets/earrings/gold earring 1.png';
import necklaceSrc from '../assets/necklaces/diamond necklace.png';
import goldNecklaceSrc from '../assets/necklaces/gold necklace.png';

const LiveTryOn = () => {
  const [hasPermission, setHasPermission] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFaceDetected, setIsFaceDetected] = useState(false);
  const [isModelLoading, setIsModelLoading] = useState(true);

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const requestRef = useRef(null);
  const faceLandmarkerRef = useRef(null);
  const lastVideoTimeRef = useRef(-1);
  const [selectedJewellery, setSelectedJewellery] = useState('diamond');
  const selectedJewelleryRef = useRef('diamond');

  const handleSelectJewellery = (type) => {
    setSelectedJewellery(type);
    selectedJewelleryRef.current = type;
  };
  
  // 5. Smooth the movement using interpolation
  const smoothingRef = useRef({
    leftEar: { x: 0, y: 0 },
    rightEar: { x: 0, y: 0 },
    neck: { x: 0, y: 0 },
    angle: 0,
    faceWidth: 0,
    earHeight: 0,
    initialized: false
  });
  
  const imagesRef = useRef({
    diamond: null,
    gold: null,
    gold1: null,
    necklace: null,
    goldNecklace: null
  });

  const navigate = useNavigate();

  // Preload jewellery images
  useEffect(() => {
    const loadImages = () => {
      const diamondImg = new Image();
      diamondImg.src = diamondEarringSrc;
      
      const goldImg = new Image();
      goldImg.src = goldEarringSrc;
      
      const gold1Img = new Image();
      gold1Img.src = goldEarring1Src;
      
      const necklaceImg = new Image();
      necklaceImg.src = necklaceSrc;
      
      const goldNecklaceImg = new Image();
      goldNecklaceImg.src = goldNecklaceSrc;
      
      imagesRef.current = {
        diamond: diamondImg,
        gold: goldImg,
        gold1: gold1Img,
        necklace: necklaceImg,
        goldNecklace: goldNecklaceImg
      };
    };
    loadImages();
  }, []);

  // Initialize MediaPipe Face Landmarker model
  useEffect(() => {
    let active = true;
    const initModel = async () => {
      try {
        setIsModelLoading(true);
        const landmarker = await setupFaceLandmarker();
        if (active) {
          faceLandmarkerRef.current = landmarker;
          setIsModelLoading(false);
        }
      } catch (err) {
        console.error("Error loading MediaPipe model:", err);
        if (active) setIsModelLoading(false);
      }
    };
    initModel();
    return () => { active = false; };
  }, []);

  // Main rendering loop for detection and drawing
  const renderLoop = useCallback(() => {
    if (
      webcamRef.current &&
      webcamRef.current.video &&
      webcamRef.current.video.readyState === 4 &&
      canvasRef.current &&
      faceLandmarkerRef.current
    ) {
      const video = webcamRef.current.video;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      // Ensure canvas matches video dimensions
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      const startTimeMs = performance.now();
      let results = null;
      
      // Only run detection if there's a new frame
      if (lastVideoTimeRef.current !== video.currentTime) {
        lastVideoTimeRef.current = video.currentTime;
        results = faceLandmarkerRef.current.detectForVideo(video, startTimeMs);
      }

      // Clear previous drawing
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (results) {
        if (results.faceLandmarks && results.faceLandmarks.length > 0) {
          setIsFaceDetected(true);
          const landmarks = results.faceLandmarks[0];
          
          const images = imagesRef.current;

          // 1. Review landmark selection
          // Using 234 and 454 (tragus) to calculate the face width for proportional scaling
          const leftTragus = landmarks[234];
          const rightTragus = landmarks[454];
          const currentFaceWidth = Math.abs((rightTragus.x - leftTragus.x) * canvas.width);
          
          if (images.diamond && images.gold) {
            // Calculate current head tilt angle
            const leftEye = landmarks[33];
            const rightEye = landmarks[263];
            let currentAngle = 0;
            if (leftEye && rightEye) {
              // rightEye is on the left side of the image, leftEye is on the right side
              // Vector from rightEye to leftEye points in the +x direction
              currentAngle = Math.atan2(leftEye.y - rightEye.y, leftEye.x - rightEye.x);
            }

            // 1. Use outermost jaw/cheek edge landmarks as earlobe proxies (137 and 366)
            const currentLeftEar = landmarks[137];
            const currentRightEar = landmarks[366];
            
            // Calculate ear height proxy (temple 162/389 to lower jaw 137/366)
            const leftEarTop = landmarks[162];
            const rightEarTop = landmarks[389];
            let currentEarHeight = currentFaceWidth * 0.25; 
            if (leftEarTop && rightEarTop && currentLeftEar && currentRightEar) {
              const leftH = Math.abs(currentLeftEar.y - leftEarTop.y) * canvas.height;
              const rightH = Math.abs(currentRightEar.y - rightEarTop.y) * canvas.height;
              currentEarHeight = (leftH + rightH) / 2;
            }
            
            // Calculate neck anchor based on chin (152) and forehead (10)
            const chin = landmarks[152];
            const forehead = landmarks[10];
            
            // Use the midpoint between left and right jaw for perfect symmetrical centering
            const centerX = (currentLeftEar.x + currentRightEar.x) / 2;
            
            let currentNeck = { x: centerX, y: chin.y };
            if (chin && forehead) {
              const dy = chin.y - forehead.y;
              // Push the neck anchor point even further up (slightly above the chin landmark)
              currentNeck.y = chin.y - dy * 0.02;
            }

            // 5. Smooth the movement using interpolation
            const smoothing = smoothingRef.current;
            if (!smoothing.initialized) {
              smoothing.leftEar = { x: currentLeftEar.x, y: currentLeftEar.y };
              smoothing.rightEar = { x: currentRightEar.x, y: currentRightEar.y };
              smoothing.neck = { x: currentNeck.x, y: currentNeck.y };
              smoothing.angle = currentAngle;
              smoothing.faceWidth = currentFaceWidth;
              smoothing.earHeight = currentEarHeight;
              smoothing.initialized = true;
            } else {
              const alpha = 0.85; // Smoothing factor (higher = faster response, less lag)
              smoothing.leftEar.x = smoothing.leftEar.x * (1 - alpha) + currentLeftEar.x * alpha;
              smoothing.leftEar.y = smoothing.leftEar.y * (1 - alpha) + currentLeftEar.y * alpha;
              smoothing.rightEar.x = smoothing.rightEar.x * (1 - alpha) + currentRightEar.x * alpha;
              smoothing.rightEar.y = smoothing.rightEar.y * (1 - alpha) + currentRightEar.y * alpha;
              smoothing.neck.x = smoothing.neck.x * (1 - alpha) + currentNeck.x * alpha;
              smoothing.neck.y = smoothing.neck.y * (1 - alpha) + currentNeck.y * alpha;
              smoothing.angle = smoothing.angle * (1 - alpha) + currentAngle * alpha;
              smoothing.faceWidth = smoothing.faceWidth * (1 - alpha) + currentFaceWidth * alpha;
              smoothing.earHeight = smoothing.earHeight * (1 - alpha) + currentEarHeight * alpha;
            }

            const faceWidth = smoothing.faceWidth;
            const earHeight = smoothing.earHeight;
            const angle = smoothing.angle;
            const leftEar = smoothing.leftEar;
            const rightEar = smoothing.rightEar;
            const neck = smoothing.neck;

            const drawEarring = (earLandmark, isLeftEar) => {
              if (!earLandmark) return;
              let x = earLandmark.x * canvas.width;
              let y = earLandmark.y * canvas.height;
              
              // Push earrings slightly backward
              const outwardOffset = faceWidth * 0.07; // Increased slightly from 0.05
              // Reversed direction based on user feedback
              const dx = isLeftEar ? -outwardOffset : outwardOffset;
              x += dx;
              
              const currentSelection = selectedJewelleryRef.current;

              ctx.save();
              ctx.translate(x, y);
              
              let activeImage;
              if (currentSelection === 'diamond') activeImage = images.diamond;
              else if (currentSelection === 'gold') activeImage = images.gold;
              else activeImage = images.gold1;

              // Hang earrings straight down (0 degrees relative to screen), no swaying/shaking
              ctx.rotate(0);

              if (activeImage && activeImage.complete && activeImage.naturalWidth > 0) {
                // Both images contain two earrings side-by-side, so we split them in half
                const halfWidth = activeImage.naturalWidth / 2;
                const fullHeight = activeImage.naturalHeight;
                const aspectRatio = fullHeight / halfWidth;
                
                // Scale according to ear height while maintaining the PNG aspect ratio.
                // Since earrings usually drop longer than the ear, apply a multiplier.
                const drawHeight = earHeight * 1.1; // Reduced from 1.3 based on user feedback
                const drawWidth = drawHeight / aspectRatio;
                const sx = isLeftEar ? 0 : halfWidth;
                
                // Anchor the TOP CENTER of the image directly to the (0,0) point (which is the earlobe)
                // This forces the earring to hang naturally downwards without floating.
                ctx.drawImage(
                  activeImage,
                  sx, 0, halfWidth, fullHeight,
                  -drawWidth / 2, 0, drawWidth, drawHeight
                );
              }
              ctx.restore();
            };

            const drawNecklace = () => {
              const currentSelection = selectedJewelleryRef.current;
              let activeImage;
              
              if (currentSelection === 'necklace') {
                activeImage = images.necklace;
              } else if (currentSelection === 'goldNecklace') {
                activeImage = images.goldNecklace;
              }
              
              if (!activeImage || !activeImage.complete || activeImage.naturalWidth === 0) return;
              
              ctx.save();
              
              // Occlusion clipping: Hide necklace behind the chin
              ctx.beginPath();
              // Outer full canvas boundary
              ctx.rect(0, 0, canvas.width, canvas.height);
              
              // Jawline boundary (cutout hole) - drawn counter-clockwise
              const jawLandmarks = [132, 172, 136, 150, 149, 176, 148, 152, 377, 400, 378, 379, 365, 397, 361];
              ctx.moveTo(landmarks[361].x * canvas.width, landmarks[361].y * canvas.height);
              for (let i = jawLandmarks.length - 2; i >= 0; i--) {
                const pt = landmarks[jawLandmarks[i]];
                ctx.lineTo(pt.x * canvas.width, pt.y * canvas.height);
              }
              // Close the hole over the head
              ctx.lineTo(landmarks[132].x * canvas.width, -canvas.height);
              ctx.lineTo(landmarks[361].x * canvas.width, -canvas.height);
              ctx.closePath();
              
              // Apply the evenodd clipping rule to create a cutout
              ctx.clip("evenodd");
              
              let x = neck.x * canvas.width;
              let y = neck.y * canvas.height;
              
              ctx.translate(x, y);
              ctx.rotate(0); // Keep necklace straight (0 degrees) rather than tilting with the head

              const aspectRatio = activeImage.naturalHeight / activeImage.naturalWidth;
              
              // Scale necklace proportionally based on face width
              // Adjusted to 0.95x face width to slightly increase the size
              const drawWidth = faceWidth * 0.95; 
              const drawHeight = drawWidth * aspectRatio;
              
              // Draw the necklace normally (un-inverted)
              // We draw from a slightly negative Y offset so the top of the chain overlaps the neck
              ctx.drawImage(
                activeImage,
                -drawWidth / 2, -drawHeight * 0.1, drawWidth, drawHeight
              );
              
              ctx.restore();
            };

            if (selectedJewelleryRef.current === 'necklace' || selectedJewelleryRef.current === 'goldNecklace') {
              drawNecklace();
            } else {
              drawEarring(leftEar, true);
              drawEarring(rightEar, false);
            }
          }
        } else {
          setIsFaceDetected(false);
          // 8. If no face is detected, hide the jewellery and reset smoothing
          smoothingRef.current.initialized = false;
        }
      }
    }
    
    // Continuously loop
    requestRef.current = requestAnimationFrame(renderLoop);
  }, []);

  // Start/stop loop based on readiness
  useEffect(() => {
    if (!isLoading && hasPermission && !isModelLoading) {
      requestRef.current = requestAnimationFrame(renderLoop);
    }
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isLoading, hasPermission, isModelLoading, renderLoop]);

  const handleUserMedia = useCallback(() => {
    setHasPermission(true);
    setIsLoading(false);
  }, []);

  const handleUserMediaError = useCallback((err) => {
    console.error("Webcam error:", err);
    setHasPermission(false);
    setIsLoading(false);
  }, []);

  return (
    <div style={{ padding: '60px 20px', minHeight: '60vh', background: '#fcfaf8' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <button 
            onClick={() => navigate(-1)} 
            style={{ 
              padding: '10px 20px', 
              background: '#fff', 
              border: '1px solid #e0e0e0', 
              borderRadius: '30px', 
              cursor: 'pointer', 
              color: '#333',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '500',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.borderColor = '#d4af37'}
            onMouseOut={(e) => e.currentTarget.style.borderColor = '#e0e0e0'}
          >
            <span>&larr;</span> Back to Shop
          </button>

          <button 
            onClick={() => navigate('/template-try-on')} 
            style={{ 
              padding: '10px 20px', 
              background: '#fff', 
              border: '1px solid #d4af37', 
              borderRadius: '30px', 
              cursor: 'pointer', 
              color: '#d4af37',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#fcf8eb';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = '#fff';
            }}
          >
            <span>🖼️</span> Use Model Template Instead
          </button>
        </div>
        
        <h2 style={{ fontSize: '2.5rem', color: '#333', marginBottom: '10px', fontFamily: 'serif' }}>AI Live Try-On</h2>
        <p style={{ color: '#666', marginBottom: '30px', fontSize: '1.1rem' }}>Experience our exclusive jewelry collections in real-time.</p>

        {/* Dynamic Status Badge */}
        {!isLoading && hasPermission && !isModelLoading && (
          <div style={{ marginBottom: '20px' }}>
            {isFaceDetected ? (
              <span style={{ 
                background: 'rgba(46, 204, 113, 0.15)', 
                color: '#27ae60', 
                padding: '8px 16px', 
                borderRadius: '20px', 
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ width: '8px', height: '8px', background: '#2ecc71', borderRadius: '50%', display: 'inline-block' }}></span>
                Face Detected
              </span>
            ) : (
              <span style={{ 
                background: 'rgba(231, 76, 60, 0.1)', 
                color: '#e74c3c', 
                padding: '8px 16px', 
                borderRadius: '20px', 
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ width: '8px', height: '8px', background: '#e74c3c', borderRadius: '50%', display: 'inline-block' }}></span>
                No Face Detected
              </span>
            )}
          </div>
        )}

        {/* Camera Container with Sidebar */}
        <div style={{ 
          background: '#fff', 
          borderRadius: '24px', 
          padding: '16px', 
          boxShadow: '0 15px 40px rgba(0,0,0,0.08)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          gap: '20px'
        }}>
          
          {/* Active Camera Feed */}
          <div style={{ flex: 1, borderRadius: '16px', overflow: 'hidden', backgroundColor: '#000', position: 'relative' }}>
            {/* Loading State Overlay */}
            {(isLoading || isModelLoading) && hasPermission !== false && (
              <div style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#f9f9f9' }}>
                <div style={{ width: '48px', height: '48px', border: '4px solid #f3f3f3', borderTop: '4px solid #d4af37', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <p style={{ marginTop: '24px', color: '#555', fontWeight: '500' }}>
                  {isModelLoading ? 'Loading AI Model...' : 'Initializing secure camera feed...'}
                </p>
                <style>{`
                  @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                `}</style>
              </div>
            )}

            {/* Permission Denied State */}
            {hasPermission === false && (
              <div style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#e74c3c', background: '#fdf3f2' }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '20px' }}>
                  <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
                  <polyline points="17 2 12 7 7 2"></polyline>
                </svg>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Camera Access Blocked</h3>
                <p style={{ color: '#666', maxWidth: '400px', margin: '0 auto', lineHeight: '1.5', marginBottom: '24px' }}>
                  Please allow camera permissions in your browser settings to use the virtual try-on feature, or use a model template instead.
                </p>
                <button 
                  onClick={() => navigate('/template-try-on')} 
                  style={{ 
                    padding: '12px 24px', 
                    background: '#d4af37', 
                    border: 'none', 
                    borderRadius: '30px', 
                    cursor: 'pointer', 
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)',
                    transition: 'all 0.2s ease'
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
                  <span>🖼️</span> Try on Model Template Instead
                </button>
              </div>
            )}

            <Webcam
              audio={false}
              ref={webcamRef}
              onUserMedia={handleUserMedia}
              onUserMediaError={handleUserMediaError}
              mirrored={true} // Mirror for a natural "mirror" feel
              style={{
                width: '100%',
                height: '100%',
                display: hasPermission === false ? 'none' : 'block',
                minHeight: '500px',
                objectFit: 'cover'
              }}
              videoConstraints={{
                width: 1280,
                height: 720,
                facingMode: "user"
              }}
            />

            {/* Canvas Overlay for Jewellery */}
            <canvas
              ref={canvasRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                pointerEvents: 'none',
                transform: 'scaleX(-1)', // Match webcam's mirrored state
                display: (isLoading || isModelLoading || hasPermission === false) ? 'none' : 'block',
                zIndex: 5
              }}
            />
          </div>

          {/* Sidebar for Jewellery Selection */}
          <div style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: '#333' }}>Select Jewellery</h3>
            
            <div 
              onClick={() => handleSelectJewellery('diamond')}
              style={{
                padding: '12px',
                border: selectedJewellery === 'diamond' ? '2px solid #d4af37' : '2px solid transparent',
                borderRadius: '12px',
                cursor: 'pointer',
                background: selectedJewellery === 'diamond' ? '#fff9e6' : '#f9f9f9',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.2s ease',
                boxShadow: selectedJewellery === 'diamond' ? '0 4px 12px rgba(212,175,55,0.15)' : 'none'
              }}
            >
               <img src={diamondEarringSrc} alt="Diamond" style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '8px', background: '#fff', padding: '4px' }} />
               <span style={{ fontWeight: '600', color: '#444' }}>Diamond</span>
            </div>

            <div 
              onClick={() => handleSelectJewellery('gold')}
              style={{
                padding: '12px',
                border: selectedJewellery === 'gold' ? '2px solid #d4af37' : '2px solid transparent',
                borderRadius: '12px',
                cursor: 'pointer',
                background: selectedJewellery === 'gold' ? '#fff9e6' : '#f9f9f9',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.2s ease',
                boxShadow: selectedJewellery === 'gold' ? '0 4px 12px rgba(212,175,55,0.15)' : 'none'
              }}
            >
               <img src={goldEarringSrc} alt="Gold" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', background: '#fff' }} />
               <span style={{ fontWeight: '600', color: '#444' }}>Gold</span>
            </div>

            <div 
              onClick={() => handleSelectJewellery('gold1')}
              style={{
                padding: '12px',
                border: selectedJewellery === 'gold1' ? '2px solid #d4af37' : '2px solid transparent',
                borderRadius: '12px',
                cursor: 'pointer',
                background: selectedJewellery === 'gold1' ? '#fff9e6' : '#f9f9f9',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.2s ease',
                boxShadow: selectedJewellery === 'gold1' ? '0 4px 12px rgba(212,175,55,0.15)' : 'none'
              }}
            >
               <img src={goldEarring1Src} alt="Gold 1" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', background: '#fff' }} />
               <span style={{ fontWeight: '600', color: '#444' }}>Gold 1</span>
            </div>

            <div 
              onClick={() => handleSelectJewellery('necklace')}
              style={{
                padding: '12px',
                border: selectedJewellery === 'necklace' ? '2px solid #d4af37' : '2px solid transparent',
                borderRadius: '12px',
                cursor: 'pointer',
                background: selectedJewellery === 'necklace' ? '#fff9e6' : '#f9f9f9',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.2s ease',
                boxShadow: selectedJewellery === 'necklace' ? '0 4px 12px rgba(212,175,55,0.15)' : 'none'
              }}
            >
               <img src={necklaceSrc} alt="Necklace" style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '8px', background: '#fff' }} />
               <span style={{ fontWeight: '600', color: '#444' }}>Diamond Necklace</span>
            </div>

            <div 
              onClick={() => handleSelectJewellery('goldNecklace')}
              style={{
                padding: '12px',
                border: selectedJewellery === 'goldNecklace' ? '2px solid #d4af37' : '2px solid transparent',
                borderRadius: '12px',
                cursor: 'pointer',
                background: selectedJewellery === 'goldNecklace' ? '#fff9e6' : '#f9f9f9',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.2s ease',
                boxShadow: selectedJewellery === 'goldNecklace' ? '0 4px 12px rgba(212,175,55,0.15)' : 'none'
              }}
            >
               <img src={goldNecklaceSrc} alt="Gold Necklace" style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '8px', background: '#fff' }} />
               <span style={{ fontWeight: '600', color: '#444' }}>Gold Necklace</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTryOn;
