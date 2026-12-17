'use client';

import { useEffect, useRef, useState } from 'react';
import { hasWhatsapp, whatsappLink } from '@/lib/site';
import { insertRow, remoteEnabled } from '@/lib/remote';
import { useSite } from './SiteProvider';

// Ouvre WhatsApp avec un message prérempli (aucun envoi côté serveur).
function openWhatsapp(site, message, setStatus) {
  if (!hasWhatsapp(site)) {
    setStatus("L'envoi par WhatsApp sera disponible dès l'activation du numéro de la maison.");
    return;
  }
  window.open(whatsappLink(site, message), '_blank', 'noopener,noreferrer');
  setStatus('WhatsApp s’ouvre avec votre message. Il ne reste qu’à l’envoyer.');
}

const clip = (v, n) => String(v ?? '').slice(0, n).trim();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readForm(form) {
  const d = new FormData(form);
  return {
    name: clip(d.get('nom'), 120),
    email: clip(d.get('email'), 200),
    phone: clip(d.get('tel'), 40),
    city: clip(d.get('ville'), 80),
    subject: clip(d.get('objet'), 80),
    message: clip(d.get('msg'), 2000),
    trap: clip(d.get('website'), 100), // champ piège : invisible pour les visiteurs
  };
}

function plainMessage(v) {
  const lines = ['Bonjour Nature et Vie,', '', `Nom : ${v.name}`];
  if (v.email) lines.push(`E-mail : ${v.email}`);
  if (v.phone) lines.push(`Téléphone : ${v.phone}`);
  if (v.city) lines.push(`Ville : ${v.city}`);
  lines.push(`Objet : ${v.subject}`, '', v.message);
  return lines.join('\n');
}

export function ContactForm({ bare = false }) {
  const { site } = useSite();
  const [status, setStatus] = useState({ text: '', ok: true });
  const [busy, setBusy] = useState(false);
  const shownAt = useRef(Date.now());
  const objetRef = useRef(null);

  // Arrivée depuis la page Distribution : l'objet « Devenir distributeur » est présélectionné.
  useEffect(() => {
    const o = new URLSearchParams(window.location.search).get('objet');
    if (o === 'distributeur' && objetRef.current) objetRef.current.value = 'Devenir distributeur';
  }, []);
  const setText = (text, ok = true) => setStatus({ text, ok });

  function whatsapp(e) {
    const form = e.currentTarget.form;
    if (!form.reportValidity()) return;
    openWhatsapp(site, plainMessage(readForm(form)), (t) => setText(t));
  }

  async function email(e) {
    const form = e.currentTarget.form;
    if (!form.reportValidity()) return;
    const v = readForm(form);
    if (v.trap) return setText('Merci, votre message a bien été reçu.'); // robot : on fait semblant
    if (!v.email && !v.phone) return setText('Indiquez au moins votre e-mail ou votre téléphone pour que nous puissions vous répondre.', false);
    if (v.email && !EMAIL_RE.test(v.email)) return setText("L'adresse e-mail ne semble pas valide.", false);
    if (Date.now() - shownAt.current < 3000) return setText('Un instant, puis réessayez.', false);

    // Sans base de données : on ouvre la messagerie du visiteur avec le message prêt à envoyer.
    if (!remoteEnabled) {
      if (!site.email) return setText("L'envoi par e-mail n'est pas encore disponible. Utilisez WhatsApp.", false);
      const href = `mailto:${site.email}?subject=${encodeURIComponent(`${v.subject} — ${v.name}`)}&body=${encodeURIComponent(plainMessage(v))}`;
      window.location.href = href;
      return setText('Votre messagerie s’ouvre avec le message prêt à envoyer.');
    }

    setBusy(true);
    try {
      await insertRow('contact_messages', {
        name: v.name, email: v.email, phone: v.phone, city: v.city, subject: v.subject, message: v.message,
      });
      form.reset();
      setText('Merci, votre message a bien été envoyé. Nous vous répondons rapidement.');
    } catch (err) {
      setText(
        err.status === 429 || err.status === 400
          ? 'Trop de messages envoyés ou message refusé. Réessayez plus tard ou utilisez WhatsApp.'
          : "L'envoi a échoué. Réessayez, ou utilisez WhatsApp.",
        false
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={`form${bare ? ' form--bare' : ''}`} onSubmit={(e) => e.preventDefault()}>
      {!bare && <h2>Écrivez-nous</h2>}
      <div className="form-row">
        <div className="field">
          <label htmlFor="nom">Nom et prénom</label>
          <input id="nom" name="nom" type="text" autoComplete="name" maxLength={120} required />
        </div>
        <div className="field">
          <label htmlFor="email">Adresse e-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={200} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="tel">Téléphone WhatsApp</label>
          <input id="tel" name="tel" type="tel" autoComplete="tel" maxLength={40} />
        </div>
        <div className="field">
          <label htmlFor="ville">Ville</label>
          <input id="ville" name="ville" type="text" autoComplete="address-level2" maxLength={80} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="objet">Objet</label>
        <select id="objet" name="objet" ref={objetRef} defaultValue="Conseil sur un produit">
          <option>Conseil sur un produit</option>
          <option>Passer une commande</option>
          <option>Devenir distributeur</option>
          <option>Autre demande</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="msg">Votre message</label>
        <textarea id="msg" name="msg" rows={6} maxLength={2000} required />
      </div>
      {/* Champ piège anti-robots : jamais visible, jamais rempli par une vraie personne */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="form-note">
        Indiquez votre e-mail ou votre téléphone pour que nous puissions vous répondre. Vos informations servent
        exclusivement à vous répondre et restent strictement confidentielles.
      </p>
      <div className="form-actions">
        <button type="button" className="btn--form" onClick={email} disabled={busy}>
          {busy ? 'Envoi…' : 'Envoyer par e-mail'}
        </button>
        <button type="button" className="btn--form btn--form-alt" onClick={whatsapp}>Envoyer sur WhatsApp</button>
      </div>
      <p className={`form-status${status.ok ? '' : ' form-status--error'}`} role="status" aria-live="polite">{status.text}</p>
    </form>
  );
}

export function NotifyForm() {
  const { site } = useSite();
  const [status, setStatus] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    const tel = clip(new FormData(e.currentTarget).get('notif'), 40);
    openWhatsapp(
      site,
      `Bonjour Nature et Vie, je souhaite être prévenu(e) de l'ouverture de la boutique en ligne. Mon numéro WhatsApp : ${tel}`,
      setStatus
    );
  }

  return (
    <>
      <form className="notify" onSubmit={onSubmit}>
        <label htmlFor="notif" className="sr-only">Numéro WhatsApp</label>
        <input id="notif" name="notif" type="tel" placeholder="Votre numéro WhatsApp" autoComplete="tel" maxLength={40} required />
        <button type="submit">Me prévenir</button>
      </form>
      <p role="status" aria-live="polite" style={{ margin: 0, fontSize: 13, color: '#e2c98b' }}>{status}</p>
    </>
  );
}
