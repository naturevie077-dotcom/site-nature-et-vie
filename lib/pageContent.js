// Pages à mise en page fixe (« Votre santé » et « Distribution ») : leurs textes, images
// et listes sont modifiables dans l'administration (Pages du site).
// Les valeurs ci-dessous sont celles du site d'origine ; elles s'affichent tant que rien n'est publié.

import { cleanFields, FIELD } from './blocks';

const { t, ta, img, url, sel, list } = FIELD;

export const ICON_OPTIONS = [
  ['medal', 'Médaille'], ['doc', 'Document'], ['layers', 'Gammes'], ['chat', 'Discussion'], ['globe', 'Globe'],
  ['heart', 'Cœur'], ['talk', 'Échange'], ['hand', 'Poignée de main'], ['box', 'Colis'], ['check', 'Validation'],
];

/* ───────── Votre santé ───────── */
const SANTE_FIELDS = [
  img('heroImage', 'Image du bandeau'),
  t('heroAlt', "Description de l'image du bandeau"),
  t('heroLabel', 'Petit libellé du bandeau'),
  t('heroTitle', 'Titre du bandeau'),
  ta('notice', 'Mention importante (bandeau sous l’ouverture)', { rows: 3 }),
  ta('intro', 'Phrase d’introduction', { rows: 3 }),
  t('prevTitle', 'Titre « Prendre soin de soi »'),
  ta('prevText', 'Texte (une ligne vide entre chaque paragraphe)', { rows: 8 }),
  t('prevLink', 'Texte du lien vers les gammes'),
  list('ranges', 'Cartes des gammes (les 2 premières en haut, les suivantes en bandeau)', [
    t('anchor', 'Ancre de la gamme (ex. tisanes)'), t('title', 'Titre'), ta('text', 'Texte', { rows: 3 }),
    img('image', 'Image'), t('alt', "Description de l'image"), t('cta', 'Texte du bouton'),
  ], 'title', 6),
  img('stripImage', 'Grande image du bandeau des gammes'),
  t('stripAlt', "Description de l'image"),
  t('supportTitle', 'Titre « Un accompagnement »'),
  ta('supportText', 'Texte', { rows: 3 }),
  list('support', 'Deux grandes cartes', [
    t('title', 'Titre'), ta('text', 'Texte', { rows: 3 }), img('image', 'Image'), url('href', 'Lien'), t('cta', 'Texte du lien'),
  ], 'title', 4),
  t('linksTitle', 'Titre « Aller plus loin »'),
  list('links', 'Liens « Aller plus loin »', [t('label', 'Libellé'), url('href', 'Adresse')], 'label', 12),
];

const SANTE_DEFAULTS = {
  heroImage: '/assets/sante-hero.jpg',
  heroAlt: 'Femme assise en position de méditation sur une plage, face à la mer',
  heroLabel: 'Votre santé',
  heroTitle: 'Nous vous accompagnons dans votre parcours de bien‑être.',
  notice: "Important : nos produits sont des compléments alimentaires. Ils ne remplacent ni un traitement, ni l'avis de votre médecin ou de votre professionnel de santé.",
  intro: 'Votre bien-être est au cœur de notre maison. Nous sélectionnons des solutions naturelles et nous vous conseillons pour que chacun trouve ce qui lui convient.',
  prevTitle: 'Prendre soin de soi, chaque jour',
  prevText:
    "Une alimentation variée, une bonne hydratation, du mouvement et un sommeil de qualité forment les bases du bien-être. Les compléments alimentaires et les tisanes peuvent s'y ajouter, comme un geste de plus dans votre quotidien.\n\n" +
    "Chez Nature et Vie, nous prenons soin de la personne tout entière : le corps, l'âme et l'esprit. Vous trouverez ci-contre nos gammes ; nos conseillers vous aident à faire vos choix en confiance. Ces informations ne remplacent pas l'avis de votre médecin.",
  prevLink: 'Découvrir toutes nos gammes',
  ranges: [
    { anchor: 'complements-alimentaires', title: 'Compléments alimentaires', text: "Des formules à base de fruits, de plantes et d'extraits végétaux, avec composition et origine affichées.", image: '/assets/sante-complements.jpg', alt: 'Gélules de compléments alimentaires dans des coupelles blanches sur fond vert', cta: 'Voir les produits' },
    { anchor: 'tisanes', title: 'Tisanes', text: 'Des infusions de plantes choisies pour faire de la pause un rituel du quotidien.', image: '/assets/sante-plantes.jpg', alt: 'Plantes séchées sur des cuillères en bois', cta: 'Voir les produits' },
    { anchor: 'cafes-nutritifs', title: 'Cafés nutritifs', text: "Le plaisir du café, enrichi d'ingrédients naturels. Cette gamme arrive prochainement.", image: '/assets/gamme-cafes.jpg', alt: 'Tasse de café blanche entourée de grains et de feuilles', cta: 'Découvrir la gamme' },
    { anchor: 'solutions-innovantes', title: 'Solutions innovantes', text: 'Des formules nouvelles, choisies pour leur caractère inédit. Cette gamme arrive prochainement.', image: '/assets/gamme-innovantes.jpg', alt: 'Flacon en verre ambré avec pipette devant des feuillages', cta: 'Découvrir la gamme' },
  ],
  stripImage: '/assets/sante-sport.jpg',
  stripAlt: 'Femme pratiquant le yoga face à la mer',
  supportTitle: 'Un accompagnement, pas seulement des produits',
  supportText: 'Chaque personne est écoutée, conseillée, puis suivie. Nos conseillers prennent le temps de comprendre votre besoin avant toute proposition, sur WhatsApp comme en visio.',
  support: [
    { title: 'Nos produits en boutique', text: 'Composition, origine et prix affichés pour chaque produit. Commande confirmée avec un conseiller.', image: '/assets/sante-complements.jpg', href: '/boutique/', cta: 'En savoir plus' },
    { title: 'Parler à un conseiller', text: 'Posez vos questions par WhatsApp, par e-mail ou en visio : nous vous répondons avec clarté.', image: '/assets/sante-couple.jpg', href: '/contact/', cta: 'En savoir plus' },
  ],
  linksTitle: 'Aller plus loin',
  links: [
    { label: 'La Maison', href: '/la-maison/' },
    { label: 'Notre mission', href: '/mission/' },
    { label: 'La boutique', href: '/boutique/' },
    { label: 'Devenir distributeur', href: '/distribution/' },
    { label: 'Nous contacter', href: '/contact/' },
  ],
};

/* ───────── Distribution ───────── */
const DISTRIBUTION_FIELDS = [
  img('heroImage', 'Image du bandeau'),
  t('heroAlt', "Description de l'image du bandeau"),
  t('heroLabel', 'Petit libellé du bandeau'),
  t('heroTitle', 'Titre du bandeau'),
  t('introTitle', "Titre d'introduction"),
  ta('introText', 'Texte d’introduction', { rows: 5 }),
  t('whyTitle', 'Titre « Pourquoi choisir… »'),
  ta('whyText', 'Texte', { rows: 3 }),
  list('why', 'Atouts (carrousel)', [sel('icon', 'Icône', ICON_OPTIONS), t('title', 'Titre'), ta('text', 'Texte', { rows: 3 })], 'title', 9),
  t('processTitle', 'Titre des étapes'),
  ta('processLead', 'Phrase sous le titre des étapes', { rows: 2 }),
  list('steps', 'Étapes (l’image change à chaque étape)', [
    sel('icon', 'Icône', ICON_OPTIONS), t('title', 'Titre'), ta('text', 'Texte', { rows: 3 }), img('image', 'Image'), t('alt', "Description de l'image"),
  ], 'title', 8),
  ta('processNote', 'Note sous les étapes', { rows: 3 }),
  img('joinImage', 'Image « Devenir distributeur »'),
  t('joinAlt', "Description de l'image"),
  t('joinTitle', 'Titre « Devenir distributeur »'),
  t('joinSlogan', 'Phrase en italique'),
  ta('joinText', 'Texte', { rows: 4 }),
  t('joinButton', 'Texte du bouton'),
  t('regionsTitle', 'Titre « Où nous livrons »'),
  list('regions', 'Zones de livraison (onglets)', [t('label', 'Nom de la zone'), ta('text', 'Texte', { rows: 3 })], 'label', 8),
  img('regionsImage', 'Image sous les zones'),
  t('regionsAlt', "Description de l'image"),
];

const DISTRIBUTION_DEFAULTS = {
  heroImage: '/assets/distrib-hero.jpg',
  heroAlt: 'Navire porte-conteneurs vu du ciel, en pleine mer',
  heroLabel: 'Distribution',
  heroTitle: 'Un partenariat solide avec nos distributeurs est au cœur de nos priorités.',
  introTitle: 'Distribution',
  introText:
    "Nous voulons une relation directe et transparente avec chaque distributeur. Nos échanges reposent sur la confiance, la clarté des prix et des compositions, et un accompagnement avant comme après la vente. Nous avançons ensemble pour que l'arrivée de nos produits sur votre marché soit une réussite.",
  whyTitle: 'Pourquoi choisir Nature et Vie ?',
  whyText: 'Nous sélectionnons nos produits avec exigence, nous affichons leur composition et leur origine, et nous accompagnons chaque partenaire avec la même attention que nos clients.',
  why: [
    { icon: 'medal', title: 'Des produits choisis avec exigence', text: 'Chaque solution est sélectionnée pour la qualité de ses ingrédients.' },
    { icon: 'doc', title: 'Une transparence totale', text: 'Composition, origine de fabrication et prix sont affichés pour chaque produit.' },
    { icon: 'layers', title: 'Une gamme qui s’élargit', text: 'Compléments alimentaires, tisanes, cafés nutritifs et solutions innovantes.' },
    { icon: 'chat', title: 'Un conseil personnalisé', text: 'Un accompagnement avant et après l’achat, sur WhatsApp et en visio.' },
    { icon: 'globe', title: 'Une présence régionale', text: "Livraison à Abidjan et expédition en Côte d'Ivoire, au Gabon, au Congo, au Togo, au Mali, à Mayotte et en France." },
    { icon: 'heart', title: 'Une maison de valeurs', text: 'Intégrité, transparence, bienveillance : des valeurs qui guident chaque décision.' },
  ],
  processTitle: 'Comment devenir distributeur',
  processLead: 'Un parcours simple, accompagné à chaque étape par un conseiller de Nature et Vie.',
  steps: [
    { icon: 'talk', title: 'Prendre contact', text: 'Présentez-vous et décrivez votre activité avec le formulaire, par WhatsApp ou par e-mail.', image: '/assets/etape-1-contact.jpg', alt: 'Femme souriante au téléphone' },
    { icon: 'chat', title: 'Échanger avec un conseiller', text: 'Nous faisons connaissance et comprenons votre marché, vos clients et vos attentes.', image: '/assets/etape-2-echange.jpg', alt: 'Équipe réunie autour d’une table de travail' },
    { icon: 'hand', title: 'Définir les modalités', text: 'Produits, quantités, livraison et conditions sont convenus ensemble, en toute clarté.', image: '/assets/etape-3-modalites.jpg', alt: 'Poignée de main au-dessus de documents' },
    { icon: 'box', title: 'Recevoir vos produits', text: 'Votre commande est préparée et livrée, puis nous prenons de vos nouvelles.', image: '/assets/etape-4-livraison.jpg', alt: 'Cartons devant des quais de livraison' },
    { icon: 'check', title: 'Être accompagné dans la durée', text: 'Nous restons à votre écoute pour vous aider à développer vos ventes.', image: '/assets/etape-5-accompagnement.jpg', alt: 'Deux femmes travaillant ensemble sur un ordinateur' },
  ],
  processNote: '* Les modalités peuvent varier selon les produits et les pays. Contactez-nous pour connaître les conditions applicables à votre situation.',
  joinImage: '/assets/distrib-cta.jpg',
  joinAlt: 'Deux personnes se serrant la main',
  joinTitle: 'Devenir distributeur',
  joinSlogan: 'Grandissons ensemble, avec exigence et bienveillance.',
  joinText: "Vous êtes distributeur, pharmacien, détaillant ou porteur d'un projet de vente de produits naturels ? Présentez-vous : un conseiller vous répond et construit avec vous une collaboration durable.",
  joinButton: 'Nous rejoindre',
  regionsTitle: 'Où nous livrons',
  regions: [
    { label: "Côte d'Ivoire", text: "Livraison à domicile à Abidjan et expédition dans toute la Côte d'Ivoire. Votre conseiller vous confirme les délais et les frais." },
    { label: 'Afrique centrale', text: 'Gabon et Congo : nous expédions nos produits. Délais et frais de livraison sont confirmés par votre conseiller.' },
    { label: "Afrique de l'Ouest", text: 'Togo et Mali : nous expédions nos produits. Délais et frais de livraison sont confirmés par votre conseiller.' },
    { label: 'Mayotte et France', text: 'Mayotte et France : nous expédions nos produits. Les modalités sont confirmées avec votre conseiller.' },
  ],
  regionsImage: '/assets/distrib-ports.jpg',
  regionsAlt: 'Port à conteneurs vu du ciel',
};

/* ───────── Pages d'aide et pages légales ───────── */
// Variables utilisables dans les textes : {{societe}} {{rccm}} {{adresse}} {{email}} {{telephone}} {{site}}
const INFO_FIELDS = [
  t('title', 'Titre de la page'),
  ta('intro', 'Introduction', { rows: 3 }),
  list('sections', 'Sections', [t('heading', 'Titre de la section'), ta('text', 'Texte (ligne vide = nouveau paragraphe ; « - » en début de ligne = liste)', { rows: 8 })], 'heading', 20),
  t('updated', 'Dernière mise à jour (ex. novembre 2026)'),
];

const FAQ_FIELDS = [
  t('title', 'Titre de la page'),
  ta('intro', 'Introduction', { rows: 3 }),
  list('items', 'Questions', [t('question', 'Question'), ta('answer', 'Réponse', { rows: 4 })], 'question', 30),
];

const FAQ_DEFAULTS = {
  title: 'Questions fréquentes',
  intro: 'Les réponses aux questions que l’on nous pose le plus souvent. Pour toute autre demande, un conseiller vous répond avec plaisir.',
  items: [
    { question: 'Comment passer commande ?', answer: 'Ajoutez vos produits au panier, puis validez votre commande en indiquant votre lieu de livraison. Vous l’envoyez ensuite sur WhatsApp à un conseiller, qui confirme la disponibilité, le règlement et la livraison avec vous.' },
    { question: 'Faut-il un compte pour acheter ?', answer: 'Non. Le compte est facultatif : il vous permet de retrouver vos commandes et de préremplir vos coordonnées, mais vous pouvez commander sans.' },
    { question: 'Comment régler ma commande ?', answer: 'Le règlement se convient avec votre conseiller : Wave, Orange Money, MTN Mobile Money ou Moov Money. Le paiement par carte bancaire en ligne ouvrira prochainement.' },
    { question: 'Où livrez-vous ?', answer: 'Nous livrons à domicile à Abidjan et expédions dans toute la Côte d’Ivoire, ainsi qu’au Gabon, au Congo, au Togo, au Mali, à Mayotte et en France.' },
    { question: 'Quels sont les délais et les frais de livraison ?', answer: 'Ils dépendent de votre adresse et sont confirmés par votre conseiller avant l’envoi, pour que vous sachiez exactement ce que vous réglez.' },
    { question: 'Vos produits sont-ils des médicaments ?', answer: 'Non. Nos produits sont des compléments alimentaires, des tisanes et des solutions naturelles. Ils ne remplacent pas un avis médical : en cas de doute, de grossesse, d’allaitement ou de traitement en cours, demandez conseil à votre médecin.' },
    { question: 'Où trouver la composition et l’origine d’un produit ?', answer: 'Sur chaque fiche produit : composition complète, origine de fabrication, conseils d’utilisation et précautions d’emploi.' },
    { question: 'J’ai un problème avec ma commande, que faire ?', answer: 'Contactez-nous par WhatsApp ou par téléphone en indiquant votre numéro de commande. Nous trouvons une solution avec vous.' },
    { question: 'Comment vous joindre ?', answer: 'Par WhatsApp ou par téléphone au {{telephone}}, ou par e-mail à {{email}}. Vous pouvez aussi utiliser le formulaire de la page Contact.' },
    { question: 'Je souhaite devenir distributeur, comment faire ?', answer: 'Rendez-vous sur la page « Devenir distributeur » : un conseiller vous répond et construit avec vous une collaboration durable.' },
  ],
};

const LIVRAISON_DEFAULTS = {
  title: 'Livraison et paiement',
  intro: 'Chaque commande est confirmée avec un conseiller, pour que la disponibilité, le règlement et la livraison soient clairs avant l’envoi.',
  updated: 'novembre 2026',
  sections: [
    { heading: 'Comment se passe une commande', text: '- Vous choisissez vos produits et validez votre panier.\n- Vous indiquez vos coordonnées et votre lieu de livraison.\n- Vous envoyez votre commande sur WhatsApp à un conseiller.\n- Le conseiller confirme la disponibilité, le règlement et la livraison, puis votre commande est préparée.' },
    { heading: 'Zones de livraison', text: 'Livraison à domicile à Abidjan et expédition dans toute la Côte d’Ivoire.\n\nNous expédions aussi au Gabon, au Congo, au Togo, au Mali, à Mayotte et en France.' },
    { heading: 'Délais et frais', text: 'Les délais et les frais de livraison dépendent de votre adresse. Ils vous sont communiqués par votre conseiller avant l’envoi, sans surprise au moment de la livraison.' },
    { heading: 'Règlement', text: 'Le règlement se convient avec votre conseiller :\n\n- Wave\n- Orange Money\n- MTN Mobile Money\n- Moov Money\n\nLe paiement par carte bancaire en ligne ouvrira prochainement : nous vous préviendrons.' },
    { heading: 'Une question sur votre commande ?', text: 'Écrivez-nous sur WhatsApp ou appelez le {{telephone}} en indiquant votre numéro de commande. Si votre colis est abîmé ou ne correspond pas à votre commande, contactez-nous dans les meilleurs délais : nous trouverons une solution avec vous.' },
  ],
};

const CGV_DEFAULTS = {
  title: 'Conditions générales de vente',
  intro: 'Ces conditions encadrent les commandes passées sur le site {{site}}, édité par {{societe}}.',
  updated: 'novembre 2026',
  sections: [
    { heading: '1. Le vendeur', text: '{{societe}}, RCCM {{rccm}}, {{adresse}}.\n\nContact : {{email}} · {{telephone}}.' },
    { heading: '2. Les produits', text: 'Nature et Vie importe et vend des compléments alimentaires, des tisanes, des cafés nutritifs et d’autres solutions naturelles. Pour chaque produit, la fiche indique sa composition, son origine de fabrication, ses conseils d’utilisation et ses précautions d’emploi.\n\nNos produits sont des compléments alimentaires et ne remplacent pas un avis médical. En cas de doute, de grossesse, d’allaitement ou de traitement en cours, demandez conseil à votre médecin avant toute utilisation.' },
    { heading: '3. Les prix', text: 'Les prix sont indiqués en francs CFA (FCFA). Les frais de livraison ne sont pas compris dans le prix des produits : ils sont communiqués par le conseiller avant la confirmation de la commande. Les prix peuvent évoluer ; le prix applicable est celui confirmé par le conseiller.' },
    { heading: '4. La commande', text: 'La commande se fait en trois temps : le client valide son panier et ses coordonnées de livraison sur le site, l’envoie sur WhatsApp à un conseiller, puis le conseiller confirme la disponibilité des produits, le règlement et la livraison. La commande est définitive une fois confirmée par le conseiller.' },
    { heading: '5. Le règlement', text: 'Le règlement se convient avec le conseiller : Wave, Orange Money, MTN Mobile Money ou Moov Money. Le paiement par carte bancaire en ligne sera proposé ultérieurement ; les conditions de sécurité applicables seront alors précisées.' },
    { heading: '6. La livraison', text: 'La livraison est assurée à domicile à Abidjan et par expédition ailleurs en Côte d’Ivoire, au Gabon, au Congo, au Togo, au Mali, à Mayotte et en France. Les délais et frais sont indiqués au client avant la confirmation.' },
    { heading: '7. Réclamations', text: 'Si un produit reçu est abîmé ou ne correspond pas à la commande, le client contacte Nature et Vie dans les meilleurs délais, en indiquant son numéro de commande, par WhatsApp, par téléphone ou par e-mail. Une solution est recherchée avec lui.' },
    { heading: '8. Données personnelles', text: 'Les données recueillies lors de la commande servent à la traiter et à livrer le client. Elles sont décrites dans la politique de confidentialité.' },
    { heading: '9. Droit applicable', text: 'Les présentes conditions sont soumises au droit ivoirien. En cas de difficulté, les parties cherchent d’abord une solution amiable.' },
  ],
};

const MENTIONS_DEFAULTS = {
  title: 'Mentions légales',
  intro: 'Informations légales du site {{site}}.',
  updated: 'novembre 2026',
  sections: [
    { heading: 'Éditeur du site', text: '{{societe}}\nRCCM {{rccm}}\n{{adresse}}\n\nE-mail : {{email}}\nTéléphone et WhatsApp : {{telephone}}\n\nResponsable de la publication : le représentant légal de {{societe}}.' },
    { heading: 'Hébergement', text: 'Le site est hébergé par Hostinger (www.hostinger.fr). Les contenus modifiables, les comptes clients et les commandes sont gérés par la plateforme Supabase.' },
    { heading: 'Propriété intellectuelle', text: 'Les textes, images, logos et éléments graphiques du site appartiennent à {{societe}} ou sont utilisés avec autorisation. Toute reproduction sans accord préalable est interdite.' },
    { heading: 'Santé et responsabilité', text: 'Les informations présentées sur le site ont une portée générale. Nos produits sont des compléments alimentaires et ne remplacent pas un avis médical. Pour toute question de santé, consultez un professionnel de santé.' },
    { heading: 'Données personnelles et cookies', text: 'Voir la politique de confidentialité et la page « Cookies ».' },
    { heading: 'Contact', text: 'Pour toute question sur le site, écrivez-nous à {{email}}.' },
  ],
};

const PRIVACY_DEFAULTS = {
  title: 'Politique de confidentialité',
  intro: 'Nous traitons vos données avec soin et seulement pour vous servir. Cette page explique lesquelles, pourquoi et quels sont vos droits.',
  updated: 'novembre 2026',
  sections: [
    { heading: 'Qui est responsable de vos données', text: '{{societe}}, RCCM {{rccm}}, {{adresse}}. Contact : {{email}}.' },
    { heading: 'Les données que nous recueillons', text: '- Formulaire de contact : nom, e-mail, téléphone, ville et message.\n- Commande : nom, téléphone, e-mail (facultatif), ville, adresse de livraison, précisions, produits commandés.\n- Compte client (facultatif) : nom, e-mail, téléphone, ville, adresse et historique de vos commandes.\n- Fonctionnement du site : panier, session de connexion et vos choix de cookies, conservés dans votre navigateur.' },
    { heading: 'Pourquoi nous les utilisons', text: '- Répondre à vos messages.\n- Traiter, confirmer et livrer vos commandes.\n- Gérer votre compte si vous en créez un.\n- Faire fonctionner et sécuriser le site.\n\nNous ne vendons pas vos données et ne les utilisons pas pour de la publicité d’autres entreprises.' },
    { heading: 'Qui y a accès', text: 'Les conseillers de {{societe}} accèdent aux messages et aux commandes pour vous répondre. Les données sont stockées chez notre prestataire technique Supabase. Elles peuvent être transmises à un transporteur ou à un service de paiement uniquement pour exécuter votre commande.' },
    { heading: 'Combien de temps nous les gardons', text: 'Le temps nécessaire pour traiter votre demande ou votre commande, puis pendant la durée imposée par nos obligations légales et comptables. Les données d’un compte client sont conservées tant que le compte existe.' },
    { heading: 'Vos droits', text: 'Vous pouvez demander l’accès à vos données, leur correction ou leur suppression, y compris la suppression de votre compte, en nous écrivant à {{email}} ou par WhatsApp au {{telephone}}. Ces droits sont reconnus par la loi ivoirienne relative à la protection des données à caractère personnel (loi n° 2013-450 du 19 juin 2013). Vous pouvez aussi vous adresser à l’autorité de protection des données (ARTCI).' },
    { heading: 'Sécurité', text: 'Le site est servi en HTTPS. L’accès aux commandes et aux messages est réservé à l’équipe, avec une connexion protégée par une validation en deux étapes. Les mots de passe ne sont jamais lisibles par notre équipe.' },
    { heading: 'Cookies', text: 'Voir la page « Cookies » pour le détail et pour modifier vos choix à tout moment.' },
  ],
};

const COOKIES_DEFAULTS = {
  title: 'Cookies et stockage dans votre navigateur',
  intro: 'Nous utilisons le strict nécessaire pour que la boutique fonctionne. Les autres catégories ne sont activées qu’avec votre accord.',
  updated: 'novembre 2026',
  sections: [
    { heading: 'Cookies nécessaires (toujours actifs)', text: '- nv-cart : le contenu de votre panier.\n- nv-client-auth : votre session si vous êtes connecté à votre compte.\n- nv-consent : vos choix sur les cookies.\n- nv-ads-closed et nv-ad-pos : la publicité que vous avez fermée ou déplacée, le temps de votre visite.\n\nSans eux, le panier et la connexion ne peuvent pas fonctionner.' },
    { heading: 'Mesure d’audience (avec votre accord)', text: 'Aucun outil de mesure d’audience n’est branché aujourd’hui. Si nous en ajoutons un, il ne se déclenchera qu’avec votre accord.' },
    { heading: 'Services externes (avec votre accord)', text: 'Les polices d’écriture du site sont chargées depuis Google Fonts. Des vidéos ou des cartes intégrées pourraient être ajoutées : elles relèvent de cette catégorie.' },
    { heading: 'Modifier vos choix', text: 'Vous pouvez changer d’avis à tout moment avec le lien « Gérer mes cookies » en bas de chaque page. Vous pouvez aussi supprimer les données du site depuis les réglages de votre navigateur.' },
  ],
};

export const CONTENT_PAGES = {
  'votre-sante': { label: 'Votre santé', fields: SANTE_FIELDS, defaults: SANTE_DEFAULTS },
  distribution: { label: 'Distribution', fields: DISTRIBUTION_FIELDS, defaults: DISTRIBUTION_DEFAULTS },
  faq: { label: 'Questions fréquentes', fields: FAQ_FIELDS, defaults: FAQ_DEFAULTS },
  livraison: { label: 'Livraison et paiement', fields: INFO_FIELDS, defaults: LIVRAISON_DEFAULTS },
  cgv: { label: 'Conditions de vente', fields: INFO_FIELDS, defaults: CGV_DEFAULTS },
  'mentions-legales': { label: 'Mentions légales', fields: INFO_FIELDS, defaults: MENTIONS_DEFAULTS },
  confidentialite: { label: 'Confidentialité', fields: INFO_FIELDS, defaults: PRIVACY_DEFAULTS },
  cookies: { label: 'Cookies', fields: INFO_FIELDS, defaults: COOKIES_DEFAULTS },
};

export const contentKey = (slug) => `content-${slug}`;

// Valeurs publiées nettoyées, complétées par celles d'origine.
export function cleanContent(slug, value) {
  const page = CONTENT_PAGES[slug];
  return cleanFields(page.fields, value, page.defaults);
}