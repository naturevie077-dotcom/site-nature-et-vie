'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { resolveHref } from '@/lib/safe';
import { useSite } from './SiteProvider';

const CLOSED_KEY = 'nv-ads-closed';
const POS_KEY = 'nv-ad-pos';
const DELAY_MS = 2500;
const DRAG_THRESHOLD = 5;

const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max));
const read = (key, fallback) => {
  try {
    return JSON.parse(window.sessionStorage.getItem(key) || 'null') ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible : le réglage vaut pour la page affichée */
  }
};

const Icon = ({ children }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const SoundOn = () => <Icon><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></Icon>;
const SoundOff = () => <Icon><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M17 9l5 6M22 9l-5 6" /></Icon>;
const Expand = () => <Icon><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></Icon>;
const Shrink = () => <Icon><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7" /></Icon>;

function Cta({ ad, href, className }) {
  if (!href) return null;
  const label = ad.cta || 'Découvrir';
  return href.startsWith('/') ? (
    <Link className={className} href={href}>{label}</Link>
  ) : (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
  );
}

// Fenêtre publicitaire : se déplace (glisser), se ferme, s'agrandit (détails complets),
// et la vidéo peut être écoutée (son activé d'un clic).
export default function AdPopup() {
  const { site, ads } = useSite();
  const pathname = usePathname() || '';
  const [closed, setClosed] = useState([]);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [pos, setPos] = useState(null); // { x, y } en pixels, ou null = coin par défaut
  const [muted, setMuted] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const box = useRef(null);
  const drag = useRef(null);
  const video = useRef(null);

  const list = ads;

  useEffect(() => {
    setClosed(read(CLOSED_KEY, []));
    setPos(read(POS_KEY, null));
    const t = setTimeout(() => setReady(true), DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const visible = list.filter((a) => !closed.includes(a.id));
  const current = Math.min(index, Math.max(visible.length - 1, 0));
  const ad = visible[current];

  // Le son est coupé quand on change de publicité ou de mode d'affichage.
  useEffect(() => { setMuted(true); }, [current, expanded]);
  useEffect(() => { if (video.current) video.current.muted = muted; }, [muted, expanded, current]);

  useEffect(() => {
    if (!ad) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (expanded) setExpanded(false);
      else close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!ready || !ad || pathname.startsWith('/admin')) return null;

  function close() {
    const next = [...closed, ad.id];
    setClosed(next);
    setIndex(0);
    setExpanded(false);
    write(CLOSED_KEY, next);
  }

  // Glisser pour déplacer ; un simple clic sur l'image ouvre les détails.
  function onPointerDown(e) {
    if (expanded || e.button > 0 || e.target.closest('button, a')) return;
    const r = box.current.getBoundingClientRect();
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height, sx: e.clientX, sy: e.clientY, moved: false, onMedia: Boolean(e.target.closest('.adpop-media')) };
    box.current.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e) {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < DRAG_THRESHOLD) return;
    d.moved = true;
    setPos({
      x: clamp(e.clientX - d.dx, 8, window.innerWidth - d.w - 8),
      y: clamp(e.clientY - d.dy, 8, window.innerHeight - d.h - 8),
    });
  }
  function onPointerUp() {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved) write(POS_KEY, pos);
    else if (d.onMedia) setExpanded(true);
  }

  const href = resolveHref(ad.link, site);
  const media = (extra = {}) =>
    ad.video ? (
      <video ref={video} className="adpop-media" src={ad.video} poster={ad.image || undefined} autoPlay loop playsInline muted={muted} preload="metadata" {...extra} />
    ) : ad.image ? (
      <img className="adpop-media" src={ad.image} alt={ad.title} loading="lazy" draggable="false" />
    ) : null;

  const nav = visible.length > 1 && (
    <span className="adpop-nav">
      <button type="button" onClick={() => setIndex((i) => (i - 1 + visible.length) % visible.length)} aria-label="Publicité précédente">‹</button>
      <span>{current + 1}/{visible.length}</span>
      <button type="button" onClick={() => setIndex((i) => (i + 1) % visible.length)} aria-label="Publicité suivante">›</button>
    </span>
  );

  /* ───── Vue agrandie : tous les détails ───── */
  if (expanded) {
    return (
      <div className="adbig-root" role="dialog" aria-modal="true" aria-label={`Publicité : ${ad.title}`}>
        <div className="adbig-backdrop" onClick={() => setExpanded(false)} />
        <article className="adbig">
          <div className="adbig-tools">
            <button type="button" className="adpop-tool" onClick={() => setExpanded(false)} aria-label="Réduire la publicité"><Shrink /></button>
            <button type="button" className="adpop-tool" onClick={close} aria-label="Fermer la publicité">×</button>
          </div>
          <div className="adbig-media">
            {ad.video ? (
              <video ref={video} src={ad.video} poster={ad.image || undefined} controls autoPlay loop playsInline preload="metadata" />
            ) : ad.image ? (
              <img src={ad.image} alt={ad.title} />
            ) : null}
          </div>
          <div className="adbig-body">
            <h3>{ad.title}</h3>
            {ad.subtitle && <p>{ad.subtitle}</p>}
            <div className="adpop-actions">
              <Cta ad={ad} href={href} className="adpop-cta adpop-cta--solid" />
              {nav}
            </div>
          </div>
        </article>
      </div>
    );
  }

  /* ───── Fenêtre flottante ───── */
  return (
    <aside
      ref={box}
      className={`adpop${pos ? ' is-moved' : ''}`}
      style={pos ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
      role="complementary"
      aria-label="Publicité"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div className="adpop-tools">
        <button type="button" className="adpop-tool" onClick={() => setExpanded(true)} aria-label="Agrandir la publicité"><Expand /></button>
        <button type="button" className="adpop-tool" onClick={close} aria-label="Fermer la publicité">×</button>
      </div>
      <div className="adpop-mediawrap" title="Cliquez pour agrandir, glissez pour déplacer">
        {media()}
        {ad.video && (
          <button type="button" className="adpop-sound" onClick={() => setMuted((m) => !m)} aria-pressed={!muted} aria-label={muted ? 'Activer le son' : 'Couper le son'}>
            {muted ? <SoundOff /> : <SoundOn />}
            <span>{muted ? 'Activer le son' : 'Son activé'}</span>
          </button>
        )}
      </div>
      <div className="adpop-body">
        <strong>{ad.title}</strong>
        {ad.subtitle && <p>{ad.subtitle}</p>}
        <div className="adpop-actions">
          <Cta ad={ad} href={href} className="adpop-cta" />
          {nav}
        </div>
      </div>
    </aside>
  );
}
