import React from 'react';
import './House.css';
const House = ({ house, emoji, animal, founder, colors }) => {
  return (
 



     <div className="house-card">
     
      <h2 className="house-title">{emoji} {house}</h2>
      <p><strong>Founder:</strong> {founder}</p>
      <p><strong>Animal:</strong> {animal}</p>
      <div><strong>Colors:</strong> {colors && colors.length > 0 ? (
        <span>
          {colors.map((color, idx) => (
            <span key={idx} className="house-color" style={{ color, marginRight: 8 }}>{color}</span>
          ))}
        </span>
      ) : 'N/A'}</div>
      
    </div>
  );
};

export default House;