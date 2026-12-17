import InfoPage from '@/components/pages/InfoPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Mentions légales',
  description: 'Mentions légales du site Nature et Vie : éditeur, hébergement, propriété intellectuelle.',
  path: '/mentions-legales/',
});

export default function MentionsLegales() {
  return <InfoPage slug="mentions-legales" />;
}
