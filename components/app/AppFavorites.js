'use client';

import Link from 'next/link';
import { useShop } from '../shop/ShopProvider';
import AppCard from './AppCard';
import { AppTitle } from './AppChrome';
import { IcArrow, TabHeart } from './appIcons';

// Favoris : les produits marqués d'un cœur, gardés dans le navigateur du visiteur.
export default function AppFavorites() {
  const shop = useShop();
  const list = (shop?.products || []).filter((p) => p.status !== 'hidden' && shop.isFav(p.id));
  return (
    <main className="app-favs">
      <AppTitle title="Favoris" sub="Vos produits préférés, à retrouver en un geste." />
      <section className="app-sec app-sec--tight">
        {!shop?.ready ? null : list.length > 0 ? (
          <div className="app-grid">{list.map((p) => (<AppCard key={p.id} product={p} />))}</div>
        ) : (
          <div className="app-empty">
            <span className="app-empty-icon"><TabHeart size={34} outline /></span>
            <p className="app-empty-title">Aucun favori pour l’instant</p>
            <p className="app-p">Touchez le cœur d’un produit pour le retrouver ici.</p>
            <Link href="/boutique/" className="app-btn app-btn--solid">Voir la boutique <IcArrow /></Link>
          </div>
        )}
      </section>
    </main>
  );
}
