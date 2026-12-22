// Fiche d'application (PWA) : permet d'ajouter le site sur l'écran d'accueil du téléphone,
// avec son icône, et de l'ouvrir en plein écran comme une application.
export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Nature et Vie',
    short_name: 'Nature et Vie',
    description: 'Compléments alimentaires, tisanes et solutions naturelles, avec un conseiller pour vous orienter.',
    lang: 'fr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#FAF7EF',
    theme_color: '#FAF7EF',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
