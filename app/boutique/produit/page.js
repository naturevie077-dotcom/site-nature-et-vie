import ProductPage from '@/components/shop/ProductPage';
import { pageMeta } from '@/lib/seo';

// Page de secours pour les produits ajoutés dans la base après le dernier build
// (adresse ?p=nom-du-produit). Les produits du catalogue ont leur propre page indexable.
export const metadata = pageMeta({
  title: 'Fiche produit',
  description: 'Description, composition, origine et prix du produit Nature et Vie.',
  path: '/boutique/produit/',
  noindex: true,
});

export default function Produit() {
  return <ProductPage />;
}
