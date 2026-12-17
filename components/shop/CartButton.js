'use client';

import { IconBag } from '../icons';
import { useShop } from './ShopProvider';

// Icône panier de l'en-tête : toujours visible, avec le nombre d'articles.
export default function CartButton() {
  const shop = useShop();
  if (!shop) return null;
  const { count, setOpen } = shop;

  return (
    <button type="button" className="sh-tool sh-cart" onClick={() => setOpen(true)} aria-label={`Ouvrir le panier, ${count} article${count > 1 ? 's' : ''}`}>
      <IconBag size={22} />
      <span>Panier</span>
      {count > 0 && <span className="cart-count">{count}</span>}
    </button>
  );
}
