// Référencement : adresse du site, métadonnées de page et données structurées (schema.org).
//
// Renseignez l'adresse définitive du site avant le build (fichier .env.local) :
//   NEXT_PUBLIC_SITE_URL=https://www.votre-domaine.com
// Tant qu'elle est vide, le site fonctionne mais sans adresses canoniques ni plan du site.

import { defaultSite } from './site';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');
export const absolute = (path = '/') => (SITE_URL ? `${SITE_URL}${path}` : path);

const OG_IMAGE = '/assets/foret.jpg';

// Métadonnées d'une page (titre, description, canonique, partage sur les réseaux).
export function pageMeta({ title, description, path, image = OG_IMAGE, noindex = false }) {
  const full = typeof title === 'object' ? title.absolute : `${title} — ${defaultSite.name}`;
  return {
    title,
    description,
    ...(SITE_URL && !noindex ? { alternates: { canonical: path } } : {}),
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: 'website',
      locale: 'fr_CI',
      siteName: defaultSite.name,
      title: full,
      description,
      ...(SITE_URL ? { url: path } : {}),
      images: [{ url: image }],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [image] },
  };
}

// Sérialisation sûre d'un objet JSON-LD à placer dans une balise <script>.
export const jsonLd = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

export function organizationLd() {
  const s = defaultSite;
  const sameAs = Object.values(s.social || {}).filter((u) => /^https?:/.test(u));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'Store'],
        '@id': `${SITE_URL}/#organisation`,
        name: s.name,
        legalName: s.legalName,
        description:
          "Importation et vente de produits naturels de santé et de bien-être : compléments alimentaires, tisanes, cafés nutritifs et solutions naturelles, à Abidjan.",
        ...(SITE_URL ? { url: SITE_URL, logo: absolute('/assets/logo.png'), image: absolute(OG_IMAGE) } : {}),
        telephone: `+${s.whatsappNumber}`,
        ...(s.email ? { email: s.email } : {}),
        address: {
          '@type': 'PostalAddress',
          streetAddress: s.address,
          addressLocality: s.city,
          addressCountry: 'CI',
        },
        areaServed: ["Côte d'Ivoire", 'Gabon', 'Congo', 'Togo', 'Mali', 'Mayotte', 'France'],
        identifier: { '@type': 'PropertyValue', name: 'RCCM', value: s.rccm },
        ...(sameAs.length ? { sameAs } : {}),
        knowsLanguage: 'fr',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#site`,
        name: s.name,
        inLanguage: 'fr',
        ...(SITE_URL ? { url: SITE_URL } : {}),
        publisher: { '@id': `${SITE_URL}/#organisation` },
      },
    ],
  };
}

export function productLd(p, path) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: p.name,
        description: p.description || p.tagline,
        sku: p.slug,
        category: p.category,
        brand: { '@type': 'Brand', name: defaultSite.name },
        ...(p.image && SITE_URL ? { image: [absolute(p.image)] } : {}),
        ...(p.price != null && SITE_URL
          ? {
              offers: {
                '@type': 'Offer',
                url: absolute(path),
                priceCurrency: 'XOF',
                price: String(p.price),
                availability: 'https://schema.org/InStock',
                seller: { '@id': `${SITE_URL}/#organisation` },
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: absolute('/') },
          { '@type': 'ListItem', position: 2, name: 'Boutique', item: absolute('/boutique/') },
          { '@type': 'ListItem', position: 3, name: p.name, item: absolute(path) },
        ],
      },
    ],
  };
}
