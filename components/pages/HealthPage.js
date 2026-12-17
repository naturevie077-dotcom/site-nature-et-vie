'use client';

import Link from 'next/link';
import { useContent } from '../SiteProvider';
import { stagger } from '@/lib/stagger';
import { icons } from './parts';
import { resolveHref } from '@/lib/safe';

const paras = (s) => (s || '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
const anchorHref = (id) => (/^[a-z0-9-]{1,40}$/.test(id || '') ? `/boutique/?gamme=${id}` : '/boutique/');

function RangeCard({ c, i }) {
  if (!c) return null;
  return (
    <article className={`pg-card nv-r${stagger(i % 2)}`}>
      <h3>{c.title}</h3>
      <p>{c.text}</p>
      {c.image && <div className="pg-card-img"><img src={c.image} alt={c.alt} loading="lazy" /></div>}
      <Link href={anchorHref(c.anchor)} className="pg-card-btn">{c.cta} <span aria-hidden="true">{icons.chevron}</span></Link>
    </article>
  );
}

// « Votre santé » : mise en page inspirée de la référence ; textes et visuels modifiables dans l'administration.
export default function HealthPage() {
  const c = useContent('votre-sante');
  const [notice, ...noticeRest] = (c.notice || '').split(':');

  return (
    <main>
      <section className="pg-hero">
        {c.heroImage && <img className="pg-hero-img" src={c.heroImage} alt={c.heroAlt} />}
        <div className="pg-hero-shade" />
        <div className="wrap pg-hero-body">
          <span className="eyebrow eyebrow--light nv-in nv-i1">{c.heroLabel}</span>
          <h1 className="nv-in nv-i2">{c.heroTitle}</h1>
        </div>
      </section>

      <div className="pg-over">
      {c.notice && (
        <div className="pg-notice" role="note">
          <div className="wrap">
            {noticeRest.length ? (<><strong>{notice} :</strong>{noticeRest.join(':')}</>) : c.notice}
          </div>
        </div>
      )}

      <section className="pg-intro">
        <p className="nv-focus">{c.intro}</p>
      </section>

      <section className="pg-prevention">
        <div className="wrap pg-prevention-grid">
          <div className="pg-prevention-text">
            <h2 className="nv-focus">{c.prevTitle}</h2>
            {paras(c.prevText).map((p, i) => (<p key={i} className="nv-focus">{p}</p>))}
            <Link href="/boutique/" className="pg-more nv-r">{c.prevLink} <span aria-hidden="true">{icons.chevron}</span></Link>
          </div>
          <div className="pg-prevention-cards">
            {c.ranges.slice(0, 2).map((r, i) => (<RangeCard key={r.title + i} c={r} i={i} />))}
          </div>
        </div>

        {(c.ranges.length > 2 || c.stripImage) && (
          <div className="wrap pg-strip">
            <div className="pg-strip-cards">
              {c.ranges.slice(2).map((r, i) => (<RangeCard key={r.title + i} c={r} i={i} />))}
            </div>
            {c.stripImage && (
              <div className="pg-strip-img pg-parallax">
                <img src={c.stripImage} alt={c.stripAlt} loading="lazy" />
              </div>
            )}
          </div>
        )}
      </section>

      <section className="pg-support">
        <div className="wrap">
          <h2 className="nv-focus">{c.supportTitle}</h2>
          <p className="nv-focus">{c.supportText}</p>
          <div className="pg-support-cards">
            {c.support.map((s, i) => (
              <Link key={s.title + i} href={resolveHref(s.href) || '/contact/'} className={`pg-big nv-r${i ? ' nv-o1' : ''}`}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.image && <div className="pg-big-img"><img src={s.image} alt="" loading="lazy" /></div>}
                <span className="pg-more">{s.cta} <span aria-hidden="true">{icons.chevron}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {c.links.length > 0 && (
        <section className="pg-links">
          <div className="wrap">
            <h2 className="nv-focus">{c.linksTitle}</h2>
            <ul>
              {c.links.map((l, i) => (
                <li key={l.href + i} className={`nv-r${stagger(i % 3)}`}>
                  <Link href={resolveHref(l.href) || '/'}>{l.label} <span aria-hidden="true">{icons.chevron}</span></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      </div>
    </main>
  );
}
