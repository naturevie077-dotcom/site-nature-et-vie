'use client';

import { useCallback, useEffect, useState } from 'react';
import { FIELD } from '@/lib/blocks';
import { formatPrice, normalizeProduct, staticProducts } from '@/lib/catalog';
import { getSupabase } from '@/lib/supabase';
import { Field } from './fields';

const { t, ta, img, sel, bool, list } = FIELD;

const CATEGORIES = ['Compléments alimentaires', 'Tisanes', 'Cafés nutritifs', 'Solutions innovantes'];
const STATUS = [['available', 'Disponible à la vente'], ['soon', 'Prochainement'], ['hidden', 'Masqué (invisible sur le site)']];
const STATUS_LABEL = { available: ['Disponible', 'ad-badge--ok'], soon: ['Prochainement', 'ad-badge--warn'], hidden: ['Masqué', ''] };
const SAVE_ERROR = { ok: false, text: 'Enregistrement refusé. Vérifiez que l’adresse du produit est unique, puis reconnectez-vous si le problème continue.' };

const slugify = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const PROMO_TYPES = [['', 'Aucune promotion'], ['percent', 'Remise en pourcentage'], ['amount', 'Remise en montant fixe (FCFA)']];
const toLocal = (iso) => (iso ? new Date(new Date(iso).getTime() - new Date(iso).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '');
const fromLocal = (v) => (v ? new Date(v).toISOString() : null);

// Base de données -> formulaire
const toForm = (r) => ({
  id: r.id,
  slug: r.slug || '',
  name: r.name || '',
  category: r.category || '',
  tagline: r.tagline || '',
  details: (r.details || []).map((text) => ({ text })),
  description: r.description || '',
  composition: (r.composition || []).map((c) => ({ title: c.title || '', text: c.text || '' })),
  usage: r.usage || '',
  cautions: (r.cautions || []).map((text) => ({ text })),
  gallery: (r.gallery || []).map((url) => ({ url })),
  image: r.image_url ?? r.image ?? '',
  packshot: r.packshot === true,
  origin: r.origin || '',
  price: r.price ? String(r.price) : '',
  promoType: r.promo_type || '',
  promoValue: r.promo_value != null ? String(r.promo_value) : '',
  promoLabel: r.promo_label || '',
  promoEndsAt: toLocal(r.promo_ends_at),
  unit: r.unit || '',
  status: r.status || 'soon',
  stock: r.stock == null ? '' : String(r.stock),
  position: r.position ?? 0,
});

// Formulaire -> ligne de base (après le même nettoyage que sur le site)
function toRow(f) {
  const p = normalizeProduct({
    slug: f.slug, name: f.name, category: f.category, tagline: f.tagline,
    details: f.details.map((d) => d.text), description: f.description,
    composition: f.composition, usage: f.usage, cautions: f.cautions.map((c) => c.text),
    gallery: f.gallery.map((g) => g.url), image: f.image, packshot: f.packshot, origin: f.origin,
    price: f.price === '' ? null : Number(String(f.price).replace(/\s/g, '')), unit: f.unit, status: f.status,
    promoType: f.promoType, promoValue: f.promoValue === '' ? null : Number(f.promoValue), promoLabel: f.promoLabel, promoEndsAt: fromLocal(f.promoEndsAt),
  });
  if (!p) return null;
  const stock = f.stock === '' ? null : Math.max(0, Math.trunc(Number(f.stock)) || 0);
  return {
    slug: p.slug, name: p.name, category: p.category, tagline: p.tagline, details: p.details,
    description: p.description, composition: p.composition, usage: p.usage, cautions: p.cautions,
    gallery: p.gallery, packshot: p.packshot, origin: p.origin, price: p.listPrice, unit: p.unit,
    image_url: p.image || null, status: p.status, stock,
    position: Number.isFinite(Number(f.position)) ? Math.trunc(Number(f.position)) : 0,
    promo_type: p.promo ? p.promo.type : null,
    promo_value: p.promo ? p.promo.value : null,
    promo_label: p.promo ? (p.promo.label || null) : null,
    promo_ends_at: p.promo ? (p.promo.endsAt || null) : null,
  };
}

const blank = (position) => ({
  slug: '', name: '', category: CATEGORIES[0], tagline: '', details: [], description: '', composition: [], usage: '',
  cautions: [], gallery: [], image: '', packshot: false, origin: '', price: '', promoType: '', promoValue: '', promoLabel: '', promoEndsAt: '',
  unit: '', status: 'soon', stock: '', position,
});

export default function ProductsPanel() {
  const [products, setProducts] = useState(null);
  const [edit, setEdit] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const sb = await getSupabase();
    const { data, error } = await sb.from('products').select('*').order('position', { ascending: true }).order('created_at', { ascending: true });
    if (error) {
      setProducts([]);
      setMsg({ ok: false, text: 'La table des produits n’est pas encore créée dans Supabase. Exécutez le fichier supabase/shop.sql (voir ADMIN.md).' });
      return;
    }
    setProducts(data || []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const categories = [...new Set([...CATEGORIES, ...(products || []).map((p) => p.category).filter(Boolean), edit?.category].filter(Boolean))];
  const fields = [
    t('name', 'Nom du produit'),
    t('slug', 'Adresse de la fiche (lettres minuscules, chiffres, tirets)'),
    sel('category', 'Gamme (détermine la page « Nos gammes » où il apparaît)', categories.map((c) => [c, c])),
    t('tagline', 'Phrase sous le nom'),
    img('image', 'Photo principale'),
    bool('packshot', 'Photo sur fond blanc (le blanc se fond dans la page)'),
    list('gallery', 'Photos supplémentaires de la fiche (6 maximum)', [img('url', 'Photo')], 'url', 6),
    list('details', 'Lignes affichées sur la carte (5 maximum)', [t('text', 'Ligne')], 'text', 5),
    ta('description', 'Description de la fiche produit', { rows: 8 }),
    list('composition', 'Composition détaillée', [t('title', 'Titre (ex. Plantes)'), ta('text', 'Ingrédients', { rows: 3 })], 'title', 8),
    t('usage', 'Mode d’emploi'),
    list('cautions', 'Précautions d’emploi', [t('text', 'Précaution')], 'text', 8),
    t('origin', 'Origine de fabrication'),
    t('price', 'Prix en FCFA (chiffres seulement ; vide = « prix sur demande »)'),
    sel('promoType', 'Promotion', PROMO_TYPES),
    t('promoValue', 'Valeur de la remise (pourcentage, ou montant en FCFA selon le choix ci-dessus)'),
    t('promoLabel', 'Libellé affiché à côté du prix (facultatif, ex. « Offre de lancement »)'),
    t('unit', 'Conditionnement (ex. la boîte de 15 sachets)'),
    sel('status', 'Statut', STATUS),
    t('stock', 'Stock (facultatif, vide = non suivi)'),
    t('position', 'Ordre d’affichage (1 = en premier)'),
  ];

  const open = (p) => { setSlugTouched(Boolean(p)); setEdit(p ? toForm(p) : blank((products?.length || 0) + 1)); setMsg(null); };
  const change = (key, v) => {
    setEdit((e) => {
      const next = { ...e, [key]: v };
      if (key === 'name' && !slugTouched && !e.id) next.slug = slugify(v);
      return next;
    });
    if (key === 'slug') setSlugTouched(true);
  };

  async function save() {
    setMsg(null);
    if (!edit.name.trim()) return setMsg({ ok: false, text: 'Le nom du produit est obligatoire.' });
    const row = toRow({ ...edit, slug: edit.slug || slugify(edit.name) });
    if (!row) return setMsg({ ok: false, text: 'L’adresse de la fiche est invalide (lettres minuscules, chiffres et tirets).' });
    setBusy(true);
    const sb = await getSupabase();
    const { error } = edit.id ? await sb.from('products').update(row).eq('id', edit.id) : await sb.from('products').insert(row);
    setBusy(false);
    if (error) return setMsg(SAVE_ERROR);
    setEdit(null);
    setMsg({ ok: true, text: 'Produit enregistré : il est à jour sur le site.' });
    load();
  }

  async function remove(p) {
    if (!window.confirm(`Supprimer définitivement « ${p.name} » ?`)) return;
    const sb = await getSupabase();
    const { error } = await sb.from('products').delete().eq('id', p.id);
    if (error) setMsg(SAVE_ERROR);
    load();
  }

  async function importCurrent() {
    if (!window.confirm(`Importer les ${staticProducts.length} produits actuels du site dans la boutique ? Vous pourrez ensuite les modifier.`)) return;
    setBusy(true);
    const rows = staticProducts
      .map((p, i) => { const r = toRow(toForm(p)); return r ? { ...r, position: i + 1 } : null; })
      .filter(Boolean);
    const sb = await getSupabase();
    const { error } = await sb.from('products').insert(rows);
    setBusy(false);
    setMsg(error ? SAVE_ERROR : { ok: true, text: 'Produits importés.' });
    load();
  }

  return (
    <div>
      <div className="ad-head">
        <h2>Boutique · produits</h2>
        {!edit && <button className="ad-btn ad-btn--primary" onClick={() => open(null)}>+ Nouveau produit</button>}
      </div>
      <p className="ad-muted">Ajoutez, modifiez ou masquez vos produits. Ils apparaissent aussitôt dans la boutique et dans la page « Nos gammes » (selon leur gamme), sans toucher au code.</p>
      {msg && <p className={msg.ok ? 'ad-ok' : 'ad-error'} role="status">{msg.text}</p>}

      {edit ? (
        <div className="ad-card">
          <h3>{edit.id ? 'Modifier le produit' : 'Nouveau produit'}</h3>
          {fields.map((f) => (<Field key={f.key} field={f} value={edit[f.key]} onChange={(v) => change(f.key, v)} />))}
          <label className="ad-field">Fin de la promotion (facultatif — vide = tant qu’elle n’est pas retirée)
            <input type="datetime-local" value={edit.promoEndsAt} onChange={(e) => change('promoEndsAt', e.target.value)} />
          </label>
          <div className="ad-row">
            <button className="ad-btn ad-btn--primary" onClick={save} disabled={busy}>Enregistrer</button>
            <button className="ad-btn" onClick={() => { setEdit(null); setMsg(null); }}>Annuler</button>
          </div>
        </div>
      ) : products === null ? <p className="ad-muted">Chargement…</p> : products.length === 0 ? (
        <div className="ad-card">
          <p>Aucun produit n’est encore géré depuis l’administration : le site affiche pour l’instant ses produits d’origine.</p>
          <p className="ad-muted">Cliquez sur « Importer » pour les reprendre ici ({staticProducts.map((p) => p.name).join(', ')}). Important : dès qu’un produit est enregistré ici, la boutique n’affiche plus que les produits de cette liste.</p>
          <button className="ad-btn ad-btn--primary" onClick={importCurrent} disabled={busy}>Importer les produits actuels</button>
        </div>
      ) : (
        <div className="ad-list-rows">
          {products.map((p) => {
            const [label, cls] = STATUS_LABEL[p.status] || ['', ''];
            return (
              <div className="ad-row-card" key={p.id}>
                {p.image_url ? <img src={p.image_url} alt="" /> : <div className="ad-noimg">Sans photo</div>}
                <div className="ad-row-main">
                  <strong>{p.name}</strong>
                  <span className={`ad-badge ${cls}`}>{label}</span>
                  {p.promo_type && <span className="ad-badge ad-badge--ok">Promotion</span>}
                  <small className="ad-muted">{p.category}{p.price ? ` · ${formatPrice(p.price)} FCFA` : ' · prix sur demande'}{p.stock != null ? ` · stock ${p.stock}` : ''}</small>
                </div>
                <div className="ad-row">
                  <button className="ad-btn" onClick={() => open(p)}>Modifier</button>
                  <button className="ad-btn ad-btn--danger" onClick={() => remove(p)}>Supprimer</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
