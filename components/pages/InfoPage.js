'use client';

import Link from 'next/link';
import { phoneText, whatsappLink } from '@/lib/site';
import { AppTitle } from '../app/AppChrome';
import { IcChevron, IcWhatsapp } from '../app/appIcons';
import { useContent, useSite } from '../SiteProvider';

// Remplace {{societe}}, {{rccm}}, {{adresse}}, {{email}}, {{telephone}}, {{site}} par les informations de la maison.
function fill(text, site) {
  const vars = {
    societe: site.legalName,
    rccm: site.rccm,
    adresse: [site.address, site.city, site.country].filter(Boolean).join(', '),
    email: site.email || 'notre formulaire de contact',
    telephone: phoneText(site) || 'notre numéro WhatsApp',
    site: 'www.naturetvie.com',
  };
  return String(text || '').replace(/\{\{(\w+)\}\}/g, (m, k) => vars[k] ?? m);
}

// Texte simple : lignes vides = paragraphes ; lignes commençant par « - » = liste.
function Prose({ text, site }) {
  const blocks = fill(text, site).split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((block, i) => {
    const lines = block.split('\n');
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return <ul key={i}>{lines.map((l, k) => (<li key={k}>{l.trim().slice(2)}</li>))}</ul>;
    }
    return <p key={i}>{lines.map((l, k) => (<span key={k}>{k > 0 && <br />}{l}</span>))}</p>;
  });
}

// Pages d'aide et pages légales : même présentation, textes modifiables dans l'administration.
export default function InfoPage({ slug }) {
  const c = useContent(slug);
  const { site } = useSite();

  const wa = whatsappLink(site, 'Bonjour Nature et Vie, j’ai une question.');
  const waProps = wa.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const help = slug === 'faq' || slug === 'livraison';

  return (
    <>
    {/* Version application (téléphone et tablette) : grand titre, questions en cartes qui s'ouvrent, contact en bas */}
    <main className="app-only app-info">
      <AppTitle back title={c.title} sub={c.intro ? fill(c.intro, site) : ''} />
      <section className="app-sec app-sec--tight">
        {c.items ? (
          <div className="app-faq">
            {c.items.map((it, i) => (
              <details key={i} className="app-faq-item">
                <summary><span>{it.question}</span><i aria-hidden="true" /></summary>
                <div className="app-prose"><Prose text={it.answer} site={site} /></div>
              </details>
            ))}
          </div>
        ) : (
          <div className="app-info-secs">
            {(c.sections || []).map((s, i) => (
              <section key={i} className="app-info-card">
                <h2>{s.heading}</h2>
                <div className="app-prose"><Prose text={s.text} site={site} /></div>
              </section>
            ))}
            {c.updated && <p className="app-info-updated">Dernière mise à jour : {c.updated}</p>}
          </div>
        )}
      </section>
      {help && (
        <section className="app-sec">
          <a className="app-wa-card" href={wa} {...waProps}>
            <IcWhatsapp size={34} />
            <span><strong>{c.items ? 'Une autre question ?' : 'Une question sur votre livraison ?'}</strong><small>Un conseiller vous répond sur WhatsApp</small></span>
            <IcChevron />
          </a>
        </section>
      )}
    </main>
    <main className="desk-only">
      <section className="shop-head">
        <div className="wrap">
          <nav className="shop-crumbs" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">{c.title}</span>
          </nav>
          <h1 className="nv-in nv-i1">{c.title}</h1>
          {c.intro && <p className="nv-in nv-i2">{fill(c.intro, site)}</p>}
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 'clamp(40px, 5vw, 72px) clamp(64px, 8vw, 110px)' }}>
        <div className="wrap info">
          {c.items ? (
            <div className="faq">
              {c.items.map((it, i) => (
                <details key={i} className="faq-item">
                  <summary>{it.question}</summary>
                  <div><Prose text={it.answer} site={site} /></div>
                </details>
              ))}
              <p className="faq-more">Vous ne trouvez pas votre réponse ? <Link href="/contact/">Écrivez-nous</Link>.</p>
            </div>
          ) : (
            <>
              {(c.sections || []).map((s, i) => (
                <section key={i} className="info-sec">
                  <h2>{s.heading}</h2>
                  <Prose text={s.text} site={site} />
                </section>
              ))}
              {c.updated && <p className="info-updated">Dernière mise à jour : {c.updated}</p>}
            </>
          )}
        </div>
      </section>
    </main>
    </>
  );
}
