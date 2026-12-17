// Polices proposées dans l'administration (Google Fonts, affichage « swap »).
// Chaque police est chargée seulement quand elle est utilisée sur la page.
// `spec` = partie « family=… » de l'adresse Google Fonts.

export const TITLE_FONTS = {
  cormorant: { label: 'Cormorant Garamond (d’origine)', family: "'Cormorant Garamond', serif", spec: null },
  playfair: { label: 'Playfair Display', family: "'Playfair Display', serif", spec: 'Playfair+Display:ital,wght@0,400;0,500;1,400' },
  garamond: { label: 'EB Garamond', family: "'EB Garamond', serif", spec: 'EB+Garamond:ital,wght@0,400;0,500;1,400' },
  cinzel: { label: 'Cinzel (capitales élégantes)', family: "'Cinzel', serif", spec: 'Cinzel:wght@400;500' },
  baskerville: { label: 'Libre Baskerville', family: "'Libre Baskerville', serif", spec: 'Libre+Baskerville:ital@0;1' },
  marcellus: { label: 'Marcellus', family: "'Marcellus', serif", spec: 'Marcellus' },
  bodoni: { label: 'Bodoni Moda', family: "'Bodoni Moda', serif", spec: 'Bodoni+Moda:ital,wght@0,400;0,500;1,400' },
  dmserif: { label: 'DM Serif Display', family: "'DM Serif Display', serif", spec: 'DM+Serif+Display:ital@0;1' },
  lora: { label: 'Lora', family: "'Lora', serif", spec: 'Lora:ital,wght@0,400;0,500;1,400' },
};

export const TEXT_FONTS = {
  montserrat: { label: 'Montserrat (d’origine)', family: "'Montserrat', sans-serif", spec: null },
  poppins: { label: 'Poppins', family: "'Poppins', sans-serif", spec: 'Poppins:wght@300;400;500' },
  raleway: { label: 'Raleway', family: "'Raleway', sans-serif", spec: 'Raleway:wght@300;400;500' },
  lato: { label: 'Lato', family: "'Lato', sans-serif", spec: 'Lato:wght@300;400;700' },
  jost: { label: 'Jost', family: "'Jost', sans-serif", spec: 'Jost:wght@300;400;500' },
  inter: { label: 'Inter', family: "'Inter', sans-serif", spec: 'Inter:wght@300;400;500' },
  opensans: { label: 'Open Sans', family: "'Open Sans', sans-serif", spec: 'Open+Sans:wght@300;400;500' },
  worksans: { label: 'Work Sans', family: "'Work Sans', sans-serif", spec: 'Work+Sans:wght@300;400;500' },
  nunito: { label: 'Nunito Sans', family: "'Nunito Sans', sans-serif", spec: 'Nunito+Sans:wght@300;400;600' },
};

export const TITLE_FONT_OPTIONS = Object.entries(TITLE_FONTS).map(([k, f]) => [k, f.label]);
export const TEXT_FONT_OPTIONS = Object.entries(TEXT_FONTS).map(([k, f]) => [k, f.label]);

export const DEFAULT_TITLE_FONT = 'cormorant';
export const DEFAULT_TEXT_FONT = 'montserrat';

export const titleFamily = (key) => (TITLE_FONTS[key] || TITLE_FONTS[DEFAULT_TITLE_FONT]).family;
export const textFamily = (key) => (TEXT_FONTS[key] || TEXT_FONTS[DEFAULT_TEXT_FONT]).family;

// Ajoute la feuille de style de la police dans la page (une seule fois).
export function loadFont(kind, key) {
  if (typeof document === 'undefined') return;
  const font = (kind === 'title' ? TITLE_FONTS : TEXT_FONTS)[key];
  if (!font || !font.spec) return;
  const id = `nv-font-${font.spec.split(':')[0]}`;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${font.spec}&display=swap`;
  document.head.appendChild(link);
}
