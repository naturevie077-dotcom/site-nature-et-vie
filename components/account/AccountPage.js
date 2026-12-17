'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { formatPrice } from '@/lib/catalog';
import { getCustomerSupabase, supabaseConfigured } from '@/lib/supabase';
import { useHumanCheck } from '../HumanCheck';

const STATUS = { new: 'Envoyée', confirmed: 'Confirmée', delivered: 'Livrée', cancelled: 'Annulée' };
const MIN_PASSWORD = 12;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function authMessage(err) {
  const m = String(err?.message || '').toLowerCase();
  if (m.includes('invalid login')) return 'E-mail ou mot de passe incorrect.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'Un compte existe déjà avec cet e-mail. Connectez-vous.';
  if (m.includes('email not confirmed')) return 'Confirmez d’abord votre adresse e-mail grâce au message que nous vous avons envoyé.';
  if (m.includes('rate limit') || m.includes('too many')) return 'Trop de tentatives. Patientez quelques minutes puis réessayez.';
  if (m.includes('password')) return `Mot de passe refusé : ${MIN_PASSWORD} caractères minimum, avec lettres et chiffres.`;
  return 'Une erreur est survenue. Réessayez dans un instant.';
}

/* ───────── Visiteur non connecté ───────── */
function SignedOut({ sb, onRecovery, recovery }) {
  const [mode, setMode] = useState('login'); // login | signup | forgot
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const human = useHumanCheck();
  const [pwd, setPwd] = useState('');

  const field = (e) => e.currentTarget.elements; // le gestionnaire est sur le <form> lui-même

  async function login(e) {
    e.preventDefault();
    setMsg(null);
    const f = field(e);
    setBusy(true);
    const { error } = await sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value });
    setBusy(false);
    if (error) setMsg({ ok: false, text: authMessage(error) });
  }

  async function signup(e) {
    e.preventDefault();
    setMsg(null);
    const f = field(e);
    const email = f.email.value.trim();
    if (!EMAIL_RE.test(email)) return setMsg({ ok: false, text: "L'adresse e-mail ne semble pas valide." });
    if (f.password.value.length < MIN_PASSWORD) return setMsg({ ok: false, text: `Le mot de passe doit contenir au moins ${MIN_PASSWORD} caractères.` });
    if (f.password.value !== f.confirm.value) return setMsg({ ok: false, text: 'Les deux mots de passe ne sont pas identiques.' });
    if (!f.terms.checked) return setMsg({ ok: false, text: 'Veuillez accepter la politique de confidentialité.' });
    const bad = human.check();
    if (bad) return setMsg({ ok: false, text: bad });
    setBusy(true);
    const { data, error } = await sb.auth.signUp({
      email,
      password: f.password.value,
      options: { data: { full_name: f.name.value.trim().slice(0, 120) }, emailRedirectTo: `${window.location.origin}/compte/` },
    });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: authMessage(error) });
    if (!data.session) setMsg({ ok: true, text: 'Compte créé. Un message de confirmation vient d’être envoyé à votre adresse e-mail : cliquez sur le lien pour activer votre compte.' });
  }

  async function forgot(e) {
    e.preventDefault();
    setMsg(null);
    const email = field(e).email.value.trim();
    if (!EMAIL_RE.test(email)) return setMsg({ ok: false, text: "L'adresse e-mail ne semble pas valide." });
    const bad = human.check();
    if (bad) return setMsg({ ok: false, text: bad });
    setBusy(true);
    await sb.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/compte/` });
    setBusy(false);
    // Même réponse que l'adresse existe ou non : on ne révèle pas quels comptes existent.
    setMsg({ ok: true, text: 'Si un compte existe avec cette adresse, un message de réinitialisation vient de partir.' });
  }

  async function newPassword(e) {
    e.preventDefault();
    setMsg(null);
    const f = field(e);
    if (f.password.value.length < MIN_PASSWORD) return setMsg({ ok: false, text: `Le mot de passe doit contenir au moins ${MIN_PASSWORD} caractères.` });
    if (f.password.value !== f.confirm.value) return setMsg({ ok: false, text: 'Les deux mots de passe ne sont pas identiques.' });
    setBusy(true);
    const { error } = await sb.auth.updateUser({ password: f.password.value });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: authMessage(error) });
    onRecovery();
  }

  if (recovery) {
    return (
      <form className="ac-card" onSubmit={newPassword}>
        <h2>Choisir un nouveau mot de passe</h2>
        <div className="field"><label htmlFor="np">Nouveau mot de passe</label><input id="np" name="password" type="password" autoComplete="new-password" minLength={MIN_PASSWORD} required /></div>
        <div className="field"><label htmlFor="np2">Confirmer le mot de passe</label><input id="np2" name="confirm" type="password" autoComplete="new-password" minLength={MIN_PASSWORD} required /></div>
        {msg && <p className={msg.ok ? 'ac-ok' : 'ac-error'} role="status">{msg.text}</p>}
        <button className="btn btn--solid" disabled={busy}>Enregistrer</button>
      </form>
    );
  }

  return (
    <div className="ac-card">
      <div className="ac-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'is-active' : ''} onClick={() => { setMode('login'); setMsg(null); }}>Connexion</button>
        <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'is-active' : ''} onClick={() => { setMode('signup'); setMsg(null); }}>Créer un compte</button>
      </div>

      {mode === 'login' && (
        <form onSubmit={login}>
          <div className="field"><label htmlFor="li-email">Adresse e-mail</label><input id="li-email" name="email" type="email" autoComplete="email" required /></div>
          <div className="field"><label htmlFor="li-pwd">Mot de passe</label><input id="li-pwd" name="password" type="password" autoComplete="current-password" required /></div>
          {msg && <p className={msg.ok ? 'ac-ok' : 'ac-error'} role="status">{msg.text}</p>}
          <button className="btn btn--solid" disabled={busy}>{busy ? 'Connexion…' : 'Me connecter'}</button>
          <button type="button" className="ac-link" onClick={() => { setMode('forgot'); setMsg(null); }}>Mot de passe oublié ?</button>
        </form>
      )}

      {mode === 'signup' && (
        <form onSubmit={signup}>
          <p className="ac-intro">Le compte est facultatif : vous pouvez commander sans. Il vous permet de retrouver vos commandes et d’être livré plus vite.</p>
          <div className="field"><label htmlFor="su-name">Nom et prénom</label><input id="su-name" name="name" autoComplete="name" maxLength={120} required /></div>
          <div className="field"><label htmlFor="su-email">Adresse e-mail</label><input id="su-email" name="email" type="email" autoComplete="email" required /></div>
          <div className="field">
            <label htmlFor="su-pwd">Mot de passe ({MIN_PASSWORD} caractères minimum)</label>
            <input id="su-pwd" name="password" type="password" autoComplete="new-password" minLength={MIN_PASSWORD} value={pwd} onChange={(e) => setPwd(e.target.value)} required />
          </div>
          <div className="field"><label htmlFor="su-pwd2">Confirmer le mot de passe</label><input id="su-pwd2" name="confirm" type="password" autoComplete="new-password" minLength={MIN_PASSWORD} required /></div>
          {human.field}
          <label className="co-check"><input type="checkbox" name="terms" /><span>J’accepte la <Link href="/confidentialite/" target="_blank">politique de confidentialité</Link>.</span></label>
          {msg && <p className={msg.ok ? 'ac-ok' : 'ac-error'} role="status">{msg.text}</p>}
          <button className="btn btn--solid" disabled={busy}>{busy ? 'Création…' : 'Créer mon compte'}</button>
        </form>
      )}

      {mode === 'forgot' && (
        <form onSubmit={forgot}>
          <h2>Mot de passe oublié</h2>
          <div className="field"><label htmlFor="fg-email">Adresse e-mail</label><input id="fg-email" name="email" type="email" autoComplete="email" required /></div>
          {human.field}
          {msg && <p className={msg.ok ? 'ac-ok' : 'ac-error'} role="status">{msg.text}</p>}
          <button className="btn btn--solid" disabled={busy}>Recevoir le lien</button>
          <button type="button" className="ac-link" onClick={() => { setMode('login'); setMsg(null); }}>Retour à la connexion</button>
        </form>
      )}
    </div>
  );
}

/* ───────── Compte connecté ───────── */
function SignedIn({ sb, user }) {
  const [profile, setProfile] = useState({ full_name: '', phone: '', city: 'Abidjan', address: '' });
  const [orders, setOrders] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let off = false;
    (async () => {
      const { data: p } = await sb.from('profiles').select('full_name, phone, city, address').eq('user_id', user.id).maybeSingle();
      const { data: o } = await sb.from('orders').select('ref, created_at, total, status, items').eq('user_id', user.id).order('created_at', { ascending: false }).limit(30);
      if (off) return;
      setProfile({
        full_name: p?.full_name || user.user_metadata?.full_name || '',
        phone: p?.phone || '',
        city: p?.city || 'Abidjan',
        address: p?.address || '',
      });
      setOrders(o || []);
    })();
    return () => { off = true; };
  }, [sb, user]);

  const set = (k) => (e) => setProfile((p) => ({ ...p, [k]: e.target.value }));

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const { error } = await sb.from('profiles').upsert({
      user_id: user.id,
      full_name: profile.full_name.trim().slice(0, 120),
      phone: profile.phone.trim().slice(0, 40),
      city: profile.city.trim().slice(0, 80),
      address: profile.address.trim().slice(0, 300),
    });
    setBusy(false);
    setMsg(error ? { ok: false, text: 'Enregistrement impossible pour le moment.' } : { ok: true, text: 'Vos informations sont enregistrées.' });
  }

  return (
    <div className="ac-grid">
      <form className="ac-card" onSubmit={save}>
        <h2>Mes informations</h2>
        <p className="ac-intro">Connecté avec {user.email}. Ces informations préremplissent vos commandes.</p>
        <div className="field"><label htmlFor="pf-name">Nom et prénom</label><input id="pf-name" value={profile.full_name} onChange={set('full_name')} maxLength={120} autoComplete="name" /></div>
        <div className="field"><label htmlFor="pf-phone">Téléphone WhatsApp</label><input id="pf-phone" type="tel" value={profile.phone} onChange={set('phone')} maxLength={40} autoComplete="tel" /></div>
        <div className="form-row">
          <div className="field"><label htmlFor="pf-city">Ville</label><input id="pf-city" value={profile.city} onChange={set('city')} maxLength={80} autoComplete="address-level2" /></div>
          <div className="field"><label htmlFor="pf-addr">Quartier et repère</label><input id="pf-addr" value={profile.address} onChange={set('address')} maxLength={300} autoComplete="street-address" /></div>
        </div>
        {msg && <p className={msg.ok ? 'ac-ok' : 'ac-error'} role="status">{msg.text}</p>}
        <div className="ac-actions">
          <button className="btn btn--solid" disabled={busy}>Enregistrer</button>
          <button type="button" className="btn btn--dark" onClick={() => sb.auth.signOut()}>Me déconnecter</button>
        </div>
      </form>

      <section className="ac-card">
        <h2>Mes commandes</h2>
        {orders === null ? <p className="ac-intro">Chargement…</p> : orders.length === 0 ? (
          <>
            <p className="ac-intro">Vous n’avez pas encore de commande.</p>
            <Link href="/boutique/" className="btn btn--dark btn--sm">Découvrir la boutique</Link>
          </>
        ) : (
          <ul className="ac-orders">
            {orders.map((o) => (
              <li key={o.ref}>
                <div><strong>{o.ref}</strong><small>{new Date(o.created_at).toLocaleDateString('fr-FR')}</small></div>
                <div>
                  <span className={`ac-status ac-status--${o.status}`}>{STATUS[o.status] || o.status}</span>
                  <strong>{formatPrice(o.total)} FCFA</strong>
                </div>
                <p>{(o.items || []).map((i) => `${i.qty} × ${i.name}`).join(', ')}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

// Compte client : facultatif pour acheter, utile pour retrouver ses commandes.
export default function AccountPage() {
  const [sb, setSb] = useState(null);
  const [user, setUser] = useState(undefined); // undefined = chargement
  const [recovery, setRecovery] = useState(false);

  const init = useCallback(async () => {
    const client = await getCustomerSupabase();
    setSb(client);
    const { data } = await client.auth.getSession();
    setUser(data.session?.user ?? null);
    client.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') setRecovery(true);
      setUser(session?.user ?? null);
    });
  }, []);

  useEffect(() => { if (supabaseConfigured) init(); else setUser(null); }, [init]);

  if (!supabaseConfigured) {
    return (
      <div className="ac-card">
        <h2>Comptes clients bientôt disponibles</h2>
        <p className="ac-intro">Vous pouvez dès maintenant commander sans compte.</p>
        <Link href="/boutique/" className="btn btn--solid">Découvrir la boutique</Link>
      </div>
    );
  }
  if (user === undefined || !sb) return <p className="p" style={{ textAlign: 'center' }}>Chargement…</p>;
  if (user && !recovery) return <SignedIn sb={sb} user={user} />;
  return <SignedOut sb={sb} recovery={recovery && Boolean(user)} onRecovery={() => setRecovery(false)} />;
}
