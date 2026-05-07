import React, { useState } from 'react';

const Slider = ({ imageOld, imageNew, altText }) => {
  const [showNew, setShowNew] = useState(true);

  const containerStyle = {
    position: 'relative',
    width: '100%',
    height: '450px',
    minHeight: '450px',
    overflow: 'hidden',
    cursor: 'pointer',
    borderRadius: '2px',
    display: 'block'
  };

  const imageStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    minHeight: '100%',
    objectFit: 'cover',
    transition: 'opacity 0.8s ease-in-out',
    borderRadius: '2px', 
    margin: 0,
    padding: 0,
    display: 'block'
  };

  return (
    <div 
      style={containerStyle} 
      onClick={() => setShowNew(!showNew)}
      title="Κάντε κλικ για εναλλαγή παλιάς/νέας φωτογραφίας"
    >
      <img 
        src={imageOld} 
        alt={`${altText} - Παλιά`} 
        style={{ ...imageStyle, opacity: showNew ? 0 : 1 }} 
      />

      <img 
        src={imageNew} 
        alt={`${altText} - Σήμερα`} 
        style={{ ...imageStyle, opacity: showNew ? 1 : 0 }} 
      />
      
      <div style={{
        position: 'absolute',
        bottom: '10px',
        right: '10px',
        backgroundColor: 'rgba(0,0,0,0.6)',
        color: 'white',
        padding: '5px 12px',
        borderRadius: '15px',
        fontSize: '12px',
        fontFamily: 'sans-serif',
        pointerEvents: 'none'
      }}>
        {showNew ? 'Σήμερα' : 'Παλιά'}
      </div>
    </div>
  );
};

export default Slider;