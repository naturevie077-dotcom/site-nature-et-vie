'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { formatPrice, isBuyable, isPriceOnRequest, orderMessage } from '@/lib/catalog';
import { whatsappLink } from '@/lib/site';
import { useSite } from '../SiteProvider';
import { useShop } from '../shop/ShopProvider';
import AppCard, { FavButton } from './AppCard';
import { useGoBack } from './AppChrome';
import { IcArrow, IcBack, IcLeaf, IcShare, IcWhatsapp } from './appIcons';

// Photos du produit qui défilent au doigt (une seule photo : image simple).
function Photos({ product }) {
  const photos = product.gallery.length ? product.gallery : product.image ? [product.image] : [];
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [photos.length]);
  return (
    <div className={`app-pp-media${product.packshot ? ' is-pack' : ''}`}>
      <div className="app-pp-track" ref={track}>
        {photos.length ? photos.map((src, i) => (
          <img key={src} src={src} alt={`${product.name}${photos.length > 1 ? ` — photo ${i + 1} sur ${photos.length}` : ''}`} />
        )) : <img className="app-pp-logo" src="/assets/logo.png" alt={product.name} />}
      </div>
      {photos.length > 1 && (
        <div className="app-dots app-dots--over" aria-hidden="true">
          {photos.map((_, i) => (<span key={i} className={i === index ? 'is-on' : ''} />))}
        </div>
      )}
    </div>
  );
}

// Fiche produit, version application : grande photo, fiche en feuille arrondie, barre d'achat collée en bas.
export default function AppProduct({ product, related = [], state }) {
  const { site } = useSite();
  const shop = useShop();
  const router = useRouter();
  const goBack = useGoBack();

  if (!product) {
    return (
      <main className="app-only app-pp app-pp--empty">
        <button type="button" className="app-float app-float--left" onClick={goBack} aria-label="Retour"><IcBack /></button>
        <div className="app-empty">
          {state === 'loading' ? <p className="app-p">Chargement…</p> : (
            <>
              <p className="app-empty-title">Produit introuvable</p>
              <Link href="/boutique/" className="app-btn app-btn--solid">Retour à la boutique <IcArrow /></Link>
            </>
          )}
        </div>
      </main>
    );
  }

  const buyable = isBuyable(product);
  const onRequest = isPriceOnRequest(product);
  const wa = whatsappLink(site, orderMessage([{ product, qty: 1 }]));
  const waProps = wa.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const paragraphs = product.description ? product.description.split(/\n{2,}/) : [];

  const buy = () => {
    if (!shop.items.some((l) => l.product.id === product.id)) shop.add(product.id, 1, false);
    router.push('/commande/');
  };
  const share = async () => {
    const data = { title: product.name, text: product.tagline || product.name, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else await navigator.clipboard?.writeText(data.url);
    } catch { /* partage annulé */ }
  };

  return (
    <main className="app-only app-pp">
      <button type="button" className="app-float app-float--left" onClick={goBack} aria-label="Retour"><IcBack /></button>
      <div className="app-float-group">
        <button type="button" className="app-float" onClick={share} aria-label="Partager"><IcShare /></button>
        <FavButton product={product} className="app-float" />
      </div>

      <Photos product={product} />

      <div className="app-pp-sheet">
        <p className="app-pp-cat">{product.category}</p>
        <h1 className="app-pp-name">{product.name}</h1>
        {product.tagline && <p className="app-pp-tagline">{product.tagline}</p>}
        {product.price != null && (
          <p className="app-pp-price">
            {product.promo && <s>{formatPrice(product.listPrice)} FCFA</s>}
            <strong>{formatPrice(product.price)} FCFA</strong>
            {product.unit && <span>{product.unit}</span>}
          </p>
        )}
        {onRequest && <p className="app-pp-price"><strong className="is-ask">Prix communiqué par un conseiller</strong></p>}

        {product.details.length > 0 && (
          <ul className="app-pp-points">
            {product.details.map((d, i) => (<li key={i}><IcLeaf size={20} /><span>{d}</span></li>))}
          </ul>
        )}

        {paragraphs.length > 0 && (
          <section className="app-pp-sec"><h2>Description</h2>{paragraphs.map((t, i) => (<p key={i}>{t}</p>))}</section>
        )}
        {product.composition.length > 0 && (
          <section className="app-pp-sec">
            <h2>Composition</h2>
            {product.composition.map((c, i) => (<p key={i}>{c.title && <strong>{c.title}</strong>}{c.text}</p>))}
          </section>
        )}
        {product.usage && <section className="app-pp-sec"><h2>Utilisation</h2><p>{product.usage}</p></section>}
        {(product.cautions.length > 0 || site.disclaimer) && (
          <section className="app-pp-sec">
            <h2>Précautions</h2>
            {product.cautions.map((c, i) => (<p key={i} className="app-pp-bullet">{c}</p>))}
            {site.disclaimer && <p className="app-pp-bullet">{site.disclaimer}</p>}
          </section>
        )}
        {product.origin && <section className="app-pp-sec"><h2>Origine</h2><p>{product.origin}</p></section>}
        <section className="app-pp-sec">
          <h2>Livraison et règlement</h2>
          <p>Livraison à domicile à Abidjan et expédition dans toute la Côte d’Ivoire et au-delà. Délais, frais et règlement vous sont confirmés par votre conseiller avant l’envoi.</p>
          <p><Link href="/livraison/" className="app-link">En savoir plus</Link></p>
        </section>
      </div>

      {related.length > 0 && (
        <section className="app-sec app-pp-related">
          <div className="app-sec-head"><h2>Vous aimerez aussi</h2></div>
          <div className="app-scroll app-scroll--cards">{related.map((r) => (<AppCard key={r.id} product={r} />))}</div>
        </section>
      )}

      <div className="app-buybar">
        {product.status !== 'soon' && (
          <a className="app-buybar-wa" href={wa} {...waProps} aria-label="Commander sur WhatsApp"><IcWhatsapp size={30} /></a>
        )}
        {product.status === 'soon' ? (
          <span className="app-btn app-btn--solid is-disabled">Bientôt disponible</span>
        ) : buyable ? (
          <button type="button" className="app-btn app-btn--solid" onClick={buy}>Acheter maintenant <IcArrow /></button>
        ) : (
          <a className="app-btn app-btn--solid" href={wa} {...waProps}>Demander le prix <IcArrow /></a>
        )}
      </div>
    </main>
  );
}
