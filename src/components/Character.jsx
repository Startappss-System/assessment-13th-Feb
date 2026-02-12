import React from 'react'
import './Character.css'

const Character = ({ fullName, nickname, hogwartsHouse, interpretedBy, children, image, birthdate, index }) => {
  return (
    <div className="character-card">
      <h2>{fullName}</h2>
      <p><strong>Nickname:</strong> {nickname}</p>
      <p><strong>House:</strong> {hogwartsHouse}</p>
      <p><strong>Portrayed by:</strong> {interpretedBy}</p>
      <img src={image} alt={fullName} />
      <p><strong>Birthdate:</strong> {birthdate}</p>
    </div>
  );
}

export default Character

