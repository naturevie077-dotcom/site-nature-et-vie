import InfoPage from '@/components/pages/InfoPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Questions fréquentes',
  description: 'Les réponses aux questions les plus fréquentes sur les commandes, la livraison, le règlement et les produits Nature et Vie.',
  path: '/faq/',
});

export default function Faq() {
  return <InfoPage slug="faq" />;
}
