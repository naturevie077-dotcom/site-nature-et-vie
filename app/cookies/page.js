import InfoPage from '@/components/pages/InfoPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Cookies',
  description: 'Cookies et stockage utilisés par le site Nature et Vie, et comment modifier vos choix.',
  path: '/cookies/',
});

export default function Cookies() {
  return <InfoPage slug="cookies" />;
}
