'use client';

import Link from 'next/link';
import { formatPrice, isPriceOnRequest, productUrl } from '@/lib/catalog';
import { useShop } from '../shop/ShopProvider';
import { TabHeart } from './appIcons';

export function FavButton({ product, className = '' }) {
  const shop = useShop();
  if (!shop) return null;
  const on = shop.isFav(product.id);
  return (
    <button
      type="button"
      className={`app-fav${on ? ' is-on' : ''} ${className}`}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); shop.toggleFav(product.id); }}
      aria-pressed={on}
      aria-label={on ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
    >
      <TabHeart size={22} outline={!on} />
    </button>
  );
}

// Carte produit de la version application : photo, cœur, gamme, nom, prix.
export default function AppCard({ product }) {
  const soon = product.status === 'soon';
  const body = (
    <>
      <span className={`app-card-media${product.packshot ? ' is-pack' : ''}`}>
        {product.image ? <img src={product.image} alt="" loading="lazy" /> : <img className="app-card-logo" src="/assets/logo.png" alt="" />}
        {soon && <span className="app-card-soon">Bientôt</span>}
        {product.promo && <span className="app-card-promo">-{product.promo.percentOff}%</span>}
      </span>
      <span className="app-card-body">
        <span className="app-card-cat">{product.category}</span>
        <span className="app-card-name">{product.name}</span>
        {product.price != null && <span className="app-card-price">{formatPrice(product.price)} FCFA</span>}
        {isPriceOnRequest(product) && <span className="app-card-price app-card-price--ask">Prix sur demande</span>}
      </span>
    </>
  );
  return (
    <article className="app-card">
      {soon ? <div className="app-card-link">{body}</div> : <Link href={productUrl(product)} className="app-card-link" aria-label={product.name}>{body}</Link>}
      <FavButton product={product} />
    </article>
  );
}
