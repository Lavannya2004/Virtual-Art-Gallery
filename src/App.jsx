import React, { useState } from 'react';
import './App.css';
import Gallery from './components/Gallery';
import ArtModal from './components/ArtModal';

const artworks = [
  { id: 1, title: 'Starry Night', artist: 'Van Gogh', image: '/images/art1.jpg' },
  { id: 2, title: 'The Scream', artist: 'Munch', image: '/images/art2.jpg' },
  { id: 3, title: 'Mona Lisa', artist: 'Da Vinci', image: '/images/art3.jpg' },
  { id: 4, title: 'Yellow Red Blue', artist: 'Waaily Kandinsky', image: '/images/art4.jpg' },
  { id: 5, title: 'The Kiss', artist: 'Gustuv Klimt', image: '/images/art5.jpg' },
  { id: 6, title: 'Impression Sunrise', artist: 'Claude Monet', image: '/images/art6.jpg' },
  { id: 7, title: 'Flaming June', artist: 'Lord Frederick Leighton', image: '/images/art7.jpg' },
  { id: 8, title: 'The Flowered Garden', artist: 'Claude Monet', image: '/images/art8.jpg' },
  { id: 9, title: 'Midsummer Eve', artist: 'Edward Robert Hughes R.W.S.', image: '/images/art9.jpg' },
  { id: 10, title: 'A Peacock and Doves in a Garden', artist: 'Eugene Bidau', image: '/images/art10.jpg' },
  { id: 11, title: 'The Rose Garden At Wargemont', artist: 'Pierre Auguste Renoir', image: '/images/art11.jpg' },
  { id: 12, title: 'Superman', artist: 'Pop Art', image: '/images/art12.jpg' },
  { id: 13, title: 'Creation of Adam Hands only', artist: 'Michelangelo Buonarroti', image: '/images/art13.jpg' },
  { id: 14, title: 'Giant Redwood Trees of California', artist: 'Albert Bierstadt', image: '/images/art14.jpg' },
  { id: 15, title: 'Liverpool from Wapping', artist: 'John Atkinson Grimshaw', image: '/images/art15.jpg' },
];

function App() {
  const [selectedArt, setSelectedArt] = useState(null);

  return (
    <div className="app">
      <h1 className="header">ArtoSphere</h1>
      <Gallery artworks={artworks} onSelect={setSelectedArt} />
      {selectedArt && <ArtModal artwork={selectedArt} onClose={() => setSelectedArt(null)} />}
    </div>
  );
}

export default App;
