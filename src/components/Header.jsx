import React from 'react';
import resumePdf from '../assets/Hakob_Atajyan_R.pdf';

const NAV_ITEMS = [
  { label: 'NeuroCraft', progress: 0.22, sceneIdx: 1 },
  { label: 'VHDE', progress: 0.38, sceneIdx: 2 },
  { label: 'Voxel Sim', progress: 0.54, sceneIdx: 3 },
  { label: 'LoopZoo', progress: 0.70, sceneIdx: 4 },
  { label: 'Background', progress: 0.91, sceneIdx: 5 },
];

function Header({ onNavigate, currentSceneIndex, totalScenes, onPrev, onNext }) {
  return (
    <header className="site-header">
      <button type="button" className="nav-brand chrome-subtle nav-btn desktop-only" onClick={() => onNavigate(0)}>
        Hakob Atajyan
      </button>
      <button type="button" className="nav-btn mobile-only" onClick={() => onNavigate(0)}>
        Top
      </button>

      <nav className="nav-links" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`nav-btn ${currentSceneIndex === item.sceneIdx ? 'is-active' : ''}`}
            onClick={() => onNavigate(item.progress)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mobile-nav-controls">
        <button
          type="button"
          className="nav-btn"
          disabled={currentSceneIndex === 0}
          onClick={onPrev}
        >
          &larr; Prev
        </button>
        <span className="mobile-stage-counter">
          {currentSceneIndex + 1} / {totalScenes}
        </span>
        <button
          type="button"
          className="nav-btn"
          disabled={currentSceneIndex === totalScenes - 1}
          onClick={onNext}
        >
          Next &rarr;
        </button>
      </div>

      <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="nav-cta">
        Resume
      </a>
    </header>
  );
}

export default Header;
