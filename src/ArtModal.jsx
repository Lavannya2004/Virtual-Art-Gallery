import React from 'react';

const ArtModal = ({ artwork, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={artwork.image} alt={artwork.title} />
        <h2>{artwork.title}</h2>
        <p>By: {artwork.artist}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default ArtModal;
