'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { formatPrice, productUrl } from '@/lib/catalog';
import { clip, newOrderRef, orderWhatsappMessage, saveOrder } from '@/lib/orders';
import { getCustomerSupabase, supabaseConfigured } from '@/lib/supabase';
import { hasPhone, phoneLink, phoneText, whatsappLink } from '@/lib/site';
import { useHumanCheck } from '../HumanCheck';
import { IconPhone, IconShield, IconWhatsapp } from '../icons';
import { useSite } from '../SiteProvider';
import { Thumb } from './CartDrawer';
import { useShop } from './ShopProvider';

const EMPTY = { name: '', phone: '', email: '', city: 'Abidjan', address: '', note: '' };

// Page de commande : coordonnées de livraison, vérification, puis envoi de la commande sur WhatsApp.
// Le compte client est facultatif : s'il existe, ses informations préremplissent le formulaire.
export default function Checkout() {
  const { items, total, clear, setQty, remove } = useShop();
  const { site } = useSite();
  const human = useHumanCheck();
  const [form, setForm] = useState(EMPTY);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null); // { ref, wa, saved }
  const [account, setAccount] = useState(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // Préremplissage depuis le compte (s'il y en a un).
  useEffect(() => {
    if (!supabaseConfigured) return;
    let off = false;
    (async () => {
      try {
        const sb = await getCustomerSupabase();
        const { data } = await sb.auth.getSession();
        const user = data?.session?.user;
        if (!user || off) return;
        setAccount(user);
        const { data: p } = await sb.from('profiles').select('full_name, phone, city, address').eq('user_id', user.id).maybeSingle();
        if (off) return;
        setForm((f) => ({
          ...f,
          name: f.name || p?.full_name || '',
          phone: f.phone || p?.phone || '',
          city: p?.city || f.city,
          address: f.address || p?.address || '',
          email: f.email || user.email || '',
        }));
      } catch {
        /* sans compte : le formulaire reste à remplir */
      }
    })();
    return () => { off = true; };
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!items.length) return setError('Votre panier est vide.');
    if (!accepted) return setError('Veuillez accepter les conditions de vente pour continuer.');
    const bad = human.check();
    if (bad) return setError(bad);

    const customer = {
      name: clip(form.name, 120), phone: clip(form.phone, 40), email: clip(form.email, 200),
      city: clip(form.city, 80), address: clip(form.address, 300), note: clip(form.note, 1000),
    };
    if (!customer.name || !customer.phone || !customer.city || !customer.address) return setError('Merci de remplir tous les champs obligatoires.');
    if (customer.phone.replace(/\D/g, '').length < 8) return setError('Le numéro de téléphone semble incomplet.');
    if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email)) return setError("L'adresse e-mail ne semble pas valide.");

    setBusy(true);
    const ref = newOrderRef();
    const snapshot = items.map((l) => ({ product: l.product, qty: l.qty }));
    const result = await saveOrder({ ref, customer, items: snapshot, total });
    const wa = whatsappLink(site, orderWhatsappMessage({ ref, customer, items: snapshot, total }));
    setBusy(false);
    setDone({ ref, wa, saved: result.saved, lines: snapshot, total, customer });
    clear();
    window.scrollTo({ top: 0 });
  }

  /* ───── Étape 2 : commande enregistrée, à envoyer sur WhatsApp ───── */
  if (done) {
    const external = done.wa.startsWith('http');
    return (
      <div className="co-done">
        <span className="co-done-icon"><IconShield size={34} /></span>
        <h1>Dernière étape : envoyez votre commande</h1>
        <p className="co-ref">Commande <strong>{done.ref}</strong></p>
        <p className="p">
          Appuyez sur le bouton ci-dessous : WhatsApp s’ouvre avec votre commande prête à envoyer. Un conseiller la reçoit, confirme la
          disponibilité, le règlement et la livraison, puis vous répond.
        </p>
        <a className="btn btn--solid co-wa" href={done.wa} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <IconWhatsapp size={20} /> Envoyer ma commande sur WhatsApp
        </a>
        {hasPhone(site) && (
          <a className="co-call" href={phoneLink(site)}><IconPhone size={16} /> Ou appelez-nous : {phoneText(site)}</a>
        )}
        <ul className="co-recap">
          {done.lines.map(({ product, qty }) => (
            <li key={product.id}><span>{qty} × {product.name}</span><strong>{formatPrice(product.price * qty)} FCFA</strong></li>
          ))}
          <li className="co-recap-total"><span>Total</span><strong>{formatPrice(done.total)} FCFA</strong></li>
        </ul>
        {!done.saved && supabaseConfigured && (
          <p className="co-note">Votre commande n’a pas pu être enregistrée en ligne, mais elle sera bien prise en compte dès que vous l’envoyez sur WhatsApp.</p>
        )}
        <Link href="/boutique/" className="link-gold">Continuer mes achats</Link>
      </div>
    );
  }

  /* ───── Panier vide ───── */
  if (!items.length) {
    return (
      <div className="co-empty">
        <h1>Votre panier est vide</h1>
        <p className="p">Ajoutez des produits depuis la boutique pour passer commande.</p>
        <Link href="/boutique/" className="btn btn--solid">Découvrir la boutique</Link>
      </div>
    );
  }

  /* ───── Étape 1 : formulaire ───── */
  return (
    <div className="co">
      <form className="co-form" onSubmit={submit} noValidate={false}>
        <h1>Finaliser ma commande</h1>
        {account ? (
          <p className="co-account">Connecté avec {account.email}. <Link href="/compte/">Mon compte</Link></p>
        ) : (
          <p className="co-account">Pas besoin de compte pour commander. <Link href="/compte/">Se connecter ou créer un compte</Link> (facultatif).</p>
        )}

        <fieldset className="co-block">
          <legend>Vos coordonnées</legend>
          <div className="field">
            <label htmlFor="co-name">Nom et prénom *</label>
            <input id="co-name" value={form.name} onChange={set('name')} autoComplete="name" maxLength={120} required />
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="co-phone">Téléphone WhatsApp *</label>
              <input id="co-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" maxLength={40} required />
            </div>
            <div className="field">
              <label htmlFor="co-email">E-mail (facultatif)</label>
              <input id="co-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" maxLength={200} />
            </div>
          </div>
        </fieldset>

        <fieldset className="co-block">
          <legend>Livraison</legend>
          <div className="form-row">
            <div className="field">
              <label htmlFor="co-city">Ville *</label>
              <input id="co-city" value={form.city} onChange={set('city')} autoComplete="address-level2" maxLength={80} required />
            </div>
            <div className="field">
              <label htmlFor="co-address">Quartier et repère *</label>
              <input id="co-address" value={form.address} onChange={set('address')} autoComplete="street-address" maxLength={300} placeholder="Ex. Angré 8e tranche, près de la pharmacie" required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="co-note">Précisions pour la livraison (facultatif)</label>
            <textarea id="co-note" rows={3} value={form.note} onChange={set('note')} maxLength={1000} />
          </div>
          <p className="co-hint">Les délais et les frais de livraison vous sont confirmés par votre conseiller avant l’envoi.</p>
        </fieldset>

        <fieldset className="co-block">
          <legend>Vérification</legend>
          {human.field}
        </fieldset>

        <label className="co-check">
          <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
          <span>J’accepte les <Link href="/cgv/" target="_blank">conditions de vente</Link> et la <Link href="/confidentialite/" target="_blank">politique de confidentialité</Link>.</span>
        </label>

        {error && <p className="co-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn--solid co-submit" disabled={busy}>{busy ? 'Enregistrement…' : 'Valider ma commande'}</button>
        <p className="co-hint">Vous enverrez ensuite votre commande sur WhatsApp à un conseiller : aucun paiement n’est demandé à cette étape.</p>
      </form>

      <aside className="co-summary" aria-label="Récapitulatif de la commande">
        <h2>Votre panier</h2>
        <ul>
          {items.map(({ product, qty }) => (
            <li key={product.id} className="co-line">
              <Link href={productUrl(product)} className="co-thumb"><Thumb product={product} size={64} /></Link>
              <div className="co-line-main">
                <Link href={productUrl(product)}>{product.name}</Link>
                <span>{formatPrice(product.price)} FCFA{product.unit ? ` · ${product.unit}` : ''}</span>
                <div className="qty" role="group" aria-label={`Quantité de ${product.name}`}>
                  <button type="button" onClick={() => setQty(product.id, qty - 1)} aria-label="Retirer un">−</button>
                  <span aria-live="polite">{qty}</span>
                  <button type="button" onClick={() => setQty(product.id, qty + 1)} aria-label="Ajouter un">+</button>
                </div>
              </div>
              <div className="co-line-side">
                <strong>{formatPrice(product.price * qty)} FCFA</strong>
                <button type="button" className="drawer-remove" onClick={() => remove(product.id)}>Retirer</button>
              </div>
            </li>
          ))}
        </ul>
        <div className="co-total"><span>Total des produits</span><strong>{formatPrice(total)} FCFA</strong></div>
        <p className="co-hint">Frais de livraison : confirmés par votre conseiller.</p>
      </aside>
    </div>
  );
}
