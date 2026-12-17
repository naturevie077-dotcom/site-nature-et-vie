'use client';

import { useEffect, useState } from 'react';
import { CONTENT_PAGES, cleanContent, contentKey } from '@/lib/pageContent';
import { getSupabase } from '@/lib/supabase';
import { Field } from './fields';

// Édition des pages à mise en page fixe (Votre santé, Distribution) : formulaire généré
// depuis lib/pageContent.js, enregistré dans la table « settings » (lecture publique, écriture admin).
export default function ContentEditor({ slug }) {
  const page = CONTENT_PAGES[slug];
  const [data, setData] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let off = false;
    (async () => {
      const sb = await getSupabase();
      const { data: row } = await sb.from('settings').select('value').eq('key', contentKey(slug)).maybeSingle();
      if (!off) setData(cleanContent(slug, row?.value));
    })();
    return () => { off = true; };
  }, [slug]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  const set = (key, v) => { setData((d) => ({ ...d, [key]: v })); setDirty(true); };

  async function save() {
    if (!window.confirm('Publier cette page ? Les visiteurs verront immédiatement ces modifications.')) return;
    setBusy(true);
    setMsg(null);
    const clean = cleanContent(slug, data);
    const sb = await getSupabase();
    const { error } = await sb.from('settings').upsert({ key: contentKey(slug), value: clean });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: 'Enregistrement refusé (contenu trop volumineux ou session non validée). Reconnectez-vous puis réessayez.' });
    setData(clean);
    setDirty(false);
    setMsg({ ok: true, text: 'Publié : la page est à jour sur le site.' });
  }

  function reset() {
    if (!window.confirm("Revenir au contenu d'origine ? Vos modifications non publiées seront perdues.")) return;
    setData({ ...page.defaults });
    setDirty(true);
  }

  if (!data) return <p className="ad-muted">Chargement…</p>;
  return (
    <div>
      <div className="ad-toolbar">
        <span className={`ad-badge${dirty ? ' ad-badge--warn' : ''}`}>{dirty ? 'Modifications non publiées' : 'À jour'}</span>
        <span className="ad-toolbar-actions">
          <a className="ad-btn" href={`/${slug}/`} target="_blank" rel="noopener noreferrer">Voir la page</a>
          <button className="ad-btn" onClick={reset}>Contenu d’origine</button>
          <button className="ad-btn ad-btn--primary" onClick={save} disabled={busy || !dirty}>Publier</button>
        </span>
      </div>
      {msg && <p className={msg.ok ? 'ad-ok' : 'ad-error'} role="status">{msg.text}</p>}
      <p className="ad-muted">La mise en page de cette page est fixe ; vous modifiez ici tous ses textes, images, cartes et liens.</p>
      <div className="ad-card">
        {page.fields.map((f) => (<Field key={f.key} field={f} value={data[f.key]} onChange={(v) => set(f.key, v)} />))}
      </div>
    </div>
  );
}
