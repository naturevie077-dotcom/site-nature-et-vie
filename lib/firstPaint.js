// Ce qui doit être dans la page dès le premier affichage, pour éviter un « double chargement » :
// couleurs et polices du site tirées de la copie des contenus faite à la construction (lib/snapshot.json).
// Sans cela, la page s'affichait d'abord avec les couleurs et polices d'origine du code,
// puis changeait quand le navigateur avait lu la base.
import snapshot from './snapshot.json';
import { cleanTheme, sanitizeBlocks } from './blocks';
import { textFamily, titleFamily, TEXT_FONTS, TITLE_FONTS } from './fonts';

export const THEME_CSS_VARS = {
  ivory: '--ivory', cream: '--cream', greenDeep: '--green-deep', green: '--green', greenDarkest: '--green-darkest',
  gold: '--gold', goldLight: '--gold-light', goldDark: '--gold-dark', bordeaux: '--bordeaux', text: '--text', textSoft: '--text-soft', border: '--border',
};

// Règle CSS « :root { … } » avec les couleurs et polices publiées (vide s'il n'y a pas de copie).
export function firstPaintCss() {
  const raw = snapshot?.settings?.theme;
  if (!raw) return '';
  const theme = cleanTheme(raw);
  const vars = Object.entries(THEME_CSS_VARS).map(([k, v]) => `${v}:${theme[k]}`);
  vars.push(`--serif:${titleFamily(theme.fontTitle)}`, `--sans:${textFamily(theme.fontText)}`);
  return `:root{${vars.join(';')}}`;
}

// Feuilles de style Google Fonts à charger tout de suite : polices du thème, polices choisies
// pour les blocs des pages, et la police des titres de la bannière produits.
// Les identifiants sont ceux qu'utilise loadFont, pour que la police ne soit pas chargée deux fois.
export function firstPaintFontLinks() {
  const links = new Map();
  const add = (font) => {
    if (font?.spec) links.set(`nv-font-${font.spec.split(':')[0]}`, `https://fonts.googleapis.com/css2?family=${font.spec}&display=swap`);
  };
  const theme = snapshot?.settings?.theme ? cleanTheme(snapshot.settings.theme) : null;
  if (theme) { add(TITLE_FONTS[theme.fontTitle]); add(TEXT_FONTS[theme.fontText]); }
  let productHero = false;
  for (const blocks of Object.values(snapshot?.pages || {})) {
    for (const b of sanitizeBlocks(blocks)) {
      if (b.titleFont) add(TITLE_FONTS[b.titleFont]);
      if (b.textFont) add(TEXT_FONTS[b.textFont]);
      if (b.type === 'hero' && b.layout === 'product') productHero = true;
    }
  }
  if (productHero) links.set('nv-font-phero', 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,800;1,800&display=swap');
  return [...links].map(([id, href]) => ({ id, href }));
}
