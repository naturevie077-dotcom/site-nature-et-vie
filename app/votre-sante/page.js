import HealthPage from '@/components/pages/HealthPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Votre santé',
  description:
    'Prendre soin de soi au quotidien avec Nature et Vie : compléments alimentaires, tisanes, cafés nutritifs et conseils d’un accompagnateur, sans remplacer l’avis de votre médecin.',
  path: '/votre-sante/',
  image: '/assets/sante-hero.jpg',
});

export default function VotreSante() {
  return <HealthPage />;
}
