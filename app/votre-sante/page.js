import HealthPage from '@/components/pages/HealthPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Votre santé',
  description:
    'Votre santé avec Nature et Vie : des compléments alimentaires, tisanes et solutions naturelles qui agissent à la source, et un conseiller à vos côtés pour choisir.',
  path: '/votre-sante/',
  image: '/assets/sante-hero.jpg',
});

export default function VotreSante() {
  return <HealthPage />;
}
