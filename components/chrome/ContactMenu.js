'use client';

import { useEffect, useRef, useState } from 'react';
import { hasPhone, hasWhatsapp, phoneLink, phoneText, whatsappLink } from '@/lib/site';
import { IconPhone, IconWhatsapp } from '../icons';
import { useSite } from '../SiteProvider';

// Bouton « joindre la maison » : au survol (ordinateur) ou au toucher (téléphone),
// un petit panneau propose les deux façons de nous joindre : appeler ou écrire sur WhatsApp.
// `children` = contenu du bouton. `place` = côté d'ouverture du panneau.
export default function ContactMenu({ children, className = '', place = 'down-end', label = 'Nous joindre', message = 'Bonjour Nature et Vie, j’ai une question.' }) {
  const { site } = useSite();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const hoverable = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onDown = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const wa = whatsappLink(site, message);
  const waExternal = wa.startsWith('http');

  return (
    <div
      ref={box}
      className={`cm cm--${place} ${className}`}
      onMouseEnter={() => hoverable() && setOpen(true)}
      onMouseLeave={() => hoverable() && setOpen(false)}
    >
      <button type="button" className="cm-btn" aria-expanded={open} aria-haspopup="true" aria-label={label} onClick={() => setOpen((v) => !v)}>
        {children}
      </button>
      {open && (
        <div className="cm-panel" role="group" aria-label="Nous joindre">
          <p className="cm-title">Nous joindre</p>
          {hasPhone(site) && <p className="cm-number">{phoneText(site)}</p>}
          <div className="cm-actions">
            {hasPhone(site) && (
              <a className="cm-action cm-action--call" href={phoneLink(site)}>
                <IconPhone size={18} /> Appeler
              </a>
            )}
            {(hasWhatsapp(site) || !hasPhone(site)) && (
              <a className="cm-action cm-action--wa" href={wa} {...(waExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <IconWhatsapp size={18} /> WhatsApp
              </a>
            )}
          </div>
          {site.hours && <p className="cm-hours">{site.hours}</p>}
        </div>
      )}
    </div>
  );
}
