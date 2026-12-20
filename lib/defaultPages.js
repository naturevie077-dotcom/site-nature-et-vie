// Contenu d'origine des pages, sous forme de blocs.
// Il s'affiche tant que rien n'a été publié dans l'administration (et si la base est injoignable).
// Chaque bloc est décrit dans lib/blocks.js.

const blk = (id, type, props) => ({ id, type, ...props });

const home = [
  blk('hm01', 'hero', {
    kind: 'home', image: '/assets/foret.jpg', imageAlt: "Vue aérienne d'une forêt tropicale sous un ciel lumineux",
    imagePosition: 'center 50%', height: '520', label: '',
    title: 'Les plus belles ressources de la nature, choisies avec exigence.',
    text: 'Compléments alimentaires, tisanes et solutions naturelles : composition, origine et prix affichés pour chaque produit.',
    buttonLabel: 'Découvrir la boutique', buttonHref: '/boutique/',
    secondaryLabel: 'Parler à un conseiller', secondaryHref: 'whatsapp:Bonjour Nature et Vie, j’aimerais être conseillé(e).',
    rotation: true, layout: 'product', interval: '6',
    slides: [
      {
        "label": "100 % naturel · 7 cellules souches végétales",
        "title": "Régénérez vos cellules à la source.",
        "highlight": "source",
        "highlightWords": "à la source, en profondeur, de l’intérieur",
        "text": "7 cellules souches végétales. Votre énergie revient.",
        "image": "/assets/banniere/sg9.jpg",
        "imageAlt": "Boîte de SG9 Plus Advanced entourée de fruits rouges",
        "imagePosition": "right center",
        "imageStyle": "cover",
        "buttonLabel": "Découvrir le produit",
        "buttonHref": "/boutique/produit/sg9-plus-advanced/",
        "secondaryLabel": "Commander sur WhatsApp",
        "secondaryHref": "whatsapp:Bonjour Nature et Vie, je souhaite commander le SG9 Plus Advanced."
      },
      {
        "label": "La tisane du guerrier",
        "title": "Faites revenir l’énergie et le désir.",
        "highlight": "énergie",
        "highlightWords": "la vitalité, la force",
        "text": "Dix plantes. Réveillez le lion en vous.",
        "image": "/assets/banniere/lion-power-boite.jpg",
        "imageMobile": "/assets/banniere/lion-power-boite-telephone.jpg",
        "imageAlt": "Boîte de tisane Lion Power, la tisane du guerrier",
        "imagePosition": "right center",
        "imageStyle": "cover",
        "buttonLabel": "Découvrir le produit",
        "buttonHref": "/boutique/produit/lion-power/",
        "secondaryLabel": "Commander sur WhatsApp",
        "secondaryHref": "whatsapp:Bonjour Nature et Vie, je souhaite commander Lion Power."
      },
      {
        "label": "Tension · cholestérol · sucre",
        "title": "Un sang plus fluide, chaque jour.",
        "highlight": "fluide",
        "highlightWords": "propre, sain",
        "text": "Tension, cholestérol, sucre : reprenez la main.",
        "image": "/assets/banniere/laveur-de-sang.jpg",
        "imageAlt": "Boîte de Laveur de sang à côté de raisin noir et de feuilles fraîches",
        "imagePosition": "right center",
        "imageStyle": "cover",
        "buttonLabel": "Découvrir le produit",
        "buttonHref": "/boutique/produit/?p=laveur-de-sang",
        "secondaryLabel": "Commander sur WhatsApp",
        "secondaryHref": "whatsapp:Bonjour Nature et Vie, je souhaite commander le Laveur de sang."
      },
      {
        "label": "Prostate · confort urinaire",
        "title": "Urinez plus librement.",
        "highlight": "librement",
        "highlightWords": "facilement, sereinement",
        "text": "Moins de réveils la nuit, plus de liberté le jour.",
        "image": "/assets/banniere/booster-prostate.jpg",
        "imageMobile": "/assets/banniere/booster-prostate-telephone.jpg",
        "imageAlt": "Boîte de Booster Prostate sur un plateau en bois avec des plantes",
        "imagePosition": "right top",
        "imageStyle": "cover",
        "buttonLabel": "Découvrir le produit",
        "buttonHref": "/boutique/produit/?p=booster-prota",
        "secondaryLabel": "Commander sur WhatsApp",
        "secondaryHref": "whatsapp:Bonjour Nature et Vie, je souhaite commander le Booster Prostate."
      }
    ],
  }),
  blk('hm02', 'trust', {
    theme: 'cream',
    items: [
      { icon: 'truck', title: 'Livraison', text: "À Abidjan, dans toute la Côte d'Ivoire et au-delà." },
      { icon: 'chat', title: 'Un conseiller à vos côtés', text: 'Par WhatsApp ou par téléphone, avant et après l’achat.' },
      { icon: 'doc', title: 'Transparence', text: 'Composition, origine et prix affichés pour chaque produit.' },
      { icon: 'shield', title: 'Commande confirmée', text: 'Disponibilité et livraison validées avec vous avant l’envoi.' },
    ],
    tightTop: false,
  }),
  blk('hm03', 'products', {
    theme: 'light', label: 'La boutique', title: 'Nos produits', intro: 'Une sélection rigoureuse, présentée avec sa composition et son origine.',
    gamme: '', limit: '4', buttonLabel: 'Voir toute la boutique', buttonHref: '/boutique/', tightTop: false,
  }),
  blk('hm04', 'grid', {
    theme: 'cream', style: 'cards', label: 'Nos gammes', title: 'Quatre univers, une même exigence.', intro: '',
    items: [
      ['Compléments alimentaires', 'complements-alimentaires', 'gamme-complements', 'Capsules, gingembre et citron sur un plan de travail en marbre'],
      ['Tisanes', 'tisanes', 'gamme-tisanes', 'Tasse remplie de plantes séchées pour tisane'],
      ['Cafés nutritifs', 'cafes-nutritifs', 'gamme-cafes', 'Tasse de café blanche entourée de grains et de feuilles'],
      ['Solutions innovantes', 'solutions-innovantes', 'gamme-innovantes', 'Flacon en verre ambré avec pipette, devant des feuillages'],
    ].map(([title, id, file, imageAlt]) => ({ icon: 'none', number: '', title, text: '', image: `/assets/${file}.jpg`, imageAlt, href: `/boutique/?gamme=${id}` })),
    buttonLabel: '', buttonHref: '', tightTop: false,
  }),
  blk('hm05', 'split', {
    theme: 'light', label: 'La Maison', title: 'Le meilleur de la nature, au service de votre vie.',
    paragraphs:
      "Née à Abidjan, Nature et Vie réunit ce que le monde végétal offre de plus précieux : compléments alimentaires, tisanes et cafés nutritifs, choisis pour la pureté de leurs ingrédients et l'exigence de leur fabrication.\n\nIci, un produit ne se vend pas : il se recommande. Chaque personne est écoutée, conseillée, puis suivie dans la durée, avec l'attention que l'on doit à un proche.",
    paragraphStyle: 'plain', signature: 'Dieu est le CEO.',
    image: '/assets/direction.jpg', imageAlt: 'Trois hommes en costume sombre, bras croisés, devant une ligne de gratte-ciel',
    imageSide: 'left', frame: 'gold', ratio: '1 / 1', imagePosition: 'center 30%', facts: [], buttonLabel: 'Découvrir la Maison', buttonHref: '/la-maison/', tightTop: false,
  }),
  blk('hm06', 'split', {
    theme: 'cream', label: "L'exigence de qualité", title: "De la source à vos mains, rien n'est laissé au hasard.",
    paragraphs:
      "Chaque solution entre dans notre sélection pour la qualité irréprochable de ses ingrédients. Pour chacun de nos produits, nous affichons sa composition complète et son origine de fabrication.",
    paragraphStyle: 'plain', signature: '',
    image: '/assets/ingredients.jpg', imageAlt: 'Fruits, baies, amandes et feuilles posés sur une table en bois',
    imageSide: 'right', frame: 'plain', ratio: '5 / 4', imagePosition: 'center 50%',
    facts: [
      { title: 'Composition', text: 'affichée en toute transparence' },
      { title: 'Origine', text: 'fabrication en Malaisie et en France' },
      { title: 'Conseil', text: "personnalisé avant et après l'achat" },
    ],
    buttonLabel: '', buttonHref: '', tightTop: false,
  }),
  blk('hm07', 'grid', {
    theme: 'dark', style: 'topline', label: 'Le conseil', title: 'Un conseil personnalisé, à chaque étape.', intro: '',
    items: [
      { icon: 'none', number: '', title: 'Par WhatsApp ou par téléphone', text: "Un conseiller vous écoute et vous oriente vers la solution adaptée à votre besoin.", image: '', imageAlt: '', href: '' },
      { icon: 'none', number: '', title: 'En visio', text: 'Des rencontres en visioconférence pour répondre à vos questions en profondeur.', image: '', imageAlt: '', href: '' },
    ],
    buttonLabel: 'Parler à un conseiller', buttonHref: '/contact/', tightTop: false,
  }),
  blk('hm08', 'tags', {
    theme: 'cream', label: 'Notre rayonnement', title: "D'Abidjan, jusqu'à vous.",
    text: "Livraison à domicile à Abidjan, expédition dans toute la Côte d'Ivoire et au-delà des frontières. Où que vous soyez, nous vous servons avec la même exigence.",
    items: ["Côte d'Ivoire", 'Gabon', 'Congo', 'Togo', 'Mali', 'Mayotte', 'France'].map((text) => ({ text })), tightTop: false,
  }),
];
const maison = [
  blk('ma01', 'hero', { kind: 'page', image: '/assets/foret.jpg', imageAlt: '', imagePosition: 'center 70%', height: '520', label: 'La Maison', title: "Une maison née de la foi et de l'exigence.", text: '', buttonLabel: '', buttonHref: '' }),
  blk('ma02', 'split', {
    theme: 'light', label: 'Notre histoire', title: 'Une conviction devenue maison.',
    paragraphs:
      "Nature et Vie Group est née à Abidjan d'une vocation claire : rendre accessibles les plus belles ressources du monde végétal, sous la forme de compléments alimentaires, de tisanes, de cafés nutritifs et de solutions naturelles innovantes.\n\nLa nature recèle des trésors d'une richesse rare. Encore faut-il savoir les choisir avec discernement et les transmettre avec soin. C'est à cet art que nous consacrons notre maison, avec la conviction que prendre soin d'une personne, c'est prendre soin de son corps, de son âme et de son esprit.",
    paragraphStyle: 'plain', signature: '',
    image: '/assets/direction.jpg', imageAlt: 'Trois hommes en costume sombre, bras croisés, devant une ligne de gratte-ciel',
    imageSide: 'right', frame: 'plain', ratio: '1 / 1', imagePosition: 'center 30%', facts: [], buttonLabel: '', buttonHref: '', tightTop: false,
  }),
  blk('ma03', 'text', {
    theme: 'dark', label: 'Notre foi', title: 'Dieu est le CEO.', size: 'large',
    paragraphs:
      "Nature et Vie est une entreprise fondée sur la foi chrétienne. Nous croyons en Dieu le Père, Créateur du ciel et de la terre, en Jésus-Christ, notre Sauveur et Seigneur, et au Saint-Esprit, qui nous guide et nous inspire dans chacune de nos décisions.\n\nNous travaillons sous Son regard. C'est pourquoi nous nous devons de donner le meilleur de nous-mêmes, et de servir avec excellence chaque personne placée sur notre chemin.",
    rule: true, buttonLabel: '', buttonHref: '', tightTop: false,
  }),
  blk('ma04', 'grid', {
    theme: 'light', style: 'topline', label: 'Nos engagements', title: 'Nos engagements envers vous.', intro: '',
    items: [
      ['Une qualité vérifiée', 'Des produits soigneusement sélectionnés et rigoureusement vérifiés.'],
      ['Un conseil personnel', "Un conseiller attentif et compétent, avant et après l'achat."],
      ['Une transparence totale', "Sur nos prix, nos compositions et nos origines, sans la moindre zone d'ombre."],
      ['Un service élégant', 'Ponctualité, élégance et respect absolu, à chaque échange.'],
    ].map(([title, text]) => ({ icon: 'none', number: '', title, text, image: '', imageAlt: '', href: '' })),
    buttonLabel: '', buttonHref: '', tightTop: false,
  }),
  blk('ma05', 'quote', { theme: 'cream', text: '« Tout ce que vous faites, faites-le de tout votre cœur, comme pour le Seigneur et non pour des hommes. »', reference: 'Colossiens 3:23', buttonLabel: 'Découvrir notre mission', buttonHref: '/mission/', tightTop: false }),
];

const mission = [
  blk('mi01', 'hero', { kind: 'page', image: '/assets/foret.jpg', imageAlt: '', imagePosition: 'center 30%', height: '520', label: 'Notre mission', title: 'Restaurer des vies, dans toutes leurs dimensions.', text: '', buttonLabel: '', buttonHref: '' }),
  blk('mi02', 'grid', {
    theme: 'light', style: 'steps', label: '', title: '', intro: "Une triple démarche, indissociable : prendre soin du corps, de l'âme et de l'esprit.",
    items: [
      ['01', "L'Évangile", 'Annoncer la Bonne Nouvelle de Jésus-Christ, venu dans ce monde pour nous donner la vie en abondance.'],
      ['02', 'La sagesse du bien-être', 'Partager les conseils bibliques qui permettent de vivre heureux, en paix et en pleine santé.'],
      ['03', "L'excellence naturelle", "Présenter des solutions naturelles innovantes, sélectionnées avec rigueur, qui aident le corps à se régénérer à la source."],
    ].map(([number, title, text]) => ({ icon: 'none', number, title, text, image: '', imageAlt: '', href: '' })),
    buttonLabel: '', buttonHref: '', tightTop: false,
  }),
  blk('mi03', 'split', {
    theme: 'dark', label: 'Notre vision', title: 'Devenir une référence mondiale de la santé et de la spiritualité chrétienne.',
    paragraphs: "Porter un domaine unique, où le soin du corps rejoint celui de l'esprit.\n\nVoir des millions d'hommes et de femmes, à travers le monde, retrouver la joie de vivre pleinement la vie que Dieu leur donne.",
    paragraphStyle: 'bordered', signature: '', image: '', imageAlt: '', imageSide: 'left', frame: 'plain', ratio: '4 / 5', imagePosition: 'center 50%',
    facts: [], buttonLabel: '', buttonHref: '', tightTop: false,
  }),
  blk('mi04', 'grid', {
    theme: 'light', style: 'values', label: 'Nos valeurs', title: 'Le socle de chacune de nos décisions.', intro: '',
    items: [
      ['Performance', "Nous visons l'excellence dans chaque action, avec des objectifs ambitieux et mesurables, atteints avec rigueur et constance."],
      ['Intégrité', 'Nous disons la vérité, tenons nos engagements et agissons avec droiture, devant les hommes comme devant Dieu.'],
      ['Innovation', 'Nous cultivons la curiosité, l’audace et la créativité pour proposer des solutions toujours plus pertinentes.'],
      ['Transparence', "Nous communiquons avec clarté et honnêteté. Rien n'est caché de ce qui doit être dit."],
      ['Empathie', 'Nous écoutons et comprenons les besoins de chacun. Chaque personne est accueillie avec attention, dignité et respect.'],
      ['Bienveillance', 'Nous voulons le bien réel et durable de nos clients. Nos paroles construisent, nos actes encouragent.'],
    ].map(([title, text]) => ({ icon: 'none', number: '', title, text, image: '', imageAlt: '', href: '' })),
    buttonLabel: '', buttonHref: '', tightTop: false,
  }),
  blk('mi05', 'quote', { theme: 'cream', text: '« Que tout ce que vous faites soit fait avec amour. »', reference: '1 Corinthiens 16:14', buttonLabel: 'Découvrir la boutique', buttonHref: '/boutique/', tightTop: false }),
];

const contact = [
  blk('co02', 'contact', { lead: "Chaque échange commence par l'écoute. Dites-nous ce que vous recherchez, un conseiller vous répond avec clarté." }),
];

export const defaultPages = { home, 'la-maison': maison, mission, contact };

export const PAGE_LIST = [
  ['home', 'Accueil (boutique)', '/'],
  ['la-maison', 'La Maison', '/la-maison/'],
  ['mission', 'Mission', '/mission/'],
  ['contact', 'Contact', '/contact/'],
];
