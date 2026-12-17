import DistributionPage from '@/components/pages/DistributionPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Devenir distributeur',
  description:
    'Devenez distributeur Nature et Vie : produits choisis avec exigence, composition et origine affichées, accompagnement personnalisé et livraison à Abidjan, en Afrique et en France.',
  path: '/distribution/',
  image: '/assets/distrib-hero.jpg',
});

export default function Distribution() {
  return <DistributionPage />;
}
