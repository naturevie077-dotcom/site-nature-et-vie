import InfoPage from '@/components/pages/InfoPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Confidentialité',
  description: 'Politique de confidentialité de Nature et Vie : données recueillies, usages, durée de conservation et vos droits.',
  path: '/confidentialite/',
});

export default function Confidentialite() {
  return <InfoPage slug="confidentialite" />;
}
