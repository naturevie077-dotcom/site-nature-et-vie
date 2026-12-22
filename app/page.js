import HomeView from '@/components/app/AppHome';
import { defaultPages } from '@/lib/defaultPages';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: { absolute: 'Nature et Vie — Compléments alimentaires, tisanes et solutions naturelles à Abidjan' },
  description:
    'Boutique Nature et Vie, Abidjan : compléments alimentaires, tisanes, cafés nutritifs et solutions naturelles. Composition, origine et prix affichés, livraison en Côte d’Ivoire, conseil personnalisé par WhatsApp et téléphone.',
  path: '/',
});

export default function Accueil() {
  return <HomeView fallback={defaultPages.home} />;
}
