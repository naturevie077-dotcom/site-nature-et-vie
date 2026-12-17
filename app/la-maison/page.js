import PageView from '@/components/PageView';
import { defaultPages } from '@/lib/defaultPages';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'La Maison',
  description:
    'Nature et Vie Group est née à Abidjan, fondée sur la foi chrétienne : une maison de bien-être qui travaille sous le regard de Dieu et sert chaque personne avec excellence.',
  path: '/la-maison/',
});

export default function LaMaison() {
  return <PageView slug="la-maison" fallback={defaultPages['la-maison']} />;
}
