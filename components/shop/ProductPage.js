'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { formatPrice, isBuyable, isPriceOnRequest, orderMessage } from '@/lib/catalog';
import ProductCard from './ProductCard';
import AppProduct from '../app/AppProduct';
import { whatsappLink } from '@/lib/site';
import { useSite } from '../SiteProvider';
import { useShop } from './ShopProvider';

function Gallery({ product, buyable, qty, onQty, onAdd, wa, waProps, status }) {
  const photos = product.gallery.length ? product.gallery : product.image ? [product.image] : [];
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const mediaRef = useRef(null);
  useEffect(() => setIndex(0), [product.id]);
  const current = photos[index] || '';

  function handleMove(e) {
    const rect = mediaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x: Math.min(100, Math.max(0, x)), y: Math.min(100, Math.max(0, y)) });
  }

  return (
    <div className="pp-gallery">
      <div
        ref={mediaRef}
        className={`pp-media${product.packshot ? ' pp-media--pack' : ''}${zoom ? ' is-zoomed' : ''}`}
        onMouseEnter={() => current && setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={current ? handleMove : undefined}
      >
        {current ? (
          <>
            <img src={current} alt={`${product.name}${photos.length > 1 ? ` — vue ${index + 1} sur ${photos.length}` : ''}`} />
            <span className="pp-loupe" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </span>
            <div className="pp-zoom" style={{ backgroundImage: `url(${current})`, backgroundPosition: `${pos.x}% ${pos.y}%` }} aria-hidden="true" />
          </>
        ) : (
          <span className="pp-logo"><img src="/assets/logo.png" alt={product.name} /></span>
        )}
      </div>
      {photos.length > 1 && (
        <div className="pp-thumbs" role="group" aria-label="Photos du produit">
          {photos.map((src, i) => (
            <button key={src} type="button" className={`pp-thumb${i === index ? ' is-active' : ''}${product.packshot ? ' pp-thumb--pack' : ''}`} onClick={() => setIndex(i)} aria-label={`Voir la photo ${i + 1}`} aria-pressed={i === index}>
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}

      {buyable && (
        <div className="pp-buy">
          <div className="qty qty--lg" role="group" aria-label="Quantité">
            <button type="button" onClick={() => onQty((q) => Math.max(1, q - 1))} aria-label="Retirer un">−</button>
            <span aria-live="polite">{qty}</span>
            <button type="button" onClick={() => onQty((q) => Math.min(20, q + 1))} aria-label="Ajouter un">+</button>
          </div>
          <button type="button" className="btn btn--solid" onClick={onAdd}>Ajouter au panier</button>
        </div>
      )}
      {status === 'soon' && <p className="pp-soon">Ce produit sera bientôt disponible.</p>}
      {status !== 'soon' && (
        <a className={`btn ${buyable ? 'btn--dark' : 'btn--solid'} pp-wa`} href={wa} {...waProps}>
          {buyable ? 'Commander sur WhatsApp' : 'Demander le prix sur WhatsApp'}
        </a>
      )}
    </div>
  );
}

// Fiche produit : une seule page statique, le produit est choisi par l'adresse (?p=nom-du-produit).
// Ainsi un produit ajouté plus tard dans la base apparaît sans reconstruire le site.
export default function ProductPage({ initialSlug }) {
  const { products, add } = useShop();
  const { site } = useSite();
  // Page prérendue : le produit vient de l'adresse (prop). Page de secours : de « ?p=… ».
  // Le slug n'est JAMAIS copié dans un état à partir de la prop : sinon, en passant d'un produit
  // à un autre, la page garderait le premier produit.
  const [querySlug, setQuerySlug] = useState(null);
  const [qty, setQty] = useState(1);
  const slug = initialSlug !== undefined ? initialSlug : querySlug;

  useEffect(() => {
    if (initialSlug !== undefined) return;
    setQuerySlug(new URLSearchParams(window.location.search).get('p') || '');
  }, [initialSlug]);

  // Nouveau produit : quantité remise à 1 et retour en haut de la page.
  useEffect(() => {
    setQty(1);
    window.scrollTo({ top: 0 });
  }, [slug]);

  const product = slug ? products.find((p) => p.slug === slug && p.status !== 'hidden') : null;

  useEffect(() => {
    if (product) document.title = `${product.name} — Nature et Vie`;
  }, [product]);

  const related = products.filter((p) => p.status === 'available' && p.slug !== slug).slice(0, 3);

  let content;
  if (slug === null) {
    content = <p className="p" style={{ textAlign: 'center' }}>Chargement…</p>;
  } else if (!product) {
    content = (
      <div className="stack center" style={{ gap: 22 }}>
        <h1 className="h2">Produit introuvable</h1>
        <Link href="/boutique/" className="btn btn--dark">Retour à la boutique</Link>
      </div>
    );
  } else {
    const buyable = isBuyable(product);
    const onRequest = isPriceOnRequest(product);
    const wa = whatsappLink(site, orderMessage([{ product, qty: buyable ? qty : 1 }]));
    const waProps = wa.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    content = (
      <div className="pp">
        <Gallery
          product={product}
          buyable={buyable}
          qty={qty}
          onQty={setQty}
          onAdd={() => add(product.id, qty)}
          wa={wa}
          waProps={waProps}
          status={product.status}
        />

        <div className="pp-main">
        <div className="pp-info">
          {/* même colonne que les accordéons ci-dessous : l'image reste visible pendant que tout ce bloc défile */}
          <nav className="pp-crumbs" aria-label="Fil d'Ariane">
            <Link href="/boutique/">Boutique</Link><span aria-hidden="true">/</span><span>{product.category}</span>
          </nav>
          <h1 className="pp-name">{product.name}</h1>
          {product.tagline && <p className="pp-tagline">{product.tagline}</p>}

          {product.price != null && (
            <p className="pp-price">
              {product.promo && <span className="price-old">{formatPrice(product.listPrice)} FCFA</span>}
              <strong>{formatPrice(product.price)}</strong> FCFA{product.unit ? <small> · {product.unit}</small> : null}
              {product.promo && (
                <small className="price-promo-label">
                  {product.promo.label || `Offre : -${product.promo.percentOff}%`}
                  {product.promo.endsAt && ` · jusqu’au ${new Date(product.promo.endsAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}`}
                </small>
              )}
            </p>
          )}
          {onRequest && (
            <p className="pp-price pp-price--ask">Prix communiqué par un conseiller{product.unit ? <small> · {product.unit}</small> : null}</p>
          )}

          {product.description &&
            product.description.split(/\n{2,}/).map((para, i) => (<p className="p pp-desc" key={i}>{para}</p>))}

          {product.details.length > 0 && (
            <ul className="qv-list">
              {product.details.map((d, i) => (<li key={i}>{d}</li>))}
            </ul>
          )}

          <ul className="pp-trust">
            <li>Composition et origine affichées</li>
            <li>Livraison à Abidjan et en Côte d’Ivoire</li>
            <li>Commande confirmée avec un conseiller</li>
          </ul>
        </div>

        <div className="pp-extra">
          {product.composition.length > 0 && (
            <details className="pp-acc" open>
              <summary>Composition</summary>
              <div>
                {product.composition.map((c, i) => (
                  <p className="p p--xs" key={i}><span style={{ fontWeight: 500 }}>{c.title} :</span> {c.text}</p>
                ))}
              </div>
            </details>
          )}
          {product.usage && (
            <details className="pp-acc">
              <summary>Conseils d’utilisation</summary>
              <div><p className="p p--xs">{product.usage}</p></div>
            </details>
          )}
          {product.origin && (
            <details className="pp-acc">
              <summary>Origine</summary>
              <div><p className="p p--xs">{product.origin}</p></div>
            </details>
          )}
          {(product.cautions.length > 0 || site.disclaimer) && (
            <details className="pp-acc">
              <summary>Précautions d’emploi</summary>
              <div>
                {product.cautions.map((c, i) => (<p className="p p--xs" key={i}>{c}</p>))}
                {site.disclaimer && <p className="p p--xs">{site.disclaimer}</p>}
              </div>
            </details>
          )}
          <details className="pp-acc">
            <summary>Livraison et règlement</summary>
            <div>
              <p className="p p--xs">Livraison à domicile à Abidjan et expédition dans toute la Côte d’Ivoire et au-delà. Délais, frais et règlement vous sont confirmés par votre conseiller avant l’envoi.</p>
              <p className="p p--xs"><Link href="/livraison/">En savoir plus</Link></p>
            </div>
          </details>
        </div>
        </div>
      </div>
    );
  }

  return (
    <>
    <AppProduct
      product={product}
      state={slug === null ? 'loading' : 'missing'}
      related={products.filter((p) => p.status === 'available' && p.slug !== slug)}
    />
    <main className="desk-only">
      <section className="section" style={{ paddingTop: 'clamp(40px, 5vw, 72px)' }}>
        <div className="wrap">{content}</div>
      </section>
      {product && related.length > 0 && (
        <section className="section section--cream" style={{ paddingBlock: 'clamp(56px, 7vw, 96px)' }}>
          <div className="wrap stack" style={{ gap: 36 }}>
            <h2 className="h2" style={{ textAlign: 'center' }}>Vous aimerez aussi</h2>
            <div className="shop-grid">
              {related.map((r) => (<ProductCard key={r.id} product={r} />))}
            </div>
          </div>
        </section>
      )}
    </main>
    </>
  );
}
