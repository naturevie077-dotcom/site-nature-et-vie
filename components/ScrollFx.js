'use client';

import { useEffect } from 'react';

// Les animations liées au défilement (apparition, flou, superposition) sont écrites en CSS pur.
// Pour les navigateurs qui ne les gèrent pas encore, ce composant reproduit l'apparition
// avec un observateur d'intersection : le résultat est proche, sans saccade.
export default function ScrollFx() {
  useEffect(() => {
    if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline: view()')) return;
    if (!('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('fx-fallback');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    const scan = () =>
      document
        .querySelectorAll('.nv-r:not(.is-in), .nv-u:not(.is-in), .nv-l:not(.is-in), .nv-focus:not(.is-in)')
        .forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      document.documentElement.classList.remove('fx-fallback');
    };
  }, []);
  return null;
}
