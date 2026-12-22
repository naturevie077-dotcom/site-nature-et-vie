'use client';

import { useEffect, useMemo, useState } from 'react';
import { searchProducts } from '@/lib/catalog';
import { GAMMES, gammeSlug } from '@/lib/site';
import { useShop } from '../shop/ShopProvider';
import AppCard from './AppCard';
import { AppTitle } from './AppChrome';
import { IcSearch } from './appIcons';

// Boutique, version application : grand titre, recherche, gammes en pastilles, grille de produits.
export default function AppShop() {
  const shop = useShop();
  const [q, setQ] = useState('');
  const [gamme, setGamme] = useState('');

  useEffect(() => {
    const g = new URLSearchParams(window.location.search).get('gamme') || '';
    if (GAMMES.some((x) => x.slug === g)) setGamme(g);
  }, []);

  const pick = (g) => {
    setGamme(g);
    const url = new URL(window.location.href);
    if (g) url.searchParams.set('gamme', g); else url.searchParams.delete('gamme');
    window.history.replaceState(window.history.state, '', url);
  };

  const all = (shop?.products || []).filter((p) => p.status !== 'hidden');
  const list = useMemo(() => {
    const base = q.trim() ? searchProducts(all, q) : all;
    return gamme ? base.filter((p) => gammeSlug(p.category) === gamme) : base;
  }, [all, q, gamme]);

  return (
    <main className="app-only app-shop">
      <div className="app-sticky">
        <AppTitle title="Boutique">
          <label className="app-search">
            <IcSearch size={22} />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un produit, une plante…" aria-label="Rechercher un produit" enterKeyHint="search" />
          </label>
          <div className="app-chips" role="group" aria-label="Gammes">
            <button type="button" className={!gamme ? 'is-on' : ''} onClick={() => pick('')} aria-pressed={!gamme}>Tout</button>
            {GAMMES.map((g) => (
              <button key={g.slug} type="button" className={gamme === g.slug ? 'is-on' : ''} onClick={() => pick(g.slug)} aria-pressed={gamme === g.slug}>{g.label}</button>
            ))}
          </div>
        </AppTitle>
      </div>
      <section className="app-sec app-sec--tight">
        <p className="app-count" aria-live="polite">{list.length} produit{list.length > 1 ? 's' : ''}</p>
        {list.length > 0 ? (
          <div className="app-grid">{list.map((p) => (<AppCard key={p.id} product={p} />))}</div>
        ) : (
          <div className="app-empty">
            <p className="app-empty-title">Aucun produit pour l’instant</p>
            <p className="app-p">{q ? 'Essayez un autre mot, ou demandez conseil à un conseiller.' : 'Cette gamme arrive bientôt dans la boutique.'}</p>
            <button type="button" className="app-btn app-btn--ghost" onClick={() => { setQ(''); pick(''); }}>Voir tous les produits</button>
          </div>
        )}
      </section>
    </main>
  );
}
