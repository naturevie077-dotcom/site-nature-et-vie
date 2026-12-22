import AppFavorites from '@/components/app/AppFavorites';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Favoris',
  description: 'Vos produits Nature et Vie préférés.',
  path: '/favoris/',
  noindex: true,
});

export default function Favoris() {
  return <AppFavorites />;
}
