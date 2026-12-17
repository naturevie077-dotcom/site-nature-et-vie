'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { formatPrice, isBuyable, isPriceOnRequest, productUrl } from '@/lib/catalog';
import { useShop } from './ShopProvider';

const HOVER_DELAY = 1800; // le survol prolongé ouvre l'aperçu après ~2 secondes

export function Visual({ product }) {
  return product.image ? (
    <img className={`pcard-img${product.packshot ? ' pcard-img--pack' : ''}`} src={product.image} alt={product.name} loading="lazy" />
  ) : (
    <span className="pcard-logo"><img src="/assets/logo.png" alt={product.name} /></span>
  );
}

// Carte produit unique pour toute la boutique et la page « Nos gammes » :
// une seule présentation partout. `onPreview` (facultatif) active l'aperçu au survol prolongé.
export default function ProductCard({ product, onPreview }) {
  const shop = useShop();
  const timer = useRef(null);
  const node = useRef(null);
  const soon = product.status === 'soon';
  const stop = () => { clearTimeout(timer.current); timer.current = null; };

  const start = () => {
    if (soon || !onPreview || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    stop();
    timer.current = setTimeout(() => {
      const r = node.current?.getBoundingClientRect();
      onPreview(product, r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null);
    }, HOVER_DELAY);
  };
  useEffect(() => stop, []);

  const body = (
    <>
      <div className="pcard-media">
        <Visual product={product} />
        {soon && <span className="pcard-soon">Prochainement</span>}
        {product.promo && <span className="pcard-badge--promo">-{product.promo.percentOff}%</span>}
      </div>
      <div className="pcard-body">
        <span className="pcard-cat">{product.category}</span>
        <h3 className="pcard-name">{product.name}</h3>
        {product.details.length > 0 && (
          <ul className="pcard-details">
            {product.details.slice(0, 5).map((d, i) => (<li key={i}>{d}</li>))}
          </ul>
        )}
        {soon && <p className="pcard-details pcard-details--soon">{product.tagline}</p>}
        {product.price != null && (
          <div className="pcard-price">
            <span className="pcard-rule" aria-hidden="true" />
            <span>
              {product.promo && <span className="price-old">{formatPrice(product.listPrice)} FCFA</span>}
              <strong>{formatPrice(product.price)}</strong> FCFA{product.unit ? <small> · {product.unit}</small> : null}
            </span>
          </div>
        )}
        {isPriceOnRequest(product) && (
          <div className="pcard-price">
            <span className="pcard-rule" aria-hidden="true" />
            <span className="pcard-ask">Prix sur demande{product.unit ? <small> · {product.unit}</small> : null}</span>
          </div>
        )}
      </div>
    </>
  );

  if (soon) return <article className="pcard pcard--soon">{body}</article>;
  return (
    <article ref={node} className="pcard" onMouseEnter={start} onMouseLeave={stop} onFocus={stop}>
      <Link href={productUrl(product)} className="pcard-link" onClick={stop}>{body}</Link>
      {isBuyable(product) && shop && (
        <button type="button" className="pcard-add" onClick={() => { stop(); shop.add(product.id); }} aria-label={`Ajouter ${product.name} au panier`}>
          Ajouter au panier
        </button>
      )}
    </article>
  );
}
