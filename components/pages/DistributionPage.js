'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useContent } from '../SiteProvider';
import { Carousel, icons } from './parts';
import ProcessSteps from './ProcessSteps';

// « Distribution » : mise en page inspirée de la référence ; textes et visuels modifiables dans l'administration.
export default function DistributionPage() {
  const c = useContent('distribution');
  const [region, setRegion] = useState(0);
  const current = c.regions[Math.min(region, Math.max(c.regions.length - 1, 0))];

  return (
    <main>
      <section className="pg-hero pg-hero--dark">
        {c.heroImage && <img className="pg-hero-img" src={c.heroImage} alt={c.heroAlt} />}
        <div className="pg-hero-shade" />
        <div className="wrap pg-hero-body">
          <span className="eyebrow eyebrow--light nv-in nv-i1">{c.heroLabel}</span>
          <h1 className="nv-in nv-i2">{c.heroTitle}</h1>
        </div>
      </section>

      <div className="pg-over">
      <section className="pg-text">
        <div className="wrap pg-narrow">
          <h2 className="nv-focus">{c.introTitle}</h2>
          <p className="nv-focus">{c.introText}</p>
        </div>
      </section>

      {c.why.length > 0 && (
        <section className="pg-why">
          <div className="wrap">
            <div className="pg-why-head">
              <h2 className="nv-focus">{c.whyTitle}</h2>
              <p className="nv-focus">{c.whyText}</p>
            </div>
            <Carousel label="Nos atouts">
              {c.why.map((w, i) => (
                <article className="pg-why-card" key={w.title + i}>
                  <span className="pg-why-icon">{icons[w.icon]}</span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </article>
              ))}
            </Carousel>
          </div>
        </section>
      )}

      {c.steps.length > 0 && (
        <section className="pg-process">
          <ProcessSteps title={c.processTitle} lead={c.processLead} steps={c.steps} note={c.processNote} />
        </section>
      )}

      <section className="pg-join">
        <div className="wrap pg-join-grid">
          {c.joinImage && (
            <div className="pg-join-img nv-u">
              <img src={c.joinImage} alt={c.joinAlt} loading="lazy" />
            </div>
          )}
          <div>
            <h2 className="nv-focus">{c.joinTitle}</h2>
            <p className="pg-slogan nv-r">{c.joinSlogan}</p>
            <p className="nv-focus">{c.joinText}</p>
            <Link href="/contact/?objet=distributeur#formulaire" className="btn btn--solid nv-r">{c.joinButton}</Link>
          </div>
        </div>
      </section>

      {c.regions.length > 0 && (
        <section className="pg-regions">
          <div className="wrap">
            <h2 className="nv-focus">{c.regionsTitle}</h2>
            <div className="pg-tabs" role="tablist" aria-label="Zones de livraison">
              {c.regions.map((r, i) => (
                <button
                  key={r.label + i}
                  type="button"
                  role="tab"
                  id={`tab-region-${i}`}
                  aria-selected={region === i}
                  aria-controls="panel-region"
                  className={`pg-tab${region === i ? ' is-active' : ''}`}
                  onClick={() => setRegion(i)}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <div id="panel-region" role="tabpanel" aria-labelledby={`tab-region-${region}`} className="pg-panel" key={region}>
              <h3>{current.label}</h3>
              <p>{current.text}</p>
            </div>
            {c.regionsImage && (
              <div className="pg-regions-img nv-u">
                <img src={c.regionsImage} alt={c.regionsAlt} loading="lazy" />
              </div>
            )}
          </div>
        </section>
      )}

      </div>
    </main>
  );
}
