'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { cleanSite, cleanTheme, sanitizeBlocks, THEME_DEFAULTS } from '@/lib/blocks';
import { productUrl } from '@/lib/catalog';
import { loadFont, textFamily, titleFamily } from '@/lib/fonts';
import { CONTENT_PAGES, cleanContent, contentKey } from '@/lib/pageContent';
import { defaultSite } from '@/lib/site';
import { remoteEnabled, rest } from '@/lib/remote';
import { safeMedia, safeUrl, text } from '@/lib/safe';

const SiteContext = createContext({ site: defaultSite, ads: [], contents: {} });
export const useSite = () => useContext(SiteContext);

// Contenu d'une page à mise en page fixe : version publiée si elle existe, sinon contenu d'origine.
export function useContent(slug) {
  const { contents } = useContext(SiteContext);
  return contents?.[slug] ?? CONTENT_PAGES[slug].defaults;
}

const CSS_VARS = {
  ivory: '--ivory', cream: '--cream', greenDeep: '--green-deep', green: '--green', greenDarkest: '--green-darkest',
  gold: '--gold', goldLight: '--gold-light', goldDark: '--gold-dark', bordeaux: '--bordeaux', text: '--text', textSoft: '--text-soft', border: '--border',
};

function applyTheme(theme) {
  const root = document.documentElement;
  for (const [key, cssVar] of Object.entries(CSS_VARS)) root.style.setProperty(cssVar, theme[key] || THEME_DEFAULTS[key]);
  loadFont('title', theme.fontTitle);
  loadFont('text', theme.fontText);
  root.style.setProperty('--serif', titleFamily(theme.fontTitle));
  root.style.setProperty('--sans', textFamily(theme.fontText));
}

// Fournit à tout le site : informations de la maison, publicités actives, couleurs.
// Sans base de données (ou en cas d'erreur), le site garde ses valeurs d'origine.
export default function SiteProvider({ children }) {
  const [state, setState] = useState({ site: defaultSite, ads: [], contents: {} });

  useEffect(() => {
    if (!remoteEnabled) return;
    let off = false;
    (async () => {
      try {
        const [settings, ads] = await Promise.all([
          rest('settings?select=key,value'),
          rest('ads?select=id,title,subtitle,image_url,video_url,link_url,cta_label,product_slug,position&order=position.asc&limit=12'),
        ]);
        if (off) return;
        const byKey = Object.fromEntries(settings.map((r) => [r.key, r.value]));
        if (byKey.theme) applyTheme(cleanTheme(byKey.theme));
        const contents = {};
        for (const slug of Object.keys(CONTENT_PAGES)) {
          if (byKey[contentKey(slug)]) contents[slug] = cleanContent(slug, byKey[contentKey(slug)]);
        }
        setState({
          contents,
          site: byKey.site ? cleanSite(byKey.site, defaultSite) : defaultSite,
          ads: ads.map((a) => {
            const slugOk = /^[a-z0-9-]{1,60}$/.test(a.product_slug || '');
            return {
              id: String(a.id),
              title: text(a.title, 120),
              subtitle: text(a.subtitle, 240),
              image: safeMedia(a.image_url),
              video: safeMedia(a.video_url),
              // Lien choisi explicitement, sinon fiche du produit lié (où la promotion s'affiche).
              link: safeUrl(a.link_url) || (slugOk ? productUrl({ slug: a.product_slug }) : ''),
              cta: text(a.cta_label, 60),
            };
          }),
        });
      } catch {
        /* le site reste affiché avec son contenu d'origine */
      }
    })();
    return () => { off = true; };
  }, []);

  return <SiteContext.Provider value={state}>{children}</SiteContext.Provider>;
}

// Contenu d'une page : le contenu d'origine d'abord (rendu statique), puis la version publiée.
export function useBlocks(slug, fallback) {
  const [blocks, setBlocks] = useState(fallback);
  useEffect(() => {
    if (!remoteEnabled) return;
    let off = false;
    rest(`pages?select=blocks&slug=eq.${encodeURIComponent(slug)}`)
      .then((rows) => {
        if (off || !rows[0]) return;
        const clean = sanitizeBlocks(rows[0].blocks);
        if (clean.length) setBlocks(clean);
      })
      .catch(() => {});
    return () => { off = true; };
  }, [slug]);
  return blocks;
}
