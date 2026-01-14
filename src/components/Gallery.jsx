import React from "react";

const Gallery = ({ artworks, onSelect }) => {
  return (
    <div className="gallery">
      {artworks.map((art) => (
        <div key={art.id} className="card" onClick={() => onSelect(art)}>
          <img src={art.image} alt={art.title} className="art-img" />
          <div className="info">
            <h3>{art.title}</h3>
            <p>{art.artist}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallery;
