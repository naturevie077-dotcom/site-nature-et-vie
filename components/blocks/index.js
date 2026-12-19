'use client';

// Affichage des blocs. Chaque bloc a été nettoyé par sanitizeBlocks (lib/blocks.js) :
// aucun contenu n'est jamais injecté comme HTML, tout est affiché comme du texte.

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSite } from '../SiteProvider';
import { IconChat, IconDoc, IconLeaf as IconLeaf2, IconLock, IconMail, IconPin, IconShield, IconTruck } from '../icons';
import { Button, Frame, IconBook, IconCross, IconHeart, IconLeaf, PageHero, Photo, SectionTitle } from '../ui';
import { stagger } from '@/lib/stagger';
import ProductCard from '../shop/ProductCard';
import ContactPage from '../contact/ContactPage';
import { loadFont, textFamily, TEXT_FONTS, titleFamily, TITLE_FONTS } from '@/lib/fonts';
import { resolveHref, safeMedia } from '@/lib/safe';
import { useShop } from '../shop/ShopProvider';

export const ACTIVE = { home: '/', 'la-maison': '/la-maison/', mission: '/mission/', contact: '/contact/' };

const THEME_CLASS = { light: '', cream: ' section--cream', dark: ' section--dark on-dark' };
const sectionClass = (b) => `section${THEME_CLASS[b.theme] ?? ''}${b.tightTop ? ' section--tight' : ''}`;
const buttonVariant = (b) => (b.theme === 'dark' ? 'light' : 'dark');
const paras = (s) => (s || '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
const icons = { leaf: IconLeaf, heart: IconHeart, cross: IconCross, book: IconBook };

function Cta({ b, site, variant }) {
  const href = resolveHref(b.buttonHref, site);
  if (!b.buttonLabel || !href) return null;
  return <Button href={href} variant={variant ?? buttonVariant(b)}>{b.buttonLabel}</Button>;
}
const CenterButton = ({ b, site }) => {
  const href = resolveHref(b.buttonHref, site);
  if (!b.buttonLabel || !href) return null;
  return (
    <div className="nv-r" style={{ display: 'flex', justifyContent: 'center' }}>
      <Cta b={b} site={site} />
    </div>
  );
};

/* ───────── Diaporama de l'ouverture (accueil, facultatif) ───────── */
function HeroSlide({ s, site, active }) {
  const href = resolveHref(s.buttonHref, site);
  const button = s.buttonLabel && href ? <Button href={href}>{s.buttonLabel}</Button> : null;
  return (
    <div className={`hero-slide${active ? ' is-active' : ''}`} aria-hidden={active ? undefined : 'true'}>
      <img className="hero-bg nv-hero-img" src={s.image} alt={s.imageAlt || ''} style={{ objectPosition: s.imagePosition || 'center 50%' }} />
      <div className="hero-shade" />
      <div className="hero-home-body">
        <span className="rule nv-line" />
        {s.label && <span className="eyebrow" style={{ color: 'var(--gold-light)' }}>{s.label}</span>}
        <h1>{s.title}</h1>
        {s.text && <p className="tagline">{s.text}</p>}
        {button && <div className="hero-buttons">{button}</div>}
      </div>
    </div>
  );
}

function HeroCarousel({ slides, interval, site }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ms = Math.max(4, Number(interval) || 8) * 1000;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), ms);
    return () => clearInterval(id);
  }, [count, interval, paused]);

  return (
    <section
      id="accueil"
      className="hero hero-home hero-rotator"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (<HeroSlide key={i} s={s} site={site} active={i === index} />))}
      {count > 1 && (
        <div className="hero-dots" role="tablist" aria-label="Visuels">
          {slides.map((_, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === index} aria-label={`Visuel ${i + 1} sur ${count}`} className={i === index ? 'is-active' : ''} onClick={() => setIndex(i)} />
          ))}
        </div>
      )}
    </section>
  );
}


/* ───────── Diaporama « Produits » de l'accueil : texte à gauche, image à droite ───────── */
function TitleWithHighlight({ title, highlight }) {
  const i = highlight ? title.indexOf(highlight) : -1;
  if (i < 0) return title;
  return (<>{title.slice(0, i)}<em>{highlight}</em>{title.slice(i + highlight.length)}</>);
}

// Variantes du titre pour le mot qui change tout seul (champ « highlightWords »).
// Le mot mis en valeur et son article collé (ex. « l’énergie ») sont remplacés par chaque autre
// expression (ex. « la vitalité », « la force ») ; le dernier mot de l'expression est mis en valeur.
function titleVariants(title, highlight, words) {
  const alts = String(words || '').split(',').map((w) => w.trim()).filter(Boolean).slice(0, 6);
  const i = highlight ? title.indexOf(highlight) : -1;
  if (i < 0 || alts.length === 0) return null;
  const split = (phrase) => {
    let k = phrase.search(/\S+$/);
    const elided = phrase.slice(k).match(/^[^\s’']{1,2}[’']/); // « l’intérieur » : l’ reste hors du mot mis en valeur
    if (elided && phrase.length - k > elided[0].length) k += elided[0].length;
    return { lead: phrase.slice(0, k), word: phrase.slice(k) };
  };
  // Si la 1re expression de la liste se trouve telle quelle dans le titre et contient le mot mis
  // en valeur (ex. « à la source »), c'est elle qui est remplacée par les suivantes.
  const j = title.indexOf(alts[0]);
  if (alts.length > 1 && j >= 0 && alts[0].includes(highlight)) {
    const before = title.slice(0, j);
    const after = title.slice(j + alts[0].length);
    return alts.map((a) => ({ before, after, ...split(a) }));
  }
  const start = title.lastIndexOf(' ', i) + 1;
  const before = title.slice(0, start);
  const after = title.slice(i + highlight.length);
  return [{ lead: title.slice(start, i), word: highlight }, ...alts.map(split)].map((v) => ({ before, after, ...v }));
}

const WORD_SHOW_MS = 2200;
const WORD_FADE_MS = 280;

function RotatingTitle({ variants, active }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (!active) { setIndex(0); setLeaving(false); return undefined; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let fade;
    const timer = setInterval(() => {
      setLeaving(true);
      fade = setTimeout(() => { setIndex((n) => (n + 1) % variants.length); setLeaving(false); }, WORD_FADE_MS);
    }, WORD_SHOW_MS);
    return () => { clearInterval(timer); clearTimeout(fade); };
  }, [active, variants.length]);
  // Si une variante prend une ligne de plus que les autres (mot plus long), on réduit un peu la
  // taille du titre pour que toutes tiennent sur le même nombre de lignes : pas de trou sous le titre.
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const fit = () => {
      el.style.fontSize = '';
      const base = parseFloat(getComputedStyle(el).fontSize) || 0;
      const lines = Array.from(el.children);
      for (let step = 1; step <= 6; step += 1) {
        const h = lines.map((l) => l.offsetHeight);
        if (Math.max(...h) - Math.min(...h) < 4) break;
        el.style.fontSize = `${base * (1 - 0.03 * step)}px`;
      }
    };
    fit();
    window.addEventListener('resize', fit);
    if (document.fonts?.ready) document.fonts.ready.then(fit);
    return () => window.removeEventListener('resize', fit);
  }, [variants]);
  // Toutes les variantes sont posées au même endroit : la plus haute fixe la hauteur du titre,
  // la page ne bouge donc pas quand le mot change. Seule la variante courante est visible.
  return (
    <span className="phero-rot" ref={box}>
      {variants.map((v, n) => (
        <span key={n} className={`phero-rot-line${n === index ? ' is-current' : ''}`} aria-hidden={n === index ? undefined : 'true'}>
          {v.before}
          <span className={`phero-rot-word${n === index && leaving ? ' is-leaving' : ''}`} key={n === index ? `w${index}` : undefined}>
            {v.lead}<em>{v.word}</em>{v.after.match(/^\S*/)[0]}
          </span>
          {v.after.replace(/^\S*/, '')}
        </span>
      ))}
    </span>
  );
}

function ProductHeroSlide({ s, site, active, first }) {
  const href = resolveHref(s.buttonHref, site);
  const href2 = resolveHref(s.secondaryHref, site);
  const panel = s.imageStyle === 'panel';
  const pos = s.imagePosition || 'right center';
  const Heading = first ? 'h1' : 'h2';
  const variants = useMemo(() => titleVariants(s.title || '', s.highlight, s.highlightWords), [s.title, s.highlight, s.highlightWords]);
  const titleContent = variants ? <RotatingTitle variants={variants} active={active} /> : <TitleWithHighlight title={s.title} highlight={s.highlight} />;
  const pic = (
    <>
      {!panel && s.imageMobile && <img className="phero-img phero-img--mobile" src={s.imageMobile} alt={s.imageAlt || ''} />}
      <img className={`phero-img${!panel && s.imageMobile ? ' phero-img--desktop' : ''}`} src={s.image} alt={s.imageAlt || ''} style={panel ? undefined : { objectPosition: pos }} />
    </>
  );
  return (
    <div className={`phero-slide${panel ? ' phero-slide--panel' : ''}${active ? ' is-active' : ''}`} aria-hidden={active ? undefined : 'true'}>
      {href ? <a className="phero-media" href={href} tabIndex={-1} aria-hidden="true">{pic}</a> : <div className="phero-media">{pic}</div>}
      {!panel && <div className="phero-veil" />}
      <div className="phero-body">
        {s.label && <p className="phero-eyebrow">{s.label}</p>}
        <Heading className="phero-title">
          {href ? <a href={href} tabIndex={active ? undefined : -1}>{titleContent}</a> : titleContent}
        </Heading>
        {s.text && <p className="phero-hook">{s.text}</p>}
        <div className="phero-buttons">
          {s.buttonLabel && href && <Button href={href} variant="solid" tabIndex={active ? undefined : -1}>{s.buttonLabel}</Button>}
          {s.secondaryLabel && href2 && (
            <Button href={href2} variant="dark" className="phero-wa" tabIndex={active ? undefined : -1}>
              <IconWhatsappSmall />{s.secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

const IconWhatsappSmall = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /><path d="M9 9.5c.3 2 2 3.8 4.5 4.5l1-1.2 2 .9" /></svg>
);

function ProductHero({ slides, interval, site }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  useEffect(() => {
    if (typeof document === 'undefined' || document.getElementById('nv-font-phero')) return;
    const link = document.createElement('link');
    link.id = 'nv-font-phero';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,800;1,800&display=swap';
    document.head.appendChild(link);
  }, []);
  useEffect(() => {
    if (count < 2 || paused) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return undefined;
    const ms = Math.max(4, Number(interval) || 6) * 1000;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), ms);
    return () => clearInterval(id);
  }, [count, interval, paused]);
  const go = (i) => { setPaused(true); setIndex((i + count) % count); };
  return (
    <section id="accueil" className="phero" aria-roledescription="carrousel" aria-label="Nos produits phares">
      <div className="phero-wrap">
        <div className="phero-stage">
          {slides.map((s, i) => (<ProductHeroSlide key={i} s={s} site={site} active={i === index} first={i === 0} />))}
        </div>
        {count > 1 && (
          <div className="phero-controls">
            <button type="button" className="phero-arrow" aria-label="Produit précédent" onClick={() => go(index - 1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            {slides.map((s, i) => (
              <button key={i} type="button" className={`phero-dot${i === index ? ' is-active' : ''}`} aria-label={`Voir ${s.title}`} aria-current={i === index ? 'true' : undefined} onClick={() => go(i)}><span /></button>
            ))}
            <button type="button" className="phero-arrow" aria-label="Produit suivant" onClick={() => go(index + 1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────── Bandeau d'ouverture ───────── */
function Hero({ b, slug }) {
  const { site } = useSite();
  const href = resolveHref(b.buttonHref, site);
  const button = b.buttonLabel && href ? <Button href={href}>{b.buttonLabel}</Button> : null;
  const href2 = resolveHref(b.secondaryHref, site);
  const button2 = b.secondaryLabel && href2 ? <Button href={href2} variant="dark" className="btn--ghost">{b.secondaryLabel}</Button> : null;

  if (b.kind === 'home') {
    if (b.layout === 'product' && b.slides?.length > 0) {
      return <ProductHero slides={b.slides} interval={b.interval} site={site} />;
    }
    if (b.rotation && b.slides?.length > 1) {
      return <HeroCarousel slides={b.slides} interval={b.interval} site={site} />;
    }
    return (
      <section id="accueil" className="hero hero-home">
        <img className="hero-bg nv-hero-img" src={b.image} alt={b.imageAlt} style={{ objectPosition: b.imagePosition }} />
        <div className="hero-shade" />
        <div className="hero-home-body">
          <span className="rule nv-line" />
          <h1 className="nv-in nv-i1">{b.title}</h1>
          {b.text && <p className="tagline nv-in nv-i2">{b.text}</p>}
          {(button || button2) && <div className="hero-buttons nv-in nv-i3">{button}{button2}</div>}
        </div>
      </section>
    );
  }
  return (
    <PageHero
      active={ACTIVE[slug]}
      label={b.label}
      title={b.title}
      text={b.text}
      image={b.image || '/assets/foret.jpg'}
      imageAlt={b.imageAlt}
      position={b.imagePosition}
      minHeight={Number(b.height) || 520}
      images={b.rotation ? b.slides : undefined}
      interval={b.interval}
    >
      {button}
    </PageHero>
  );
}

/* ───────── Texte et image ───────── */
function Split({ b }) {
  const { site } = useSite();
  const ps = paras(b.paragraphs);
  const bordered = b.paragraphStyle === 'bordered';

  if (!b.image) {
    return (
      <section className={sectionClass(b)}>
        <div className="wrap split">
          <div className="stack" style={{ gap: 22 }}>
            {b.label && <span className="eyebrow nv-r">{b.label}</span>}
            {b.title && <h2 className="h2 nv-r">{b.title}</h2>}
          </div>
          <div className="stack nv-r" style={{ gap: 28 }}>
            {ps.map((p, i) => (<p key={i} className={bordered ? 'bordered-left' : 'p'}>{p}</p>))}
            <div><Cta b={b} site={site} /></div>
          </div>
        </div>
      </section>
    );
  }

  const picture =
    b.frame === 'gold' ? (
      <div className="gold-frame nv-r">
        <div className="gold-frame-inner nv-u" style={{ aspectRatio: b.ratio }}>
          <img src={b.image} alt={b.imageAlt} style={{ objectPosition: b.imagePosition }} loading="lazy" />
        </div>
      </div>
    ) : (
      <Frame src={b.image} alt={b.imageAlt} ratio={b.ratio} position={b.imagePosition} />
    );

  const copy = (
    <div className="stack" style={{ gap: 24 }}>
      {b.label && <span className="eyebrow nv-r">{b.label}</span>}
      {b.title && <h2 className="h2 nv-r">{b.title}</h2>}
      {ps.map((p, i) => (<p key={i} className={bordered ? 'bordered-left nv-r' : 'p nv-r'}>{p}</p>))}
      {b.signature && <p className="signature nv-r">{b.signature}</p>}
      {b.facts?.length > 0 && (
        <div className="facts">
          {b.facts.map((f, i) => (
            <div className={`fact nv-r${stagger(i)}`} key={i}><strong>{f.title}</strong><span>{f.text}</span></div>
          ))}
        </div>
      )}
      {b.buttonLabel && <div className="nv-r" style={{ marginTop: 8 }}><Cta b={b} site={site} /></div>}
    </div>
  );

  return (
    <section className={sectionClass(b)}>
      <div className="wrap split">
        {b.imageSide === 'right' ? (<>{copy}{picture}</>) : (<>{picture}{copy}</>)}
      </div>
    </section>
  );
}

/* ───────── Grille ───────── */
function Grid({ b }) {
  const { site } = useSite();
  const items = b.items || [];
  const Icon = (it, size, color) => {
    const C = icons[it.icon];
    return C ? <C size={size} color={color} /> : null;
  };
  const gap = b.style === 'pillars' ? 40 : 56;

  let body = null;
  if (b.style === 'pillars') {
    body = (
      <div className="pillars">
        {items.map((it, i) => (
          <div className={`pillar nv-r${stagger(i)}`} key={i}>
            {Icon(it, 30)}
            <h3 className="h3">{it.title}</h3>
            {it.text && <p>{it.text}</p>}
          </div>
        ))}
      </div>
    );
  } else if (b.style === 'tiles') {
    body = (
      <div className="tiles">
        {items.map((it, i) => (
          <div className={`tile nv-r${stagger(i)}`} key={i}>
            {Icon(it, 34, '#C9A55A')}
            <h3 className="h3">{it.title}</h3>
            {it.text && <p>{it.text}</p>}
          </div>
        ))}
      </div>
    );
  } else if (b.style === 'values') {
    body = (
      <div className="values">
        {items.map((it, i) =>
          it.number ? (
            <div className={`value nv-r${stagger(i % 3)}`} key={i}>
              <span className="num">{it.number}</span>
              <div><h3>{it.title}</h3>{it.text && <p>{it.text}</p>}</div>
            </div>
          ) : (
            <div className={`value value--block nv-r${stagger(i % 3)}`} key={i}>
              <h3>{it.title}</h3>{it.text && <p>{it.text}</p>}
            </div>
          )
        )}
      </div>
    );
  } else if (b.style === 'steps') {
    body = (
      <div className="cols cols--steps">
        {items.map((it, i) => (
          <div className={`stack nv-r${stagger(i)}`} style={{ gap: 16 }} key={i}>
            {it.number && <span className="numeral">{it.number}</span>}
            <h3 className="h3" style={{ fontSize: 30 }}>{it.title}</h3>
            {it.text && <p className="p p--sm">{it.text}</p>}
          </div>
        ))}
      </div>
    );
  } else if (b.style === 'cards') {
    body = (
      <div className="cols cols--4">
        {items.map((it, i) => {
          const href = resolveHref(it.href, site) || '/boutique/';
          const inner = (
            <>
              {it.image ? <Frame src={it.image} alt={it.imageAlt} ratio="3 / 4" zoom /> : <Photo ratio="3 / 4" caption={it.title} />}
              <h3 className="h3">{it.title}</h3>
              <span className="more">Découvrir</span>
            </>
          );
          return href.startsWith('/') ? (
            <Link key={i} href={href} className={`range-card nv-r${stagger(i)}`}>{inner}</Link>
          ) : (
            <a key={i} href={href} className={`range-card nv-r${stagger(i)}`} target="_blank" rel="noopener noreferrer">{inner}</a>
          );
        })}
      </div>
    );
  } else {
    body = (
      <div className="cols">
        {items.map((it, i) => (
          <div className={`topline nv-r${stagger(i)}`} key={i}>
            <h3>{it.title}</h3>
            {it.text && <p>{it.text}</p>}
          </div>
        ))}
      </div>
    );
  }

  return (
    <section className={sectionClass(b)}>
      <div className="wrap stack" style={{ gap }}>
        <SectionTitle label={b.label} title={b.title} />
        {b.intro && (
          <p className="lead nv-r" style={{ maxWidth: 720, fontSize: 'clamp(24px, 2.8vw, 34px)' }}>{b.intro}</p>
        )}
        {body}
        <CenterButton b={b} site={site} />
      </div>
    </section>
  );
}

/* ───────── Texte centré, citation, mots, appel ───────── */
function TextBlock({ b }) {
  const { site } = useSite();
  return (
    <section className={sectionClass(b)}>
      <div className="stack center" style={{ maxWidth: 980, margin: '0 auto', gap: 28 }}>
        {b.label && <span className="eyebrow nv-r">{b.label}</span>}
        {b.title && (
          <h2 className="h2 nv-r" style={b.size === 'large' ? { fontSize: 'clamp(40px, 5vw, 68px)', lineHeight: 1.05 } : undefined}>{b.title}</h2>
        )}
        {paras(b.paragraphs).map((p, i) => (<p key={i} className="p nv-r" style={{ lineHeight: 1.9, maxWidth: 720 }}>{p}</p>))}
        {b.rule && <span className="rule nv-l" style={{ marginTop: 8 }} />}
        {b.buttonLabel && <div className="nv-r"><Cta b={b} site={site} /></div>}
      </div>
    </section>
  );
}

function Quote({ b }) {
  const { site } = useSite();
  return (
    <section className={sectionClass(b)}>
      <div className="stack center" style={{ maxWidth: 860, margin: '0 auto', gap: 24 }}>
        <p className="quote nv-r">{b.text}</p>
        {b.reference && <span className="reference">{b.reference}</span>}
        {b.buttonLabel && <div className="nv-r" style={{ marginTop: 16 }}><Cta b={b} site={site} /></div>}
      </div>
    </section>
  );
}

function Tags({ b }) {
  return (
    <section className={sectionClass(b)}>
      <div className="stack center" style={{ maxWidth: 1100, margin: '0 auto', gap: 28 }}>
        {b.label && <span className="eyebrow nv-r">{b.label}</span>}
        {b.title && <h2 className="h2 nv-r">{b.title}</h2>}
        {b.text && <p className="p nv-r" style={{ maxWidth: 640 }}>{b.text}</p>}
        <div className="reach">
          {(b.items || []).map((it, i) => (<span className={`nv-r${stagger(i)}`} key={i}>{it.text}</span>))}
        </div>
      </div>
    </section>
  );
}

function CtaBlock({ b }) {
  const { site } = useSite();
  return (
    <section className={sectionClass(b)} style={{ paddingBlock: 'clamp(72px, 9vw, 110px)' }}>
      <div className="stack center" style={{ maxWidth: 860, margin: '0 auto', gap: 22 }}>
        <h2 className="h2 nv-r" style={{ fontSize: 'clamp(32px, 3.6vw, 46px)', lineHeight: 1.15 }}>{b.title}</h2>
        {b.text && <p className="p p--sm nv-r" style={{ maxWidth: 600 }}>{b.text}</p>}
        {b.buttonLabel && <div className="nv-r" style={{ marginTop: 8 }}><Cta b={b} site={site} /></div>}
      </div>
    </section>
  );
}

/* ───────── Vidéo ───────── */
function VideoBlock({ b }) {
  const src = safeMedia(b.videoUrl);
  if (!src) return null;
  return (
    <section className={sectionClass(b)}>
      <div className="wrap stack" style={{ gap: 40 }}>
        <SectionTitle label={b.label} title={b.title} />
        <div className="nv-r" style={{ maxWidth: 1000, margin: '0 auto', width: '100%' }}>
          <video src={src} poster={b.poster || undefined} controls playsInline preload="metadata" style={{ width: '100%', display: 'block', background: '#000' }} />
          {b.caption && <p className="p p--xs" style={{ marginTop: 14, textAlign: 'center', color: 'var(--text-soft)' }}>{b.caption}</p>}
        </div>
      </div>
    </section>
  );
}

/* ───────── Bandeau de réassurance ───────── */
const TRUST_ICON = { truck: IconTruck, shield: IconShield, chat: IconChat, leaf: IconLeaf2, doc: IconDoc, lock: IconLock, pin: IconPin, mail: IconMail };

function Trust({ b }) {
  return (
    <section className={`trust ${sectionClass(b).replace('section', 'trust-section')}`}>
      <ul className="wrap trust-list">
        {(b.items || []).map((it, i) => {
          const I = TRUST_ICON[it.icon] || IconShield;
          return (
            <li key={i} className={`trust-item nv-r${stagger(i)}`}>
              <span className="trust-icon"><I size={26} /></span>
              <span className="trust-copy"><strong>{it.title}</strong>{it.text && <small>{it.text}</small>}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ───────── Produits de la boutique ───────── */
const foldText = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

function ProductsBlock({ b }) {
  const { site } = useSite();
  const shop = useShop();
  const limit = Math.max(1, Number(b.limit) || 4);
  const list = (shop?.products || [])
    .filter((p) => p.status !== 'hidden' && (!b.gamme || foldText(p.category) === foldText(b.gamme)))
    .sort((a, c) => (a.status === 'available' ? 0 : 1) - (c.status === 'available' ? 0 : 1))
    .slice(0, limit);
  if (!list.length) return null;
  return (
    <section className={sectionClass(b)}>
      <div className="wrap stack" style={{ gap: 44 }}>
        <SectionTitle label={b.label} title={b.title} />
        {b.intro && <p className="p p--sm nv-r" style={{ textAlign: 'center', maxWidth: 640, margin: '-16px auto 0' }}>{b.intro}</p>}
        <div className="shop-grid">
          {list.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
        <CenterButton b={b} site={site} />
      </div>
    </section>
  );
}
/* ───────── Contact ───────── */
// La mise en page est dans components/contact/ContactPage.js.
// Si aucun bandeau d'ouverture ne précède le bloc, il affiche son propre en-tête et son bandeau titre.
function ContactBlock({ b, standalone }) {
  return <ContactPage b={b} standalone={standalone} />;
}

const RENDERERS = {
  hero: Hero, split: Split, grid: Grid, text: TextBlock, quote: Quote, tags: Tags, cta: CtaBlock,
  video: VideoBlock, trust: Trust, products: ProductsBlock, contact: ContactBlock,
};
// Police propre à une section : on redéfinit les variables de police pour ce bloc seulement.
// Sans choix particulier, aucune enveloppe n'est ajoutée.
function FontScope({ titleFont, textFont, children }) {
  const hasTitle = Boolean(titleFont && TITLE_FONTS[titleFont]);
  const hasText = Boolean(textFont && TEXT_FONTS[textFont]);
  useEffect(() => {
    if (hasTitle) loadFont('title', titleFont);
    if (hasText) loadFont('text', textFont);
  }, [hasTitle, hasText, titleFont, textFont]);
  if (!hasTitle && !hasText) return children;
  const style = {};
  if (hasTitle) style['--serif'] = titleFamily(titleFont);
  if (hasText) style['--sans'] = textFamily(textFont);
  return <div className="font-scope" style={style}>{children}</div>;
}

export function BlockList({ blocks, slug }) {
  const hasHero = blocks.some((x) => x.type === 'hero');
  return (
    <>
      {blocks.map((b) => {
        const Component = RENDERERS[b.type];
        if (!Component) return null;
        return (
          <FontScope key={b.id} titleFont={b.titleFont} textFont={b.textFont}>
            <Component b={b} slug={slug} standalone={!hasHero} />
          </FontScope>
        );
      })}
    </>
  );
}