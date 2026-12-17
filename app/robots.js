import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

// Tous les moteurs et les robots des assistants IA sont les bienvenus.
// (L'administration reste hors des résultats grâce à l'en-tête « noindex » du .htaccess.)
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'Bingbot',
];

// Pages personnelles ou techniques : inutiles dans les résultats de recherche.
const PRIVATE = ['/admin/', '/compte/', '/commande/'];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: PRIVATE })),
    ],
    ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL } : {}),
  };
}
