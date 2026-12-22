'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { GAMMES, whatsappLink } from '@/lib/site';
import { productUrl } from '@/lib/catalog';
import { BlockList } from '../blocks';
import { useBlocks, useSite } from '../SiteProvider';
import { useShop } from '../shop/ShopProvider';
import AppCard from './AppCard';
import { IcArrow, IcWhatsapp } from './appIcons';

// Slug du produit visé par un lien de bannière (/boutique/produit/slug/ ou ?p=slug).
function slugFromHref(href = '') {
  const m = href.match(/\/boutique\/produit\/([a-z0-9-]+)\/?$/) || href.match(/[?&]p=([a-z0-9-]+)/);
  return m ? m[1] : '';
}

// Bannière en cartes arrondies qui défilent au doigt, avec points et défilement automatique.
function HeroCards({ slides, products }) {
  const track = useRef(null);
  const touched = useRef(0);
  const [index, setIndex] = useState(0);
  const items = slides
    .map((s) => ({ s, p: products.find((x) => x.slug === slugFromHref(s.buttonHref)) }))
    .filter(({ s }) => s.image || s.imageMobile);

  const goTo = (i) => {
    const el = track.current;
    const card = el?.children[i];
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || 0), behavior: 'smooth' });
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const onScroll = () => {
      const w = el.children[0]?.getBoundingClientRect().width || 1;
      setIndex(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / (w + 12)))));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [items.length]);

  useEffect(() => {
    if (items.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => {
      if (Date.now() - touched.current < 8000 || document.hidden) return;
      setIndex((cur) => { const next = (cur + 1) % items.length; goTo(next); return next; });
    }, 6000);
    return () => clearInterval(t);
  }, [items.length]);

  if (!items.length) return null;
  return (
    <section className="app-hero" aria-label="Nos produits phares">
      <div className="app-hero-track" ref={track} onTouchStart={() => { touched.current = Date.now(); }}>
        {items.map(({ s, p }, i) => {
          const href = p ? productUrl(p) : s.buttonHref || '/boutique/';
          return (
            <Link key={i} href={href} className="app-hero-card" aria-label={p ? p.name : s.title}>
              <img src={s.imageMobile || s.image} alt={s.imageAlt || ''} style={{ objectPosition: s.imageMobile ? 'center' : (s.imagePosition || 'center') }} loading={i ? 'lazy' : 'eager'} />
              <span className="app-hero-shade" aria-hidden="true" />
              <span className="app-hero-text">
                {p?.category && <span className="app-hero-cat">{p.category}</span>}
                <span className="app-hero-name">{p ? p.name : s.title}</span>
                {(p ? p.tagline : s.text) && <span className="app-hero-sub">{p ? p.tagline : s.text}</span>}
                <span className="app-hero-btn">{s.buttonLabel || 'Découvrir le produit'} <IcArrow size={18} /></span>
              </span>
            </Link>
          );
        })}
      </div>
      {items.length > 1 && (
        <div className="app-dots" role="tablist" aria-label="Choisir une carte">
          {items.map((_, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === index} aria-label={`Carte ${i + 1}`} className={i === index ? 'is-on' : ''} onClick={() => { touched.current = Date.now(); goTo(i); }} />
          ))}
        </div>
      )}
    </section>
  );
}

function Row({ title, href, children }) {
  return (
    <section className="app-sec">
      <div className="app-sec-head">
        <h2>{title}</h2>
        {href && <Link href={href}>Tout voir</Link>}
      </div>
      {children}
    </section>
  );
}

export function AppHome({ blocks }) {
  const { site } = useSite();
  const shop = useShop();
  const hero = blocks.find((b) => b.type === 'hero') || {};
  const trust = blocks.find((b) => b.type === 'trust');
  const products = (shop?.products || []).filter((p) => p.status !== 'hidden');
  const live = products.filter((p) => p.status === 'available');
  const wa = whatsappLink(site, 'Bonjour Nature et Vie, j’aimerais être conseillé(e).');
  const waProps = wa.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <main className="app-only app-home">
      <HeroCards slides={hero.slides || []} products={products} />

      <section className="app-intro">
        {site.tagline && <p className="app-eyebrow-serif">{site.tagline}</p>}
        {hero.title && <h1 className="app-h1">{hero.title}</h1>}
        {hero.text && <p className="app-p">{hero.text}</p>}
        <Link href={hero.buttonHref || '/boutique/'} className="app-btn app-btn--solid">{hero.buttonLabel || 'Découvrir la boutique'} <IcArrow /></Link>
      </section>

      <Row title="Nos gammes">
        <div className="app-scroll">
          {GAMMES.map((g) => (
            <Link key={g.slug} href={`/boutique/?gamme=${g.slug}`} className="app-gamme">
              <img src={g.image} alt="" loading="lazy" />
              <span>{g.label}</span>
            </Link>
          ))}
        </div>
      </Row>

      {live.length > 0 && (
        <Row title="Produits populaires" href="/boutique/">
          <div className="app-scroll app-scroll--cards">
            {live.map((p) => (<AppCard key={p.id} product={p} />))}
          </div>
        </Row>
      )}

      {live.length > 0 && (
        <Row title="Nouveautés">
          <div className="app-grid">
            {[...live].reverse().map((p) => (<AppCard key={p.id} product={p} />))}
          </div>
        </Row>
      )}

      <section className="app-sec">
        <div className="app-help">
          <p className="app-help-title">Besoin d’un conseil ?</p>
          <p className="app-help-text">Un conseiller vous aide à choisir le bon produit, sur WhatsApp ou par téléphone.</p>
          <a className="app-btn app-btn--wa" href={wa} {...waProps}><IcWhatsapp size={22} /> Écrire sur WhatsApp</a>
        </div>
      </section>

      {trust?.items?.length > 0 && (
        <section className="app-sec">
          <ul className="app-trust">
            {trust.items.map((it, i) => (
              <li key={i}><strong>{it.title}</strong><span>{it.text}</span></li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

// Accueil : version ordinateur (blocs de l'administration) et version application, chacune affichée selon l'écran.
export default function HomeView({ fallback }) {
  const blocks = useBlocks('home', fallback);
  return (
    <>
      <main className="desk-only"><BlockList blocks={blocks} slug="home" /></main>
      <AppHome blocks={blocks} />
    </>
  );
}
