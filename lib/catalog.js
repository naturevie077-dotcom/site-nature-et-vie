// Catalogue de la boutique.
//
// Aujourd'hui : produits écrits ci-dessous (site statique, sans base de données).
// Demain : dès que Supabase est configuré et que la table `products` existe
// (supabase/shop.sql), les produits sont lus depuis la base et remplacent cette liste.
// Les pages de la boutique ne changent pas : elles ne connaissent que ce format.
//
// Format d'un produit :
//   id, slug        identifiant et fin d'adresse (lettres minuscules, chiffres, tirets)
//   name            nom du produit
//   category        gamme (sert aux filtres)
//   tagline         une phrase sous le nom
//   details         3 à 5 courtes lignes affichées discrètement sur la carte
//   description     paragraphe de la fiche produit
//   composition     [{ title, text }] composition détaillée
//   usage           mode d'emploi (une phrase)
//   cautions        précautions d'emploi (liste de phrases)
//   gallery         photos supplémentaires de la fiche (la première = image)
//   packshot        true si la photo est sur fond blanc (le blanc se fond dans la page)
//   origin          origine de fabrication
//   price           prix de référence en FCFA (nombre entier) — null tant qu'il n'est pas fixé
//   promoType       'percent' | 'amount' | '' (pas de promotion)
//   promoValue      valeur de la remise (pourcentage, ou montant en FCFA selon promoType)
//   promoLabel      libellé affiché à côté du prix (facultatif, ex. « Offre de lancement »)
//   promoEndsAt     fin de la promotion (ISO) — vide = tant qu'elle n'est pas retirée
//   unit            « la boîte », « le sachet »…
//   image           adresse de la photo ('' = logo sur fond ivoire)
//   status          'available' (achetable) | 'soon' (bientôt) | 'hidden' (masqué)
//
// Règles de contenu : aucune promesse de guérison, aucune liste de maladies,
// rien d'inventé (chiffres, prix, vertus). Ce qui manque reste vide.

import { oneOf, safeMedia, text } from './safe';

const RAW_PRODUCTS = [
  {
    id: 'sg9-plus-advanced',
    slug: 'sg9-plus-advanced',
    name: 'SG9 Plus Advanced',
    category: 'Compléments alimentaires',
    tagline: 'Mélange de baies et de cassis, 7 cellules souches végétales',
    details: [
      'Extraits de cellules souches végétales de sureau, framboise, mûre, myrtille, fraise, pomme et raisin',
      'Enrichi de feuille de sanna, sacha inchi et gingembre',
      'Fabrication en Malaisie et en France',
      'Boîte de 15 sachets de 3 g',
    ],
    description:
      "SG9 Plus Advanced réunit des extraits de cellules souches végétales et une sélection d'ingrédients naturels. Sa composition complète et son origine de fabrication sont indiquées sur cette fiche.",
    composition: [
      { title: 'Extraits de cellules souches végétales', text: 'sureau, framboise, mûre, myrtille, fraise, pomme, raisin.' },
      { title: 'Autres ingrédients', text: 'feuille de sanna, sacha inchi, fruit kulim, gac fruit, champignon au lait de tigre, moustache de chat, pecah beling, cardamome, gingembre, cassis, maïs, maltodextrine.' },
    ],
    usage: '',
    cautions: [],
    origin: 'Fabrication en Malaisie et en France',
    price: 35000,
    unit: 'la boîte de 15 sachets',
    image: '/assets/sg9-plus-advanced.jpg',
    gallery: ['/assets/sg9-plus-advanced.jpg'],
    packshot: true,
    status: 'available',
  },
  {
    id: 'lion-power',
    slug: 'lion-power',
    name: 'Lion Power',
    category: 'Tisanes',
    tagline: 'La tisane du guerrier',
    details: [
      "Dix plantes pour faire revenir l'énergie, l'endurance et le désir, naturellement.",
      "Dix plantes : maca noire et rouge, ginseng, damiana, cuscute, gingembre, gingembre noir, épimédium, muira puama, ashwagandha, goji",
      "20 sachets individuels de 2 g, soit 40 g",
      "1 sachet dans 200 à 250 ml d’eau chaude, 8 à 10 minutes d’infusion",
      "Sans additif, sans conservateur, sans colorant",
    ],
    description:
      "Il y a des nuits où la ville dort mais où quelque chose en vous reste éveillé. Une tension, une envie, un feu qui refuse de s'éteindre : on l'appelle la force du lion. Elle sommeille en chaque homme, parfois écrasée par la fatigue, le stress, les années qui filent trop vite.\\n\\n" +
      "Lion Power réunit dix plantes en un seul sachet pour chasser la fatigue, faire revenir la vitalité, la force et l'endurance, et réveiller le désir. Le ginseng remonte comme une décharge d'énergie pure. La maca noire et rouge, venue des hauteurs des Andes, muscle l'endurance. Le gingembre noir et l'épimédium sont des plantes que les guerriers d'autrefois gardaient comme des secrets de famille. La damiana réveille le désir, la muira puama redonne du tonus, l'ashwagandha aide à mieux résister au stress, et le goji blinde votre immunité comme une armure invisible.\\n\\n" +
      "Un sachet, de l'eau frémissante, huit à dix minutes d'attente : le liquide ambré fume dans votre tasse, les arômes chauds et terreux du ginseng se mêlent à la pointe épicée du gingembre et à la douceur du goji. Un rituel simple, qui s'intègre à une routine sportive, professionnelle ou de récupération. Elle s'adresse aux hommes de 25 à 55 ans en quête d'un coup de boost naturel.\\n\\n" +
      "Dix plantes, une seule mission : vous rendre à vous-même. 100 % naturel, sans additif, sans conservateur, sans colorant. Nature et Vie : on ne vous promet pas, on vous le prouve.",
    composition: [
      { title: 'Plantes', text: "racine de maca noire et rouge (Lepidium meyenii), racine de ginseng (Panax ginseng), feuille de damiana (Turnera diffusa), graine de cuscute (Cuscuta chinensis), racine de gingembre (Zingiber officinale), racine de gingembre noir (Kaempferia parviflora), feuille d’épimédium (Epimedium), écorce de muira puama (Ptychopetalum olacoides), racine d’ashwagandha (Withania somnifera), baie de goji (Lycium barbarum)." },
    ],
    usage: "Verser 200 à 250 ml d’eau chaude sur 1 sachet, laisser infuser 8 à 10 minutes. À déguster 1 à 2 tasses par jour.",
    cautions: [
      "Réservé aux adultes de plus de 18 ans.",
      "Vous avez un problème de santé ou suivez un traitement ? Demandez l’avis d’un professionnel de santé avant.",
      "Déconseillé pendant la grossesse et l’allaitement.",
      "Tenir hors de portée des enfants. Conserver au sec, au frais et à l’abri de la lumière, et bien refermer le sachet après chaque usage.",
    ],
    origin: 'Nature et Vie',
    price: 8000,
    unit: 'les 20 sachets',
    image: '/assets/lion-power-recto.jpg',
    gallery: ['/assets/lion-power-recto.jpg', '/assets/lion-power-verso.jpg'],
    packshot: false,
    status: 'available',
  },
  { id: 'soon-cafes', slug: 'cafes-nutritifs', name: 'Cafés nutritifs', category: 'Cafés nutritifs', tagline: 'Prochainement', details: [], description: '', composition: [], origin: '', price: null, unit: '', image: '/assets/gamme-cafes.jpg', status: 'soon' },
  { id: 'soon-innovantes', slug: 'solutions-innovantes', name: 'Solutions innovantes', category: 'Solutions innovantes', tagline: 'Prochainement', details: [], description: '', composition: [], origin: '', price: null, unit: '', image: '/assets/gamme-innovantes.jpg', status: 'soon' },
];

// Calcule le prix après remise (pourcentage ou montant fixe en FCFA).
// Renvoie null si aucune promotion n'est active : type ou valeur absents/invalides,
// prix de référence absent, ou date de fin dépassée.
function computePromo(listPrice, type, value, label, endsAt) {
  if (!listPrice || (type !== 'percent' && type !== 'amount')) return null;
  const v = Number(value);
  if (!Number.isFinite(v) || v <= 0) return null;
  if (endsAt) {
    const t = new Date(endsAt).getTime();
    if (!Number.isFinite(t) || t <= Date.now()) return null;
  }
  const cappedValue = type === 'percent' ? Math.min(v, 90) : Math.min(v, listPrice - 1);
  const discount = Math.round(type === 'percent' ? (listPrice * cappedValue) / 100 : cappedValue);
  const price = Math.max(1, listPrice - discount);
  if (price >= listPrice) return null;
  return { type, value: cappedValue, label: text(label, 60), endsAt: endsAt || '', price, percentOff: Math.round(((listPrice - price) / listPrice) * 100) };
}

// Nettoie un produit venant de la base (ou de l'administration).
export function normalizeProduct(raw) {
  const p = raw && typeof raw === 'object' ? raw : {};
  const slug = /^[a-z0-9-]{1,60}$/.test(p.slug || '') ? p.slug : '';
  if (!slug) return null;
  const listPrice = Number.isFinite(Number(p.price)) && Number(p.price) > 0 ? Math.round(Number(p.price)) : null;
  const promo = computePromo(
    listPrice,
    p.promo_type ?? p.promoType,
    p.promo_value ?? p.promoValue,
    p.promo_label ?? p.promoLabel,
    p.promo_ends_at ?? p.promoEndsAt,
  );
  return {
    id: text(String(p.id ?? slug), 60),
    slug,
    name: text(p.name, 120),
    category: text(p.category, 60),
    tagline: text(p.tagline, 160),
    details: (Array.isArray(p.details) ? p.details : []).slice(0, 5).map((d) => text(d, 200)).filter(Boolean),
    description: text(p.description, 3000),
    composition: (Array.isArray(p.composition) ? p.composition : []).slice(0, 8).map((c) => ({ title: text(c?.title, 120), text: text(c?.text, 800) })),
    usage: text(p.usage, 600),
    cautions: (Array.isArray(p.cautions) ? p.cautions : []).slice(0, 8).map((c) => text(c, 240)).filter(Boolean),
    origin: text(p.origin, 160),
    price: promo ? promo.price : listPrice,
    listPrice,
    promo,
    unit: text(p.unit, 40),
    image: safeMedia(p.image ?? p.image_url),
    gallery: (Array.isArray(p.gallery) ? p.gallery : []).slice(0, 6).map(safeMedia).filter(Boolean),
    packshot: p.packshot === true,
    status: oneOf(p.status, ['available', 'soon', 'hidden'], 'soon'),
  };
}

// Produits du fichier, passés par le même nettoyage que ceux de la base.
export const staticProducts = RAW_PRODUCTS.map(normalizeProduct).filter(Boolean);

// Recherche simple (sans accents ni majuscules) dans le nom, la gamme, la phrase et les lignes de détail.
const fold = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export function searchProducts(products, query) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products
    .filter((p) => p.status !== 'hidden')
    .map((p) => {
      const name = fold(p.name);
      const rest = fold([p.category, p.tagline, ...p.details, p.description].join(' '));
      let score = 0;
      for (const w of words) {
        if (name.includes(w)) score += 3;
        else if (rest.includes(w)) score += 1;
        else return null;
      }
      return { p, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}

export const isBuyable = (p) => p.status === 'available' && p.price != null;
// Disponible mais prix communiqué par un conseiller (tant que le prix n'est pas renseigné).
export const isPriceOnRequest = (p) => p.status === 'available' && p.price == null;

// 35000 -> « 35 000 » (espace insécable pour éviter les retours à la ligne)
export const formatPrice = (n) => new Intl.NumberFormat('fr-FR').format(n).replace(/[  ]/g, ' ');

// Produits du fichier : ils ont chacun une vraie page prérendue (indexable par les moteurs).
// Les produits ajoutés plus tard dans la base utilisent la page de secours « ?p=… ».
const PRERENDERED = new Set(RAW_PRODUCTS.filter((p) => p.status === 'available').map((p) => p.slug));

export const productUrl = (p) =>
  PRERENDERED.has(p.slug) ? `/boutique/produit/${p.slug}/` : `/boutique/produit/?p=${encodeURIComponent(p.slug)}`;

// Message WhatsApp pour un produit ou pour tout le panier.
export function orderMessage(lines) {
  if (!lines.length) return 'Bonjour Nature et Vie, je souhaite des renseignements sur vos produits.';
  if (lines.length === 1 && lines[0].product.price == null) {
    return `Bonjour Nature et Vie, je souhaite connaître la disponibilité, le prix et la livraison de : ${lines[0].product.name}.`;
  }
  if (lines.length === 1 && lines[0].qty === 1) {
    const { product } = lines[0];
    return `Bonjour Nature et Vie, je souhaite commander : ${product.name}${product.price ? ` (${formatPrice(product.price)} FCFA)` : ''}. Pouvez-vous me confirmer la disponibilité et la livraison ?`;
  }
  const rows = lines.map(({ product, qty }) => `- ${qty} × ${product.name}${product.price ? ` (${formatPrice(product.price)} FCFA)` : ''}`);
  const total = lines.reduce((s, { product, qty }) => s + (product.price || 0) * qty, 0);
  return ['Bonjour Nature et Vie, je souhaite commander :', ...rows, total ? `Total : ${formatPrice(total)} FCFA` : '', 'Pouvez-vous me confirmer la disponibilité et la livraison ?']
    .filter(Boolean)
    .join('\n');
}
