import { staticProducts } from '@/lib/catalog';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

// Plan du site : pages et fiches produit. Vide tant que NEXT_PUBLIC_SITE_URL n'est pas renseigné
// (un plan du site exige des adresses complètes).
export default function sitemap() {
  if (!SITE_URL) return [];
  const now = new Date();
  const pages = [
    ['/', 1],
    ['/boutique/', 1],
    ['/la-maison/', 0.7],
    ['/mission/', 0.6],
    ['/votre-sante/', 0.6],
    ['/distribution/', 0.6],
    ['/contact/', 0.7],
    ['/faq/', 0.5],
    ['/livraison/', 0.5],
    ['/cgv/', 0.3],
    ['/mentions-legales/', 0.3],
    ['/confidentialite/', 0.3],
    ['/cookies/', 0.3],
  ].map(([path, priority]) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency: 'weekly', priority }));

  const products = staticProducts
    .filter((p) => p.status === 'available')
    .map((p) => ({ url: `${SITE_URL}/boutique/produit/${p.slug}/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 }));

  return [...pages, ...products];
}
