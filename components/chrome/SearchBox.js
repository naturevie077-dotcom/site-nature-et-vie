'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { formatPrice, productUrl, searchProducts } from '@/lib/catalog';
import { IconSearch } from '../icons';
import { useShop } from '../shop/ShopProvider';

// Recherche dans la boutique : résultats immédiats pendant la saisie.
export default function SearchBox({ className = '', onNavigate }) {
  const shop = useShop();
  const router = useRouter();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  const results = useMemo(() => (q.trim().length >= 2 ? searchProducts(shop?.products || [], q).slice(0, 5) : []), [q, shop?.products]);

  useEffect(() => {
    const onDown = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);

  function submit(e) {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    setOpen(false);
    onNavigate?.();
    router.push(`/boutique/?q=${encodeURIComponent(term)}`);
  }

  return (
    <div className={`sb ${className}`} ref={box}>
      <form className="sb-form" role="search" onSubmit={submit}>
        <label htmlFor="sb-input" className="sr-only">Rechercher un produit</label>
        <input
          id="sb-input"
          type="search"
          value={q}
          placeholder="Rechercher un produit…"
          autoComplete="off"
          maxLength={80}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        />
        <button type="submit" aria-label="Lancer la recherche"><IconSearch size={20} /></button>
      </form>
      {open && q.trim().length >= 2 && (
        <div className="sb-results" role="listbox" aria-label="Résultats de la recherche">
          {results.length === 0 ? (
            <p className="sb-empty">Aucun produit ne correspond à « {q.trim()} ».</p>
          ) : (
            <>
              {results.map((p) => (
                <Link key={p.id} href={productUrl(p)} className="sb-item" role="option" onClick={() => { setOpen(false); setQ(''); onNavigate?.(); }}>
                  {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span className="sb-ph" />}
                  <span className="sb-name">{p.name}<small>{p.category}</small></span>
                  {p.price != null && <span className="sb-price">{formatPrice(p.price)} FCFA</span>}
                </Link>
              ))}
              <button type="button" className="sb-all" onClick={submit}>Voir tous les résultats</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
