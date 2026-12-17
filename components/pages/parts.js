'use client';

import { useRef } from 'react';

// Icônes au trait (style identique à la page Contact).
const I = ({ children, size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const icons = {
  medal: <I><circle cx="12" cy="9" r="5" /><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5" /></I>,
  doc: <I><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></I>,
  layers: <I><path d="M12 4l9 5-9 5-9-5z" /><path d="M3 14l9 5 9-5" /></I>,
  chat: <I><path d="M5 5h14v10H10l-4 4v-4H5z" /></I>,
  globe: <I><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></I>,
  heart: <I><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></I>,
  mail: <I><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></I>,
  hand: <I><path d="M3 12l4-3 4 1 4-2 6 4-5 5h-4l-3-2-3 1z" /></I>,
  talk: <I><circle cx="9" cy="9" r="3" /><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" /><path d="M16 6h5v5h-3l-2 2z" /></I>,
  pen: <I><path d="M4 20l1-4L17 4l3 3L8 19z" /><path d="M14 7l3 3" /></I>,
  box: <I><path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></I>,
  check: <I><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></I>,
  leaf: <I><path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z" /><path d="M5 19l8-8" /></I>,
  arrowL: <I size={22}><path d="M19 12H5M11 6l-6 6 6 6" /></I>,
  arrowR: <I size={22}><path d="M5 12h14M13 6l6 6-6 6" /></I>,
  chevron: <I size={16}><path d="M9 6l6 6-6 6" /></I>,
};

// Défilement horizontal avec flèches (aucune bibliothèque).
export function Carousel({ children, label }) {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: 'smooth' });
  };
  return (
    <div className="pg-carousel">
      <div className="pg-carousel-bar">
        <button type="button" className="pg-arrow" onClick={() => scroll(-1)} aria-label="Précédent">{icons.arrowL}</button>
        <button type="button" className="pg-arrow" onClick={() => scroll(1)} aria-label="Suivant">{icons.arrowR}</button>
      </div>
      <div className="pg-track" ref={track} tabIndex={0} role="region" aria-label={label}>
        {children}
      </div>
    </div>
  );
}
