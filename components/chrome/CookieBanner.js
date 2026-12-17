'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { onCookieSettingsOpen, readConsent, saveConsent } from '@/lib/consent';

// Bandeau de consentement : accepter, refuser, ou choisir catégorie par catégorie.
export default function CookieBanner() {
  const [shown, setShown] = useState(false);
  const [detail, setDetail] = useState(false);
  const [stats, setStats] = useState(false);
  const [services, setServices] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (!c) setShown(true);
    else { setStats(c.stats); setServices(c.services); }
    return onCookieSettingsOpen(() => {
      const cur = readConsent();
      setStats(cur?.stats === true);
      setServices(cur?.services === true);
      setDetail(true);
      setShown(true);
    });
  }, []);

  if (!shown) return null;
  const done = (v) => { saveConsent(v); setShown(false); setDetail(false); };

  return (
    <section className="ck" role="dialog" aria-modal="false" aria-labelledby="ck-title">
      <h2 id="ck-title" className="ck-title">Vos choix sur les cookies</h2>
      <p className="ck-text">
        Nous utilisons les cookies nécessaires au fonctionnement du site (panier, connexion). Avec votre accord, nous pourrons aussi
        mesurer l’audience pour améliorer la boutique. <Link href="/cookies/">En savoir plus</Link>
      </p>
      {detail && (
        <div className="ck-detail">
          <label className="ck-row ck-row--fixed">
            <input type="checkbox" checked disabled />
            <span><strong>Nécessaires</strong><small>Panier, session de connexion, fermeture des publicités. Toujours actifs.</small></span>
          </label>
          <label className="ck-row">
            <input type="checkbox" checked={stats} onChange={(e) => setStats(e.target.checked)} />
            <span><strong>Mesure d’audience</strong><small>Comprendre quelles pages sont utiles, sans vous identifier.</small></span>
          </label>
          <label className="ck-row">
            <input type="checkbox" checked={services} onChange={(e) => setServices(e.target.checked)} />
            <span><strong>Services externes</strong><small>Vidéos intégrées, cartes et contenus d’autres sites.</small></span>
          </label>
        </div>
      )}
      <div className="ck-actions">
        {detail ? (
          <button type="button" className="ck-btn ck-btn--main" onClick={() => done({ stats, services })}>Enregistrer mes choix</button>
        ) : (
          <>
            <button type="button" className="ck-btn ck-btn--main" onClick={() => done({ stats: true, services: true })}>Tout accepter</button>
            <button type="button" className="ck-btn" onClick={() => done({ stats: false, services: false })}>Tout refuser</button>
            <button type="button" className="ck-link" onClick={() => setDetail(true)}>Personnaliser</button>
          </>
        )}
      </div>
    </section>
  );
}
