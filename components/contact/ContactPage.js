'use client';

import Link from 'next/link';
import { ContactForm } from '../Forms';
import { useSite } from '../SiteProvider';
import { hasWhatsapp, whatsappLink } from '@/lib/site';

// Icônes au trait, décoratives.
const I = ({ children, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const icons = {
  home: <I><path d="M4 11l8-7 8 7" /><path d="M6 10v9h12v-9" /></I>,
  chat: <I><path d="M5 5h14v10H10l-4 4v-4H5z" /></I>,
  mail: <I><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></I>,
  pin: <I><path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z" /><circle cx="12" cy="11" r="2" /></I>,
  phone: <I><path d="M6 4h4l1 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 1v4a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-2z" /></I>,
  arrow: <I size={22}><path d="M5 12h14M13 6l6 6-6 6" /></I>,
  life: <I><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M6.3 6.3l3.6 3.6M14.1 14.1l3.6 3.6M17.7 6.3l-3.6 3.6M9.9 14.1l-3.6 3.6" /></I>,
  leaf: <I><path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z" /><path d="M5 19l8-8" /></I>,
  bag: <I><path d="M5 8h14l-1.2 11H6.2z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></I>,
  book: <I><path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z" /><path d="M12 6v13.5" /></I>,
  truck: <I><path d="M3 7h11v9H3z" /><path d="M14 10h4l3 3v3h-7z" /><circle cx="7" cy="17" r="1.6" /><circle cx="17" cy="17" r="1.6" /></I>,
  users: <I><circle cx="9" cy="9" r="3" /><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" /><path d="M16 6a3 3 0 0 1 0 6M18 14c2 .6 3 2.2 3 5" /></I>,
  help: <I><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7" /><circle cx="12" cy="17" r=".6" /></I>,
  clock: <I><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></I>,
  info: <I><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><circle cx="12" cy="8" r=".6" /></I>,
  shield: <I><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /></I>,
  video: <I><rect x="3" y="6" width="12" height="12" rx="2" /><path d="M15 10l6-3v10l-6-3" /></I>,
};

const HELP = [
  ['leaf', 'Conseil sur un produit', "Un conseiller vous écoute et vous oriente vers la solution adaptée à votre besoin."],
  ['bag', 'Passer une commande', 'Disponibilité, prix et livraison sont confirmés avec un conseiller avant toute commande.'],
  ['book', 'Composition et origine', "Pour chacun de nos produits, nous affichons sa composition complète et son origine de fabrication."],
  ['truck', 'Livraison', "Livraison à domicile à Abidjan, expédition dans toute la Côte d'Ivoire et au-delà : Gabon, Congo, Togo, Mali, Mayotte et France."],
  ['users', 'Devenir distributeur', 'Vous souhaitez distribuer nos produits ? Présentez-vous, un conseiller reviendra vers vous.'],
  ['help', 'Autre demande', 'Une question sur nos produits, notre maison ou notre façon de travailler ? Écrivez-nous simplement.'],
];

const GOOD_TO_KNOW = [
  ['shield', 'Un conseil adapté à vous', "Parlez-nous de votre situation, de vos résultats d'analyses ou du traitement que vous suivez : votre conseiller vous oriente vers le produit qui vous correspond."],
  ['info', 'Confidentialité', 'Vos informations servent exclusivement à vous répondre et restent strictement confidentielles.'],
  ['bag', 'Commande et paiement', 'La disponibilité, la livraison et le paiement sont confirmés avec un conseiller avant toute commande.'],
];

function Card({ icon, title, children, className = '' }) {
  return (
    <section className={`ct-card ${className}`}>
      <header className="ct-card-head">
        <span className="ct-icon">{icons[icon]}</span>
        <h3>{title}</h3>
      </header>
      <div className="ct-card-body">{children}</div>
    </section>
  );
}

function SectionHead({ icon, title, text }) {
  return (
    <div className="ct-sec-head">
      <span className="ct-icon ct-icon--lg">{icons[icon]}</span>
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}

// Page Contact : mise en page « cartes » (introduction, coordonnées, bannière WhatsApp, aide, bon à savoir).
// Le formulaire occupe la colonne de droite et reste visible pendant le défilement.
export default function ContactPage({ b, standalone }) {
  const { site } = useSite();
  const wa = whatsappLink(site, "Bonjour Nature et Vie, j'ai une question.");
  const waExternal = wa.startsWith('http');
  const meet = site.meetUrl;

  return (
    <>
      {standalone && (
        <>
          <nav className="ct-crumbs wrap" aria-label="Fil d'Ariane">
            <Link href="/" className="ct-icon ct-icon--sm" aria-label="Accueil">{icons.home}</Link>
            <Link href="/">Nature et Vie</Link>
            <span aria-hidden="true">•</span>
            <span aria-current="page">Contact</span>
          </nav>
          <section className="ct-hero">
            <div className="wrap">
              <span className="eyebrow nv-in nv-i1">{site.city}, {site.country}</span>
              <h1 className="nv-in nv-i2">Nous sommes à votre écoute.</h1>
              <p className="nv-in nv-i3">Un conseiller vous répond avec clarté.</p>
            </div>
          </section>
        </>
      )}

      <section className="ct-body">
        <div className="wrap ct-layout">
          <div className="ct-intro nv-r">
            <Card icon="chat" title="Entrer en contact">
              <p>{b.lead}</p>
              <p>Écrivez-nous sur WhatsApp, par e-mail ou avec le formulaire : le canal que vous préférez.</p>
            </Card>
          </div>

          <aside className="ct-side">
            <section className="ct-solid nv-r">
              {site.email && (
                <div className="ct-solid-row">
                  <span className="ct-label">{icons.mail} E-mail</span>
                  <a href={`mailto:${site.email}`} className="ct-solid-big">{site.email}</a>
                </div>
              )}
              <div className="ct-solid-row">
                <span className="ct-label">{icons.phone} WhatsApp</span>
                {hasWhatsapp(site) ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="ct-solid-big">{site.whatsappDisplay}</a>
                ) : (
                  <span className="ct-solid-big">{site.whatsappDisplay}</span>
                )}
              </div>
              <div className="ct-solid-row">
                <span className="ct-label">{icons.pin} Adresse</span>
                <strong>{site.legalName}</strong>
                <span>{site.address}</span>
                <span>{site.city}, {site.country}</span>
                {site.hours && <span>{site.hours}</span>}
              </div>
            </section>

            <section className="ct-card ct-form-card nv-r nv-o1" id="formulaire">
              <header className="ct-card-head">
                <span className="ct-icon">{icons.mail}</span>
                <h3>Écrivez-nous</h3>
              </header>
              <div className="ct-card-body">
                <ContactForm bare />
              </div>
            </section>
          </aside>

          <div className="ct-rest">
            {waExternal ? (
              <a className="ct-banner nv-r" href={wa} target="_blank" rel="noopener noreferrer">
                <span className="ct-banner-icon">{icons.phone}</span>
                <span className="ct-banner-text">
                  <strong>Réponses rapides sur WhatsApp</strong>
                  <span>Écrivez-nous directement et échangez avec un conseiller, sans formalités.</span>
                </span>
                <span className="ct-banner-arrow">{icons.arrow}</span>
              </a>
            ) : (
              <a className="ct-banner nv-r" href="#formulaire">
                <span className="ct-banner-icon">{icons.mail}</span>
                <span className="ct-banner-text">
                  <strong>Écrivez-nous</strong>
                  <span>Laissez votre message avec le formulaire, un conseiller vous répond.</span>
                </span>
                <span className="ct-banner-arrow">{icons.arrow}</span>
              </a>
            )}

            <SectionHead icon="life" title="Comment pouvons-nous vous aider ?" />
            <div className="ct-grid">
              {HELP.map(([icon, title, text], i) => (
                <Card key={title} icon={icon} title={title} className={`nv-r${i % 2 ? ' nv-o1' : ''}`}>
                  <p>{text}</p>
                </Card>
              ))}
            </div>

            <Card icon="clock" title="Comment nous joindre" className="ct-ways nv-r">
              <div className="ct-tiles">
                <div className="ct-tile">
                  <span className="ct-label">WhatsApp</span>
                  <strong>Échange direct avec un conseiller</strong>
                </div>
                <div className="ct-tile">
                  <span className="ct-label">E-mail</span>
                  <strong>Une réponse détaillée, à votre rythme</strong>
                </div>
                <div className="ct-tile">
                  <span className="ct-label">Visio</span>
                  <strong>Rendez-vous privé sur Google Meet</strong>
                  {meet && <a href={meet} target="_blank" rel="noopener noreferrer" className="ct-tile-link">Réserver un créneau</a>}
                </div>
              </div>
              <p className="ct-note">Sans réponse de notre part ? Relancez-nous : un message de plus n'est jamais de trop.</p>
            </Card>

            <SectionHead icon="shield" title="Bon à savoir" text="Pour votre sécurité et votre confiance." />
            <div className="ct-grid ct-grid--3">
              {GOOD_TO_KNOW.map(([icon, title, text], i) => (
                <Card key={title} icon={icon} title={title} className={`nv-r${i ? ` nv-o${i}` : ''}`}>
                  <p>{text}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
