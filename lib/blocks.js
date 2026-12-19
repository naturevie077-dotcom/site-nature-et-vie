// Définition des blocs modifiables. Cette description sert à la fois :
//  - à générer les formulaires de l'administration,
//  - à nettoyer chaque bloc avant affichage ou enregistrement (sanitizeBlocks).
// Pour ajouter un type de bloc : le décrire ici, puis l'afficher dans components/blocks/index.js.

import { DEFAULT_TEXT_FONT, DEFAULT_TITLE_FONT, TEXT_FONT_OPTIONS, TEXT_FONTS, TITLE_FONT_OPTIONS, TITLE_FONTS } from './fonts';
import { oneOf, safeColor, safeMedia, safeUrl, text } from './safe';
import { GAMMES } from './site';

const THEMES = [['light', 'Ivoire'], ['cream', 'Crème'], ['dark', 'Vert sombre']];
const POSITIONS = [
  ['center 50%', 'Centre'],
  ['center 15%', 'Haut'],
  ['center 30%', 'Plutôt haut'],
  ['center 70%', 'Plutôt bas'],
  ['center 85%', 'Bas'],
  ['right center', 'À droite'],
  ['right top', 'À droite, haut'],
  ['center bottom', 'Centre, bas'],
];
export const ICONS = [['none', 'Aucune'], ['leaf', 'Feuille'], ['heart', 'Cœur'], ['cross', 'Croix'], ['book', 'Livre']];
const TRUST_ICONS = [['truck', 'Livraison'], ['shield', 'Confiance'], ['chat', 'Conseil'], ['leaf', 'Nature'], ['doc', 'Transparence'], ['lock', 'Sécurité'], ['pin', 'Lieu'], ['mail', 'Message']];

const t = (key, label, extra = {}) => ({ key, label, type: 'text', ...extra });
const ta = (key, label, extra = {}) => ({ key, label, type: 'textarea', ...extra });
const img = (key, label) => ({ key, label, type: 'image' });
const url = (key, label, hint) => ({ key, label, type: 'url', hint });
const sel = (key, label, options) => ({ key, label, type: 'select', options });
const bool = (key, label) => ({ key, label, type: 'bool' });
const list = (key, label, itemFields, itemLabel, max = 24) => ({ key, label, type: 'list', itemFields, itemLabel, max });

const BUTTON_HINT = 'Adresse (https://…), page du site (/contact/) ou « whatsapp:Votre message » pour ouvrir WhatsApp.';
const button = () => [t('buttonLabel', 'Texte du bouton'), url('buttonHref', 'Lien du bouton', BUTTON_HINT)];
const common = () => [bool('tightTop', 'Rapprocher de la section précédente')];

export const BLOCKS = {
  hero: {
    label: "Bandeau d'ouverture",
    fields: [
      sel('kind', 'Type', [['page', 'Bandeau de page'], ['home', "Grande ouverture (accueil de la boutique)"]]),
      img('image', 'Image de fond'),
      t('imageAlt', "Description de l'image (accessibilité)"),
      sel('imagePosition', "Cadrage de l'image", POSITIONS),
      sel('height', 'Hauteur (bandeau de page)', [['520', 'Normale'], ['440', 'Compacte'], ['560', 'Haute']]),
      t('label', 'Petit libellé'),
      t('title', 'Titre'),
      t('text', 'Sous-titre'),
      ...button(),
      t('secondaryLabel', 'Texte du second bouton (facultatif)'),
      url('secondaryHref', 'Lien du second bouton', BUTTON_HINT),
      bool('rotation', 'Diaporama : plusieurs visuels défilent automatiquement'),
      sel('layout', 'Présentation du diaporama d’accueil', [['classic', 'Image plein écran, texte centré'], ['product', 'Produits : texte à gauche, image à droite']]),
      sel('interval', 'Durée d’affichage de chaque visuel', [['6', '6 secondes'], ['8', '8 secondes'], ['10', '10 secondes'], ['14', '14 secondes']]),
      list('slides', 'Visuels du diaporama (si activé ci-dessus — 2 au minimum pour qu’il défile). Pour un bandeau de page, seule l’image de chaque visuel est utilisée : le titre reste celui ci-dessus.', [
        img('image', 'Image'),
        t('imageAlt', "Description de l'image (accessibilité)"),
        sel('imagePosition', "Cadrage de l'image", POSITIONS),
        t('label', 'Petit libellé'),
        t('title', 'Titre'),
        t('text', 'Sous-titre'),
        t('buttonLabel', 'Texte du bouton'),
        url('buttonHref', 'Lien du bouton', BUTTON_HINT),
        t('highlight', 'Mot du titre mis en valeur (présentation Produits)'),
        t('highlightWords', 'Autres mots qui remplacent tour à tour le mot mis en valeur, séparés par des virgules, avec leur article (ex. la vitalité, la force). Pour remplacer plusieurs mots, mettre d’abord l’expression du titre (ex. à la source, en profondeur)'),
        img('imageMobile', 'Image pour téléphone (facultatif, présentation Produits)'),
        sel('imageStyle', 'Affichage de l’image (présentation Produits)', [['cover', 'Image en fond'], ['panel', 'Photo du produit dans un cadre']]),
        t('secondaryLabel', 'Texte du second bouton (facultatif)'),
        url('secondaryHref', 'Lien du second bouton', BUTTON_HINT),
      ], 'title', 6),
    ],
    defaults: { kind: 'page', image: '/assets/foret.jpg', imageAlt: '', imagePosition: 'center 50%', height: '520', label: '', title: 'Nouveau titre', text: '', buttonLabel: '', buttonHref: '', secondaryLabel: '', secondaryHref: '', rotation: false, layout: 'classic', interval: '8', slides: [] },
  },

  split: {
    label: 'Texte et image',
    fields: [
      sel('theme', 'Fond', THEMES),
      t('label', 'Petit libellé'),
      t('title', 'Titre'),
      ta('paragraphs', 'Paragraphes (une ligne vide entre chaque paragraphe)', { rows: 8 }),
      sel('paragraphStyle', 'Style des paragraphes', [['plain', 'Normal'], ['bordered', 'Avec filet doré']]),
      t('signature', 'Signature (en italique doré)'),
      img('image', 'Image (laisser vide pour une section sans image)'),
      t('imageAlt', "Description de l'image (accessibilité)"),
      sel('imageSide', "Position de l'image", [['left', 'À gauche'], ['right', 'À droite']]),
      sel('frame', "Cadre de l'image", [['gold', 'Cadre doré décalé'], ['plain', 'Simple']]),
      sel('ratio', "Format de l'image", [['1 / 1', 'Carré'], ['4 / 5', 'Portrait'], ['5 / 4', 'Paysage'], ['4 / 3', 'Paysage large']]),
      sel('imagePosition', "Cadrage de l'image", [['center 15%', 'Haut'], ['center 30%', 'Plutôt haut'], ['center 50%', 'Centre'], ['center 70%', 'Plutôt bas']]),
      list('facts', 'Points clés (sous le texte)', [t('title', 'Titre'), t('text', 'Texte')], 'title', 6),
      ...button(),
      ...common(),
    ],
    defaults: { theme: 'light', label: '', title: 'Nouveau titre', paragraphs: 'Votre texte ici.', paragraphStyle: 'plain', signature: '', image: '', imageAlt: '', imageSide: 'left', frame: 'plain', ratio: '4 / 5', imagePosition: 'center 50%', facts: [], buttonLabel: '', buttonHref: '', tightTop: false },
  },

  grid: {
    label: 'Grille (cartes, colonnes, liste)',
    fields: [
      sel('theme', 'Fond', THEMES),
      sel('style', 'Présentation', [
        ['pillars', 'Piliers avec icônes'],
        ['tiles', 'Cases sur fond sombre'],
        ['values', 'Liste numérotée'],
        ['topline', 'Colonnes avec filet doré'],
        ['steps', 'Grands chiffres'],
        ['cards', 'Cartes photo'],
      ]),
      t('label', 'Petit libellé'),
      t('title', 'Titre'),
      t('intro', "Phrase d'introduction"),
      list('items', 'Éléments', [
        sel('icon', 'Icône', ICONS),
        t('number', 'Numéro ou chiffre (I, 01…)'),
        t('title', 'Titre'),
        ta('text', 'Texte', { rows: 3 }),
        img('image', 'Image (cartes photo)'),
        t('imageAlt', "Description de l'image"),
        url('href', 'Lien (cartes photo)'),
      ], 'title', 12),
      ...button(),
      ...common(),
    ],
    defaults: { theme: 'light', style: 'topline', label: '', title: 'Nouveau titre', intro: '', items: [{ icon: 'none', number: '', title: 'Titre', text: 'Texte', image: '', imageAlt: '', href: '' }], buttonLabel: '', buttonHref: '', tightTop: false },
  },

  text: {
    label: 'Texte centré',
    fields: [
      sel('theme', 'Fond', THEMES),
      t('label', 'Petit libellé'),
      t('title', 'Titre'),
      sel('size', 'Taille du titre', [['normal', 'Normale'], ['large', 'Très grande']]),
      ta('paragraphs', 'Paragraphes (une ligne vide entre chaque paragraphe)', { rows: 8 }),
      bool('rule', 'Filet doré sous le texte'),
      ...button(),
      ...common(),
    ],
    defaults: { theme: 'light', label: '', title: 'Nouveau titre', size: 'normal', paragraphs: 'Votre texte ici.', rule: false, buttonLabel: '', buttonHref: '', tightTop: false },
  },

  quote: {
    label: 'Citation',
    fields: [sel('theme', 'Fond', THEMES), ta('text', 'Citation', { rows: 3 }), t('reference', 'Référence'), ...button(), ...common()],
    defaults: { theme: 'cream', text: 'Votre citation.', reference: '', buttonLabel: '', buttonHref: '', tightTop: false },
  },

  tags: {
    label: 'Liste de mots (zones, pays…)',
    fields: [
      sel('theme', 'Fond', THEMES), t('label', 'Petit libellé'), t('title', 'Titre'), ta('text', 'Texte', { rows: 3 }),
      list('items', 'Mots', [t('text', 'Mot')], 'text', 30), ...common(),
    ],
    defaults: { theme: 'cream', label: '', title: 'Nouveau titre', text: '', items: [{ text: 'Mot' }], tightTop: false },
  },

  cta: {
    label: "Bandeau d'appel",
    fields: [sel('theme', 'Fond', THEMES), t('title', 'Titre'), ta('text', 'Texte', { rows: 3 }), ...button(), ...common()],
    defaults: { theme: 'dark', title: 'Besoin de conseils ?', text: '', buttonLabel: 'Parler à un conseiller', buttonHref: '/contact/', tightTop: false },
  },

  video: {
    label: 'Vidéo',
    fields: [
      sel('theme', 'Fond', THEMES), t('label', 'Petit libellé'), t('title', 'Titre'),
      { key: 'videoUrl', label: 'Vidéo (MP4 ou WebM)', type: 'video' },
      img('poster', "Image d'aperçu"), t('caption', 'Légende'), ...common(),
    ],
    defaults: { theme: 'light', label: '', title: 'Notre vidéo', videoUrl: '', poster: '', caption: '', tightTop: false },
  },

  trust: {
    label: 'Bandeau de réassurance (livraison, conseil…)',
    fields: [
      sel('theme', 'Fond', THEMES),
      list('items', 'Engagements (4 recommandés)', [sel('icon', 'Icône', TRUST_ICONS), t('title', 'Titre'), t('text', 'Texte')], 'title', 6),
      ...common(),
    ],
    defaults: { theme: 'cream', items: [{ icon: 'truck', title: 'Livraison', text: 'Abidjan et toute la Côte d’Ivoire.' }], tightTop: false },
  },

  products: {
    label: 'Produits de la boutique',
    fields: [
      sel('theme', 'Fond', THEMES),
      t('label', 'Petit libellé'),
      t('title', 'Titre'),
      t('intro', 'Phrase d’introduction'),
      sel('gamme', 'Gamme affichée', [['', 'Tous les produits'], ...GAMMES.map((g) => [g.label, g.label])]),
      sel('limit', 'Nombre de produits', [['4', '4'], ['3', '3'], ['6', '6'], ['8', '8'], ['12', '12']]),
      ...button(),
      ...common(),
    ],
    defaults: { theme: 'light', label: '', title: 'Nos produits', intro: '', gamme: '', limit: '4', buttonLabel: 'Voir toute la boutique', buttonHref: '/boutique/', tightTop: false },
    note: 'Les produits se gèrent dans l’onglet « Boutique (produits) ».',
  },
  contact: {
    label: 'Coordonnées et formulaire de contact',
    fields: [ta('lead', "Phrase d'introduction", { rows: 3 })],
    defaults: { lead: "Chaque échange commence par l'écoute. Dites-nous ce que vous recherchez, un conseiller vous répond avec clarté." },
    note: 'Les coordonnées affichées se modifient dans « Informations ».',
  },
};

// Chaque section peut avoir sa propre police de titres et de textes (vide = police du site).
for (const def of Object.values(BLOCKS)) {
  def.fields.push(
    sel('titleFont', 'Police des titres de cette section', [['', 'Police du site'], ...TITLE_FONT_OPTIONS]),
    sel('textFont', 'Police des textes de cette section', [['', 'Police du site'], ...TEXT_FONT_OPTIONS]),
  );
}

// Constructeurs de champs et nettoyage, réutilisés par lib/pageContent.js (pages à contenu fixe).
export const FIELD = { t, ta, img, url, sel, bool, list };
export function cleanFields(fields, value, defaults) {
  const src = value && typeof value === 'object' ? value : {};
  const out = {};
  for (const f of fields) out[f.key] = f.key in src ? cleanValue(f, src[f.key]) : defaults[f.key];
  return out;
}

export const BLOCK_TYPES = Object.keys(BLOCKS);

const newId = () => Math.random().toString(36).slice(2, 10);
export const newBlock = (type) => ({ id: newId(), type, ...structuredClone(BLOCKS[type].defaults) });

function cleanValue(field, value) {
  switch (field.type) {
    case 'text': return text(value, 300);
    case 'textarea': return text(value, 6000);
    case 'url': return safeUrl(value);
    case 'image':
    case 'video': return safeMedia(value);
    case 'bool': return value === true;
    case 'select': return oneOf(value, field.options.map((o) => o[0]), field.options[0][0]);
    case 'color': return safeColor(value, '#000000');
    case 'list':
      return Array.isArray(value)
        ? value.slice(0, field.max || 24).map((it) => cleanObject(field.itemFields, it))
        : [];
    default: return '';
  }
}

function cleanObject(fields, obj) {
  const src = obj && typeof obj === 'object' ? obj : {};
  const out = {};
  for (const f of fields) out[f.key] = cleanValue(f, src[f.key]);
  return out;
}

// Nettoie un tableau de blocs : types inconnus supprimés, champs inconnus supprimés,
// adresses et choix validés. Utilisé avant affichage ET avant enregistrement.
export function sanitizeBlocks(blocks) {
  if (!Array.isArray(blocks)) return [];
  return blocks
    .slice(0, 60)
    .filter((b) => b && typeof b === 'object' && BLOCKS[b.type])
    .map((b) => ({
      id: /^[a-z0-9]{4,16}$/.test(b.id || '') ? b.id : newId(),
      type: b.type,
      ...cleanObject(BLOCKS[b.type].fields, b),
    }));
}

// Réglages du site et du thème
export const THEME_FIELDS = [
  ['ivory', 'Fond principal (ivoire)'],
  ['cream', 'Fond secondaire (crème)'],
  ['greenDeep', 'Couleur principale sombre (sections)'],
  ['green', 'Couleur principale (titres, boutons)'],
  ['greenDarkest', 'Couleur principale très foncée (pied de page)'],
  ['bordeaux', 'Rouge bordeaux (bandeau du haut)'],
  ['gold', 'Or (filets, accents)'],
  ['goldLight', 'Or clair (sur fond sombre)'],
  ['goldDark', 'Or foncé (petits textes)'],
  ['text', 'Texte courant'],
  ['textSoft', 'Texte secondaire'],
  ['border', 'Bordures'],
];
export const THEME_DEFAULTS = {
  // Couleur principale : rouge (remplace le vert dans les titres, boutons et sections sombres).
  // Le vert et l'or restent disponibles comme touches secondaires (voir Admin > Apparence).
  ivory: '#FAF6EC', cream: '#F1EADA', greenDeep: '#58101C', green: '#6E1423', greenDarkest: '#390A12',
  gold: '#C9A55A', goldLight: '#E2C98B', goldDark: '#8A6A22', bordeaux: '#6E1423', text: '#1E2A24', textSoft: '#4A5650', border: '#D9CBA6',
  fontTitle: DEFAULT_TITLE_FONT, fontText: DEFAULT_TEXT_FONT,
};
export const cleanTheme = (v) => {
  const src = v && typeof v === 'object' ? v : {};
  const out = {};
  for (const [k] of THEME_FIELDS) out[k] = safeColor(src[k], THEME_DEFAULTS[k]);
  out.fontTitle = oneOf(src.fontTitle, Object.keys(TITLE_FONTS), DEFAULT_TITLE_FONT);
  out.fontText = oneOf(src.fontText, Object.keys(TEXT_FONTS), DEFAULT_TEXT_FONT);
  return out;
};

export const SITE_FIELDS = [
  t('announcement', 'Message du bandeau bordeaux en haut du site'),
  t('phoneNumber', 'Numéro pour les appels (chiffres seulement, avec indicatif, ex. 2250787592474)'),
  t('phoneDisplay', 'Numéro d’appel affiché (ex. +225 07 87 59 24 74)'),
  t('whatsappNumber', 'Numéro WhatsApp (chiffres seulement, avec indicatif, ex. 2250787592474)'),
  t('whatsappDisplay', 'Numéro WhatsApp affiché (ex. +225 07 87 59 24 74)'),
  t('email', 'E-mail professionnel (affiché s\'il est renseigné)'),
  t('address', 'Adresse'),
  t('city', 'Ville'),
  t('country', 'Pays'),
  t('hours', "Horaires d'ouverture (affichés s'ils sont renseignés)"),
  url('meetUrl', 'Lien de rendez-vous Google Meet'),
  url('facebook', 'Facebook'),
  url('tiktok', 'TikTok'),
  url('instagram', 'Instagram'),
  url('youtube', 'YouTube'),
  t('tagline', 'Phrase du pied de page'),
];
const SOCIAL_KEYS = ['facebook', 'tiktok', 'instagram', 'youtube'];

// Les réglages sont stockés « à plat » en base (facebook, tiktok… au premier niveau).
// Cette fonction les fusionne avec les valeurs par défaut du site, après nettoyage.
export const cleanSite = (v, defaults) => {
  const src = v && typeof v === 'object' ? v : {};
  const out = { ...defaults, social: { ...defaults.social } };
  for (const f of SITE_FIELDS) {
    if (!(f.key in src)) continue;
    if (SOCIAL_KEYS.includes(f.key)) out.social[f.key] = safeUrl(src[f.key]);
    else out[f.key] = cleanValue(f, src[f.key]);
  }
  out.whatsappNumber = out.whatsappNumber.replace(/\D/g, '');
  out.phoneNumber = (out.phoneNumber || '').replace(/\D/g, '');
  return out;
};

// Passage de l'objet site (social imbriqué) au format plat stocké en base / édité dans l'admin.
export const flattenSite = (site) => ({ ...site, ...site.social, social: undefined });
