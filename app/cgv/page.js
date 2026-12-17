import InfoPage from '@/components/pages/InfoPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Conditions de vente',
  description: 'Conditions générales de vente de la boutique Nature et Vie : produits, prix, commande, règlement, livraison et réclamations.',
  path: '/cgv/',
});

export default function Cgv() {
  return <InfoPage slug="cgv" />;
}
