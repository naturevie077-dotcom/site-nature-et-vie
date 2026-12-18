// Informations par défaut du site. Elles sont modifiables dans l'administration
// (« Informations ») : ce qui est enregistré là-bas remplace ces valeurs.
// Numéros : chiffres uniquement, indicatif inclus, sans « + » ni espaces.

export const defaultSite = {
  name: 'Nature et Vie',
  legalName: 'Nature et Vie Group',
  signature: 'Dieu est le CEO.',
  tagline: 'Vivre mieux, naturellement.',
  rccm: 'CI-ABJ-03-2025-B13-04091',
  year: 2026,

  address: 'Angré, base CEI',
  city: 'Abidjan',
  country: "Côte d'Ivoire",
  hours: '',

  // Bandeau bordeaux en haut du site
  announcement: 'Livraison à domicile à Abidjan · Paiement Wave, Orange Money, MTN, Moov',
  // Appels et WhatsApp (le même numéro par défaut)
  phoneNumber: '2250787592474',
  phoneDisplay: '+225 07 87 59 24 74',
  whatsappNumber: '2250787592474',
  whatsappDisplay: '+225 07 87 59 24 74',
  email: 'naturevie077@gmail.com',
  meetUrl: '',

  social: { facebook: '', tiktok: '', instagram: '', youtube: '' },

  // Phrase facultative en bas de page et sur les fiches produit (vide = rien ne s'affiche).
  disclaimer: '',
};

// Gammes de la boutique. `slug` sert dans l'adresse : /boutique/?gamme=tisanes
export const GAMMES = [
  { slug: 'complements-alimentaires', label: 'Compléments alimentaires', text: 'Fruits, plantes et extraits végétaux.', image: '/assets/gamme-complements.jpg' },
  { slug: 'tisanes', label: 'Tisanes', text: 'Des infusions pour le rituel du quotidien.', image: '/assets/gamme-tisanes.jpg' },
  { slug: 'cafes-nutritifs', label: 'Cafés nutritifs', text: 'Le plaisir du café, enrichi naturellement.', image: '/assets/gamme-cafes.jpg' },
  { slug: 'solutions-innovantes', label: 'Solutions innovantes', text: 'Des formules nouvelles, choisies avec exigence.', image: '/assets/gamme-innovantes.jpg' },
];

export const gammeSlug = (label) =>
  (label || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const maisonLinks = [
  { href: '/la-maison/', label: 'La Maison' },
  { href: '/mission/', label: 'Notre mission' },
  { href: '/votre-sante/', label: 'Votre santé' },
  { href: '/distribution/', label: 'Devenir distributeur' },
];

export const helpLinks = [
  { href: '/faq/', label: 'Questions fréquentes' },
  { href: '/livraison/', label: 'Livraison et paiement' },
  { href: '/contact/', label: 'Nous contacter' },
  { href: '/compte/', label: 'Mon compte' },
];

export const legalLinks = [
  { href: '/mentions-legales/', label: 'Mentions légales' },
  { href: '/cgv/', label: 'Conditions de vente' },
  { href: '/confidentialite/', label: 'Confidentialité' },
  { href: '/cookies/', label: 'Cookies' },
];

const digits = (s) => (s || '').replace(/\D/g, '');

export const hasWhatsapp = (site) => digits(site.whatsappNumber) !== '';
export const hasPhone = (site) => digits(site.phoneNumber || site.whatsappNumber) !== '';

// Lien d'appel ; tant que le numéro est vide : page Contact.
export function phoneLink(site) {
  const n = digits(site.phoneNumber || site.whatsappNumber);
  return n ? `tel:+${n}` : '/contact/';
}

// Numéro affiché pour les appels.
export const phoneText = (site) => site.phoneDisplay || site.whatsappDisplay || '';

// Lien WhatsApp avec message prérempli. Tant que le numéro est vide : page Contact.
export function whatsappLink(site, message = '') {
  if (!hasWhatsapp(site)) return '/contact/';
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits(site.whatsappNumber)}${text}`;
}

// Lien externe d'un réseau social, ou page Contact tant qu'il n'est pas renseigné.
export const socialLink = (site, key) => site.social?.[key] || '/contact/';
