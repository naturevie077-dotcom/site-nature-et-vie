'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { formatPrice, isBuyable, isPriceOnRequest, orderMessage, productUrl, searchProducts } from '@/lib/catalog';
import { GAMMES, gammeSlug, whatsappLink } from '@/lib/site';
import { useSite } from '../SiteProvider';
import ProductCard, { Visual } from './ProductCard';
import { useShop } from './ShopProvider';

// Aperçu élargi, ouvert par un survol prolongé (ordinateur uniquement).
function QuickView({ product, anchor, onClose }) {
  const shop = useShop();
  const { site } = useSite();
  const buyable = isBuyable(product);
  const wa = whatsappLink(site, orderMessage([{ product, qty: 1 }]));
  const waProps = wa.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="qv-root">
      <div className="qv-backdrop" onClick={onClose} />
      <div
        className="qv"
        role="dialog"
        aria-modal="true"
        aria-label={`Aperçu de ${product.name}`}
        onMouseLeave={onClose}
        style={
          anchor
            ? {
                // Centré sur le produit survolé, sans jamais sortir de l'écran.
                left: `clamp(calc(min(380px, 46vw) + 12px), ${Math.round(anchor.x)}px, calc(100vw - min(380px, 46vw) - 12px))`,
                top: `clamp(40vh, ${Math.round(anchor.y)}px, 60vh)`,
              }
            : undefined
        }
      >
        <button type="button" className="qv-close" onClick={onClose} aria-label="Fermer l'aperçu">×</button>
        <div className="qv-media"><Visual product={product} /></div>
        <div className="qv-body">
          <span className="pcard-cat">{product.category}</span>
          <h3 className="qv-name">{product.name}</h3>
          {product.tagline && <p className="qv-tagline">{product.tagline}</p>}
          {product.price != null && (
            <p className="qv-price">
              {product.promo && <span className="price-old">{formatPrice(product.listPrice)} FCFA</span>}
              <strong>{formatPrice(product.price)}</strong> FCFA{product.unit ? <small> · {product.unit}</small> : null}
            </p>
          )}
          {isPriceOnRequest(product) && <p className="qv-price">Prix communiqué par un conseiller{product.unit ? <small> · {product.unit}</small> : null}</p>}
          {product.details.length > 0 && (
            <ul className="qv-list">
              {product.details.map((d, i) => (<li key={i}>{d}</li>))}
            </ul>
          )}
          {product.origin && <p className="qv-origin">{product.origin}</p>}
          <div className="qv-actions">
            <Link href={productUrl(product)} className="btn btn--solid btn--sm" onClick={onClose}>Voir la fiche</Link>
            {buyable && (
              <button type="button" className="btn btn--dark btn--sm" onClick={() => { shop.add(product.id); onClose(); }}>Ajouter au panier</button>
            )}
            <a className="qv-wa" href={wa} {...waProps}>Commander sur WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  );
}

const SORTS = [
  ['pertinence', 'Pertinence'],
  ['prix-asc', 'Prix croissant'],
  ['prix-desc', 'Prix décroissant'],
  ['nom', 'Nom (A à Z)'],
];
const priceOf = (p) => (p.price == null ? Number.POSITIVE_INFINITY : p.price);

// Catalogue : filtres par gamme, recherche (?q=) et tri. La gamme se choisit aussi par l'adresse (?gamme=tisanes).
export default function ShopGrid() {
  const { products } = useShop();
  const params = useSearchParams();
  const gamme = params.get('gamme') || '';
  const q = (params.get('q') || '').trim();
  const [sort, setSort] = useState('pertinence');
  const [preview, setPreview] = useState(null); // { product, anchor }

  const visible = useMemo(() => products.filter((p) => p.status !== 'hidden'), [products]);

  // Gammes proposées : celles de la maison, puis les éventuelles gammes ajoutées dans l'administration.
  const filters = useMemo(() => {
    const known = GAMMES.map((g) => ({ slug: g.slug, label: g.label }));
    const extra = [...new Set(visible.map((p) => p.category).filter(Boolean))]
      .filter((c) => !known.some((k) => k.slug === gammeSlug(c)))
      .map((c) => ({ slug: gammeSlug(c), label: c }));
    return [...known, ...extra].filter((f) => visible.some((p) => gammeSlug(p.category) === f.slug));
  }, [visible]);

  const shown = useMemo(() => {
    let list = q ? searchProducts(visible, q) : visible;
    if (gamme) list = list.filter((p) => gammeSlug(p.category) === gamme);
    const sorted = [...list];
    if (sort === 'prix-asc') sorted.sort((a, b) => priceOf(a) - priceOf(b));
    else if (sort === 'prix-desc') sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    else if (sort === 'nom') sorted.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    else if (!q) sorted.sort((a, b) => (a.status === 'available' ? 0 : 1) - (b.status === 'available' ? 0 : 1));
    return sorted;
  }, [visible, q, gamme, sort]);

  const current = filters.find((f) => f.slug === gamme);
  const href = (slug) => (slug ? `/boutique/?gamme=${slug}` : '/boutique/');

  return (
    <div className="stack" style={{ gap: 32 }}>
      <div className="shop-bar">
        <div className="shop-filters" role="group" aria-label="Filtrer par gamme">
          <Link href="/boutique/" className={`shop-filter${!gamme ? ' is-active' : ''}`} aria-current={!gamme ? 'true' : undefined}>Tous les produits</Link>
          {filters.map((f) => (
            <Link key={f.slug} href={href(f.slug)} className={`shop-filter${f.slug === gamme ? ' is-active' : ''}`} aria-current={f.slug === gamme ? 'true' : undefined}>{f.label}</Link>
          ))}
        </div>
        <label className="shop-sort">
          <span>Trier par</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORTS.map(([v, l]) => (<option key={v} value={v}>{l}</option>))}
          </select>
        </label>
      </div>

      <p className="shop-count" role="status" aria-live="polite">
        {q ? <>Résultats pour « {q} » : </> : current ? <>{current.label} : </> : null}
        {shown.length} produit{shown.length > 1 ? 's' : ''}
        {(q || gamme) && <Link href="/boutique/" className="shop-reset">Tout afficher</Link>}
      </p>

      {shown.length === 0 ? (
        <div className="shop-empty">
          <p>Aucun produit ne correspond à votre recherche.</p>
          <Link href="/boutique/" className="btn btn--dark btn--sm">Voir tous les produits</Link>
        </div>
      ) : (
        <div className="shop-grid">
          {shown.map((p) => (<ProductCard key={p.id} product={p} onPreview={(product, anchor) => setPreview({ product, anchor })} />))}
        </div>
      )}
      {preview && <QuickView product={preview.product} anchor={preview.anchor} onClose={() => setPreview(null)} />}
    </div>
  );
}