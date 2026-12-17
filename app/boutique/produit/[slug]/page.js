import ProductPage from '@/components/shop/ProductPage';
import { productUrl, staticProducts } from '@/lib/catalog';
import { jsonLd, pageMeta, productLd } from '@/lib/seo';

// Une vraie page HTML par produit (indexable) : générée au build à partir du catalogue.
export const dynamicParams = false;

const available = () => staticProducts.filter((p) => p.status === 'available');

export function generateStaticParams() {
  return available().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = available().find((x) => x.slug === slug);
  if (!p) return {};
  const description = [p.tagline, p.description].filter(Boolean).join('. ').slice(0, 300);
  return pageMeta({ title: p.name, description, path: productUrl(p), image: p.image || '/assets/foret.jpg' });
}

export default async function Produit({ params }) {
  const { slug } = await params;
  const p = available().find((x) => x.slug === slug);
  return (
    <>
      {p && (
        <script
          type="application/ld+json"
          // Données issues du catalogue du dépôt, sérialisées avec échappement de « < ».
          dangerouslySetInnerHTML={{ __html: jsonLd(productLd(p, productUrl(p))) }}
        />
      )}
      <ProductPage initialSlug={slug} />
    </>
  );
}
