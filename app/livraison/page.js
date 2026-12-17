import InfoPage from '@/components/pages/InfoPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Livraison et paiement',
  description: 'Livraison à Abidjan et en Côte d’Ivoire, expédition à l’étranger, règlement convenu avec un conseiller : tout savoir sur votre commande Nature et Vie.',
  path: '/livraison/',
});

export default function Livraison() {
  return <InfoPage slug="livraison" />;
}
