import React, { useState } from "react";
import "./App.css";
import Gallery from "./components/Gallery";
import ArtModal from "./components/ArtModal";

const artworks = [
  { id: 1, title: "Starry Night", artist: "Van Gogh", image: "/images/art1.jpg" },
  { id: 2, title: "The Scream", artist: "Munch", image: "/images/art2.jpg" },
  { id: 3, title: "Mona Lisa", artist: "Da Vinci", image: "/images/art3.jpg" }
];

function App() {
  return (
    <div className="app">
      <h1 className="header">Virtual Art Gallery</h1>
      <Gallery artworks={artworks} onSelect={setSelectedArt} />
      {selectedArt && <ArtModal artwork={selectedArt} onClose={() => setSelectedArt(null)} />}
    </div>
  );
}

export default App;
