'use client';

import { useEffect, useRef, useState } from 'react';
import { icons } from './parts';

// Frise des étapes : l'image de gauche (fixe pendant le défilement) change quand on passe
// à l'étape suivante ; l'étape en cours est mise en avant, les autres s'estompent.
export default function ProcessSteps({ title, lead, steps, note }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  // L'étape active est celle dont le centre est le plus proche du centre de l'écran.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - mid);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      setActive(best);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="wrap pg-process-grid">
      <div className="pg-visual-col">
        <div className="pg-visual" aria-hidden="true">
          {steps.map((s, i) => (
            <img key={s.image} src={s.image} alt="" className={i === active ? 'is-active' : ''} loading={i === 0 ? 'eager' : 'lazy'} />
          ))}
          <span className="pg-visual-count">
            {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div>
        <h2 className="nv-focus">{title}</h2>
        <p className="pg-lead nv-focus">{lead}</p>
        <ol className="pg-timeline" style={{ '--p': (active + 1) / steps.length }}>
          {steps.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => { refs.current[i] = el; }}
              data-i={i}
              className={`pg-step${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
            >
              <span className="pg-step-dot" aria-hidden="true">{i + 1}</span>
              <span className="pg-step-icon">{icons[s.icon]}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <img className="pg-step-photo" src={s.image} alt={s.alt} loading="lazy" />
              </div>
            </li>
          ))}
        </ol>
        <p className="pg-footnote">{note}</p>
      </div>
    </div>
  );
}
