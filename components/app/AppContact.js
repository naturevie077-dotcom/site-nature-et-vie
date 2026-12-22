'use client';

import Link from 'next/link';
import { hasPhone, helpLinks, legalLinks, maisonLinks, phoneLink, phoneText, whatsappLink } from '@/lib/site';
import { SOCIAL_ICONS } from '../icons';
import { useSite } from '../SiteProvider';
import { openCookieSettings } from '@/lib/consent';
import { AppTitle } from './AppChrome';
import { IcChevron, IcClock, IcDoc, IcMail, IcPhone, IcPin, IcVideo, IcWhatsapp } from './appIcons';

const SOCIALS = [['facebook', 'Facebook'], ['tiktok', 'TikTok'], ['instagram', 'Instagram'], ['youtube', 'YouTube']];

function RowItem({ href, icon, label, value, external }) {
  const inner = (
    <>
      <span className="app-row-icon">{icon}</span>
      <span className="app-row-text">{label && <small>{label}</small>}<span>{value}</span></span>
      {href && <IcChevron />}
    </>
  );
  if (!href) return <div className="app-row">{inner}</div>;
  if (href.startsWith('/')) return <Link href={href} className="app-row">{inner}</Link>;
  return <a href={href} className="app-row" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>;
}

// Contact, version application : WhatsApp en premier, coordonnées en liste, réseaux, puis les pages d'aide.
export default function AppContact() {
  const { site } = useSite();
  const wa = whatsappLink(site, 'Bonjour Nature et Vie, j’aimerais être conseillé(e).');
  const socials = SOCIALS.filter(([k]) => site.social?.[k]);
  const pages = [
    helpLinks.find((l) => l.href === '/livraison/'),
    helpLinks.find((l) => l.href === '/faq/'),
    helpLinks.find((l) => l.href === '/compte/'),
    ...maisonLinks,
  ].filter(Boolean);

  return (
    <main className="app-only app-contact">
      <AppTitle title="Contact" sub="Un conseiller vous répond et vous accompagne." />
      <section className="app-sec app-sec--tight">
        <a className="app-wa-card" href={wa} {...(wa.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <IcWhatsapp size={34} />
          <span><strong>Écrire sur WhatsApp</strong>{site.whatsappDisplay && <small>{site.whatsappDisplay}</small>}</span>
          <IcChevron />
        </a>

        <div className="app-list">
          {hasPhone(site) && <RowItem href={phoneLink(site)} icon={<IcPhone />} label="Téléphone" value={phoneText(site)} />}
          {site.email && <RowItem href={`mailto:${site.email}`} icon={<IcMail />} label="E-mail" value={site.email} />}
          {site.meetUrl && <RowItem href={site.meetUrl} external icon={<IcVideo />} label="Rendez-vous en visio" value="Choisir un créneau" />}
          {(site.address || site.city) && <RowItem icon={<IcPin />} label="Adresse" value={[[site.address, site.city].filter(Boolean).join(', '), site.country].filter(Boolean).join(' · ')} />}
          {site.hours && <RowItem icon={<IcClock />} label="Horaires" value={site.hours} />}
        </div>
      </section>

      {socials.length > 0 && (
        <section className="app-sec">
          <div className="app-sec-head"><h2>Suivez-nous</h2></div>
          <div className="app-socials">
            {socials.map(([k, label]) => (
              <a key={k} href={site.social[k]} target="_blank" rel="noopener noreferrer">{SOCIAL_ICONS[k]}<span>{label}</span></a>
            ))}
          </div>
        </section>
      )}

      <section className="app-sec">
        <div className="app-list">
          {pages.map((l) => (<RowItem key={l.href} href={l.href} icon={<IcDoc />} value={l.label} />))}
        </div>
      </section>

      <section className="app-sec app-legal">
        <nav aria-label="Informations légales">
          {legalLinks.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
          <button type="button" onClick={openCookieSettings}>Gérer mes cookies</button>
        </nav>
        <p>© {site.year} {site.legalName}{site.rccm ? ` · RCCM ${site.rccm}` : ''}</p>
      </section>
    </main>
  );
}
