import './globals.css';
import './chrome.css';
import './app.css';
import Chrome from '@/components/chrome/Chrome';
import SiteProvider from '@/components/SiteProvider';
import ShopProvider from '@/components/shop/ShopProvider';
import AdPopup from '@/components/AdPopup';
import ScrollFx from '@/components/ScrollFx';
import { SITE_URL, jsonLd, organizationLd } from '@/lib/seo';
import { firstPaintCss, firstPaintFontLinks } from '@/lib/firstPaint';

const FIRST_PAINT_CSS = firstPaintCss();
const FIRST_PAINT_FONTS = firstPaintFontLinks();

export const metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: {
    default: 'Nature et Vie — La nature, à l’état d’excellence',
    template: '%s — Nature et Vie',
  },
  description:
    'Nature et Vie Group, Abidjan : compléments alimentaires, tisanes, cafés nutritifs et solutions naturelles sélectionnés avec exigence, avec un conseiller personnel pour vous orienter.',
  applicationName: 'Nature et Vie',
  openGraph: { type: 'website', locale: 'fr_CI', siteName: 'Nature et Vie', images: [{ url: '/assets/foret.jpg' }] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/assets/logo.png', apple: '/apple-touch-icon.png' },
  // Ajouté sur l'écran d'accueil d'un iPhone : s'ouvre en plein écran, comme une application.
  appleWebApp: { capable: true, title: 'Nature et Vie', statusBarStyle: 'default' },
  formatDetection: { telephone: false },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  // Téléphone et tablette : barre du navigateur ivoire comme l'application ; ordinateur : inchangé.
  themeColor: [{ media: '(max-width: 1400px) and (pointer: coarse)', color: '#FAF7EF' }, { media: '(max-width: 760px)', color: '#FAF7EF' }, { color: '#0B3D2E' }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap"
        />
        {/* Polices et couleurs publiées, présentes dès le premier affichage (voir lib/firstPaint.js) */}
        {FIRST_PAINT_FONTS.map((f) => <link key={f.id} id={f.id} rel="stylesheet" href={f.href} />)}
        {FIRST_PAINT_CSS ? <style id="nv-theme-first-paint" dangerouslySetInnerHTML={{ __html: FIRST_PAINT_CSS }} /> : null}
      </head>
      <body>
        {/* Données structurées (schema.org) : identité de l'entreprise pour les moteurs et les assistants IA */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationLd()) }} />
        <SiteProvider>
          <ShopProvider><Chrome>{children}</Chrome></ShopProvider>
          <AdPopup />
          <ScrollFx />
        </SiteProvider>
      </body>
    </html>
  );
}
