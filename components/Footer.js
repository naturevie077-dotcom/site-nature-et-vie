'use client';

import Link from 'next/link';
import { openCookieSettings } from '@/lib/consent';
import { GAMMES, hasPhone, helpLinks, legalLinks, maisonLinks, phoneLink, phoneText, socialLink, whatsappLink } from '@/lib/site';
import { IconPhone, IconWhatsapp, SOCIAL_ICONS } from './icons';
import { useSite } from './SiteProvider';

const LEAVES = [
  { left: '6%', size: 26, delay: '0s', dur: '16s' },
  { left: '19%', size: 18, delay: '-6s', dur: '20s' },
  { left: '38%', size: 30, delay: '-11s', dur: '18s' },
  { left: '57%', size: 20, delay: '-3s', dur: '22s' },
  { left: '74%', size: 28, delay: '-9s', dur: '17s' },
  { left: '90%', size: 22, delay: '-14s', dur: '21s' },
];

// Feuilles qui flottent doucement (décor, masqué aux lecteurs d'écran).
function Leaves() {
  return (
    <div className="footer-leaves" aria-hidden="true">
      {LEAVES.map((l, i) => (
        <svg key={i} viewBox="0 0 24 24" style={{ left: l.left, width: l.size, height: l.size, animationDelay: l.delay, animationDuration: l.dur }}>
          <path d="M20 3C10 3 4 8 4 15c0 2 .8 3.7 2 5 1-5 4-9 9-11-4 3-6.500 6.500-7.500 11.500C15 20 20 14 20 3z" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

const SOCIAL = [['Facebook', 'facebook'], ['TikTok', 'tiktok'], ['Instagram', 'instagram'], ['YouTube', 'youtube']];

// Pied de page de toutes les pages : marque, boutique, aide, contact, pages légales.
export default function Footer() {
  const { site } = useSite();
  const wa = whatsappLink(site, 'Bonjour Nature et Vie, j’ai une question.');

  return (
    <footer id="contact" className="footer-full footer-nature">
      <Leaves />
      <div className="footer-wordmark" aria-hidden="true">Nature <em>et</em> Vie</div>
      <div className="wrap stack" style={{ gap: 48 }}>
        <div className="footer-cols">
          <div className="footer-col footer-col--brand">
            <Link href="/" className="logo" aria-label="Nature et Vie — accueil"><img src="/assets/logo-clair.png" alt="Nature et Vie" /></Link>
            <span className="sig">{site.tagline}</span>
            <div className="footer-social">
              {SOCIAL.map(([label, key]) => {
                const url = socialLink(site, key);
                return url.startsWith('http') ? (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>{SOCIAL_ICONS[key]}</a>
                ) : (
                  <Link key={key} href={url} aria-label={label} title={label}>{SOCIAL_ICONS[key]}</Link>
                );
              })}
            </div>
          </div>

          <nav className="footer-col" aria-label="Boutique">
            <h2>Boutique</h2>
            {GAMMES.map((g) => (<Link key={g.slug} href={`/boutique/?gamme=${g.slug}`}>{g.label}</Link>))}
            <Link href="/boutique/">Tous les produits</Link>
          </nav>

          <nav className="footer-col" aria-label="La maison">
            <h2>La maison</h2>
            {maisonLinks.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
          </nav>

          <nav className="footer-col" aria-label="Aide">
            <h2>Aide</h2>
            {helpLinks.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
          </nav>

          <div className="footer-col">
            <h2>Nous joindre</h2>
            <span>{site.address}, {site.city}</span>
            <span>{site.country}</span>
            <div className="footer-contact">
              {hasPhone(site) && <a href={phoneLink(site)}><IconPhone size={16} /> {phoneText(site)}</a>}
              <a href={wa} {...(wa.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><IconWhatsapp size={16} /> WhatsApp</a>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            </div>
            {site.hours && <span>{site.hours}</span>}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>© {site.year} {site.legalName} · RCCM {site.rccm}</span>
            <nav aria-label="Informations légales">
              {legalLinks.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
              <button type="button" onClick={openCookieSettings}>Gérer mes cookies</button>
            </nav>
          </div>
          {site.disclaimer && <span className="footer-disclaimer">{site.disclaimer}</span>}
        </div>
      </div>
    </footer>
  );
}
