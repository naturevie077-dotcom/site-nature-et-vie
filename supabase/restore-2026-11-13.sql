-- ============================================================================
-- Nature et Vie — restauration du contenu de l'ancienne base (sauvegardée le
-- 13/11/2026, avant la perte d'accès au tableau de bord Supabase).
-- À exécuter UNE FOIS sur le NOUVEAU projet, APRÈS schema.sql, shop.sql,
-- messages.sql et accounts.sql (ce script suppose que ces tables existent déjà).
-- Remarque : les images listées ci-dessous restent hébergées sur l'ANCIEN projet
-- Supabase (son stockage public continue de fonctionner même sans accès au
-- tableau de bord). Si vous voulez les déplacer dans le nouveau projet, téléversez-
-- les dans la médiathèque de l'administration puis remplacez les adresses.
-- ============================================================================

-- 1. Page d'accueil (personnalisée) -----------------------------------------
insert into public.pages (slug, blocks)
select r->>'slug', r->'blocks'
from jsonb_array_elements($json$
[
  {
    "slug": "accueil",
    "blocks": [
      { "id": "ac01", "kind": "page", "text": "La nature, à l’état d’excellence", "type": "hero", "image": "https://lwhxfiokwtcknhgujbud.supabase.co/storage/v1/object/public/media/f385a98d-615a-4a66-9c23-03874d460079.jpg", "label": "", "title": "Quand la nature inspire l’excellence", "height": "520", "imageAlt": "Vue aérienne d'une forêt tropicale sous un ciel lumineux", "buttonHref": "/nos-gammes/", "buttonLabel": "Découvrir nos solutions", "imagePosition": "center 50%" },
      { "id": "ac02", "type": "ads", "label": "À la une", "theme": "cream", "title": "Nos actualités", "layout": "grid", "tightTop": false },
      { "id": "ac03", "type": "split", "facts": [], "frame": "gold", "image": "/assets/direction.jpg", "label": "La Maison", "ratio": "1 / 1", "theme": "light", "title": "Le meilleur de la nature, au service de votre vie.", "imageAlt": "Trois hommes en costume sombre, bras croisés, devant une ligne de gratte-ciel", "tightTop": false, "imageSide": "left", "signature": "Dieu est le CEO.", "buttonHref": "", "paragraphs": "Née à Abidjan, Nature et Vie réunit ce que le monde végétal offre de plus précieux : compléments alimentaires, tisanes et cafés nutritifs, choisis pour la pureté de leurs ingrédients et l'exigence de leur fabrication.\n\nIci, un produit ne se vend pas : il se recommande. Chaque personne est écoutée, conseillée, puis accompagnée dans la durée, avec l'attention que l'on doit à un proche.\n\nNous servons sous un regard qui nous oblige à l'excellence.", "buttonLabel": "", "imagePosition": "center 30%", "paragraphStyle": "plain" },
      { "id": "ac04", "type": "grid", "intro": "Notre conviction : prendre soin de la personne tout entière.", "items": [
        { "href": "", "icon": "leaf", "text": "Des solutions naturelles choisies avec exigence, présentées avec une composition claire.", "image": "", "title": "Le corps", "number": "", "imageAlt": "" },
        { "href": "", "icon": "heart", "text": "Une écoute sincère et un conseil personnalisé, avant comme après l'achat.", "image": "", "title": "L'âme", "number": "", "imageAlt": "" },
        { "href": "", "icon": "cross", "text": "La Parole et les principes bibliques qui permettent de vivre en paix et en pleine santé.", "image": "", "title": "L'esprit", "number": "", "imageAlt": "" }
      ], "label": "", "style": "pillars", "theme": "light", "title": "", "tightTop": true, "buttonHref": "/la-maison/", "buttonLabel": "Découvrir la Maison" },
      { "id": "ac05", "type": "grid", "intro": "", "items": [
        { "href": "", "icon": "cross", "text": "Partager la Bonne Nouvelle de Jésus-Christ, venu nous donner la vie en abondance.", "image": "", "title": "L'Évangile", "number": "", "imageAlt": "" },
        { "href": "", "icon": "book", "text": "Transmettre les principes bibliques qui permettent de vivre en paix, heureux et en bonne santé.", "image": "", "title": "La sagesse du bien-être", "number": "", "imageAlt": "" },
        { "href": "", "icon": "leaf", "text": "Proposer des solutions naturelles rigoureusement sélectionnées pour accompagner le corps, l'âme et l'esprit.", "image": "", "title": "L'excellence naturelle", "number": "", "imageAlt": "" }
      ], "label": "Notre mission", "style": "tiles", "theme": "dark", "title": "Restaurer des vies, dans toutes leurs dimensions.", "tightTop": false, "buttonHref": "", "buttonLabel": "" },
      { "id": "ac06", "type": "grid", "intro": "", "items": [
        { "href": "", "icon": "none", "text": "L'excellence dans chaque action, avec rigueur et constance.", "image": "", "title": "Performance", "number": "I", "imageAlt": "" },
        { "href": "", "icon": "none", "text": "Dire la vérité, tenir nos engagements, agir avec droiture.", "image": "", "title": "Intégrité", "number": "II", "imageAlt": "" },
        { "href": "", "icon": "none", "text": "Curiosité, audace et créativité au service de solutions pertinentes.", "image": "", "title": "Innovation", "number": "III", "imageAlt": "" },
        { "href": "", "icon": "none", "text": "Clarté sur nos prix, nos compositions et nos origines.", "image": "", "title": "Transparence", "number": "IV", "imageAlt": "" },
        { "href": "", "icon": "none", "text": "Écouter, comprendre et accueillir chaque personne avec dignité.", "image": "", "title": "Empathie", "number": "V", "imageAlt": "" },
        { "href": "", "icon": "none", "text": "Vouloir le bien réel et durable de chacun de nos clients.", "image": "", "title": "Bienveillance", "number": "VI", "imageAlt": "" }
      ], "label": "Nos valeurs", "style": "values", "theme": "light", "title": "Six engagements, une même exigence.", "tightTop": false, "buttonHref": "", "buttonLabel": "" },
      { "id": "ac07", "type": "split", "facts": [
        { "text": "affichée en toute transparence", "title": "Composition" },
        { "text": "fabrication en Malaisie et en France", "title": "Origine" },
        { "text": "personnalisé avant et après l'achat", "title": "Conseil" }
      ], "frame": "plain", "image": "/assets/ingredients.jpg", "label": "L'exigence de qualité", "ratio": "5 / 4", "theme": "cream", "title": "De la source à vos mains, rien n'est laissé au hasard.", "imageAlt": "Fruits, baies, amandes et feuilles posés sur une table en bois", "tightTop": false, "imageSide": "right", "signature": "", "buttonHref": "", "paragraphs": "Chaque solution entre dans notre sélection pour la qualité irréprochable de ses ingrédients. Pour chacun de nos produits, nous affichons sa composition complète et son origine de fabrication.", "buttonLabel": "", "imagePosition": "center 50%", "paragraphStyle": "plain" },
      { "id": "ac08", "type": "grid", "intro": "", "items": [
        { "href": "/nos-gammes/#complements-alimentaires", "icon": "none", "text": "", "image": "/assets/gamme-complements.jpg", "title": "Compléments alimentaires", "number": "", "imageAlt": "Capsules, gingembre et citron sur un plan de travail en marbre" },
        { "href": "/nos-gammes/#tisanes", "icon": "none", "text": "", "image": "/assets/gamme-tisanes.jpg", "title": "Tisanes", "number": "", "imageAlt": "Tasse remplie de plantes séchées pour tisane" },
        { "href": "/nos-gammes/#cafes-nutritifs", "icon": "none", "text": "", "image": "/assets/gamme-cafes.jpg", "title": "Cafés nutritifs", "number": "", "imageAlt": "Tasse de café blanche entourée de grains et de feuilles" },
        { "href": "/nos-gammes/#solutions-innovantes", "icon": "none", "text": "", "image": "/assets/gamme-innovantes.jpg", "title": "Solutions innovantes", "number": "", "imageAlt": "Flacon en verre ambré avec pipette, devant des feuillages" }
      ], "label": "Nos gammes", "style": "cards", "theme": "light", "title": "Des solutions choisies avec exigence.", "tightTop": false, "buttonHref": "", "buttonLabel": "" },
      { "id": "ac09", "type": "grid", "intro": "", "items": [
        { "href": "", "icon": "none", "text": "Un conseiller vous écoute et vous oriente vers la solution adaptée à votre besoin.", "image": "", "title": "Sur WhatsApp", "number": "", "imageAlt": "" },
        { "href": "", "icon": "none", "text": "Des rencontres sur Google Meet pour répondre à vos questions en profondeur.", "image": "", "title": "En visio", "number": "", "imageAlt": "" }
      ], "label": "L'accompagnement", "style": "topline", "theme": "dark", "title": "Un conseil personnalisé, à chaque étape.", "tightTop": false, "buttonHref": "/contact/", "buttonLabel": "Parler à un conseiller" },
      { "id": "ac10", "text": "Livraison à domicile à Abidjan, expédition dans toute la Côte d'Ivoire et au-delà des frontières. Où que vous soyez, la même exigence vous accompagne.", "type": "tags", "items": [
        { "text": "Côte d'Ivoire" }, { "text": "Gabon" }, { "text": "Congo" }, { "text": "Togo" }, { "text": "Mali" }, { "text": "Mayotte" }, { "text": "France" }
      ], "label": "Notre rayonnement", "theme": "cream", "title": "D'Abidjan, jusqu'à vous.", "tightTop": false }
    ]
  }
]
$json$::jsonb) r
on conflict (slug) do update set blocks = excluded.blocks;

-- 2. Réglages (informations de la maison + couleurs) ------------------------
insert into public.settings (key, value)
select r->>'key', r->'value'
from jsonb_array_elements($json$
[
  { "key": "site", "value": { "city": "Abidjan", "email": "naturevie077@gmail.com", "hours": "08H30 - 17H30", "tiktok": "https://www.tiktok.com/@naturetvieinternational?_r=1&_t=ZS-9Abp9S8aSOe", "address": "Angré, base CEI", "country": "Côte d'Ivoire", "meetUrl": "", "tagline": "Vivre mieux, naturellement.", "youtube": "http://www.youtube.com/@NATURETVIE-OFFICIEL-q3v", "facebook": "https://www.facebook.com/share/19fSzG3SsJ/?mibextid=wwXIfr", "instagram": "", "whatsappNumber": "2250787592474", "whatsappDisplay": "+225 07 87 59 24 74" } },
  { "key": "theme", "value": { "gold": "#C9A55A", "text": "#1E2A24", "cream": "#F1EADA", "green": "#0E4D3A", "ivory": "#FAF6EC", "border": "#D9CBA6", "bordeaux": "#6E1423", "fontText": "montserrat", "goldDark": "#8A6A22", "textSoft": "#4A5650", "fontTitle": "cormorant", "goldLight": "#E2C98B", "greenDeep": "#0B3D2E", "greenDarkest": "#072A20" } }
]
$json$::jsonb) r
on conflict (key) do update set value = excluded.value;

-- 3. Produits (les 2 du catalogue + les 2 ajoutés depuis l'administration) --
insert into public.products (
  id, slug, name, category, tagline, details, description, composition, usage, cautions,
  gallery, packshot, origin, price, unit, image_url, status, stock, position, created_at, updated_at
)
select
  (r->>'id')::uuid, r->>'slug', r->>'name', r->>'category', r->>'tagline',
  array(select jsonb_array_elements_text(r->'details')),
  r->>'description', r->'composition', r->>'usage',
  array(select jsonb_array_elements_text(r->'cautions')),
  array(select jsonb_array_elements_text(r->'gallery')),
  (r->>'packshot')::boolean, r->>'origin', (r->>'price')::integer, r->>'unit', r->>'image_url',
  r->>'status', (r->>'stock')::integer, (r->>'position')::integer,
  (r->>'created_at')::timestamptz, (r->>'updated_at')::timestamptz
from jsonb_array_elements($json$
[
  { "id": "9ff9616e-ee0b-4480-bfa5-4d23a083d6a5", "slug": "sg9-plus-advanced", "name": "SG9 Plus Advanced", "category": "Compléments alimentaires", "tagline": "Mélange de baies et de cassis, 7 cellules souches végétales", "details": ["Extraits de cellules souches végétales de sureau, framboise, mûre, myrtille, fraise, pomme et raisin", "Enrichi de feuille de sanna, sacha inchi et gingembre", "Fabrication en Malaisie et en France", "Boîte de 15 sachets de 3 g"], "description": "SG9 Plus Advanced réunit des extraits de cellules souches végétales et une sélection d'ingrédients naturels. Sa composition complète et son origine de fabrication sont indiquées sur cette fiche.", "composition": [ { "text": "sureau, framboise, mûre, myrtille, fraise, pomme, raisin.", "title": "Extraits de cellules souches végétales" }, { "text": "feuille de sanna, sacha inchi, fruit kulim, gac fruit, champignon au lait de tigre, moustache de chat, pecah beling, cardamome, gingembre, cassis, maïs, maltodextrine.", "title": "Autres ingrédients" } ], "usage": "", "cautions": [], "gallery": ["/assets/sg9-plus-advanced.jpg"], "packshot": true, "origin": "Fabrication en Malaisie et en France", "price": 35000, "unit": "la boîte de 15 sachets", "image_url": "/assets/sg9-plus-advanced.jpg", "status": "available", "stock": null, "position": 1, "created_at": "2026-10-16T13:48:32.025182+00:00", "updated_at": "2026-10-16T13:48:32.025182+00:00" },
  { "id": "e585fe87-e37b-4964-8730-272d51ffff04", "slug": "lion-power", "name": "Lion Power", "category": "Tisanes", "tagline": "La tisane du guerrier", "details": ["Vitalité, force, stamina et endurance au quotidien", "Dix plantes : ginseng, maca, muira puama, tongkat ali, fenugrec, damiana, tribulus, épimédium, mûrier, goji", "20 sachets individuels de 2 g, soit 40 g", "1 sachet dans 200 à 250 ml d’eau chaude, 5 à 8 minutes d’infusion", "Sans sucre, sans additif artificiel"], "description": "Il y a des nuits où la ville dort mais où quelque chose en vous reste éveillé. Une tension, une envie, un feu qui refuse de s'éteindre : on l'appelle la force du lion. Elle sommeille en chaque homme, parfois écrasée par la fatigue, le stress, les années qui filent trop vite.\n\nLion Power réunit dix plantes en un seul sachet pour contrer la fatigue, soutenir la vitalité, la force, le stamina et l'endurance, et soutenir la libido. Le ginseng remonte comme une décharge d'énergie pure. La maca, venue des hauteurs des Andes, muscle l'endurance. Le tongkat ali et l'épimédium sont des plantes que les guerriers d'autrefois gardaient comme des secrets de famille. Le tribulus attise le désir, la damiana libère les sens, et le goji blinde votre immunité comme une armure invisible.\n\nUn sachet, de l'eau frémissante, cinq minutes de silence : le liquide ambré fume dans votre tasse, les arômes chauds et terreux du ginseng se mêlent à la douceur sucrée du goji. Un rituel simple, qui s'intègre à une routine sportive, professionnelle ou de récupération. Elle s'adresse aux hommes de 25 à 55 ans en quête d'un coup de boost naturel.\n\nDix plantes, une seule mission : vous rendre à vous-même. 100 % naturel, zéro sucre, zéro additif artificiel. Nature et Vie : on ne vous promet pas, on vous le prouve.", "composition": [ { "text": "racine de ginseng (Panax), racine de maca, écorce de muira puama, racine de tongkat ali, graine de fenugrec, feuille de damiana, tribulus terrestris, feuille d’épimédium, feuille de mûrier, baie de goji.", "title": "Plantes" } ], "usage": "Verser 200 à 250 ml d’eau chaude sur 1 sachet, laisser infuser 5 à 8 minutes. À déguster 1 à 2 tasses par jour.", "cautions": ["Ne convient pas aux personnes de moins de 18 ans.", "Demandez conseil à votre professionnel de santé en cas de condition médicale ou de traitement en cours.", "Ne pas utiliser en cas de grossesse ou d’allaitement.", "Tenir hors de portée des enfants. À conserver au sec et au frais."], "gallery": ["/assets/lion-power-face.jpg", "/assets/lion-power-dos.jpg"], "packshot": true, "origin": "Nature et Vie", "price": 8000, "unit": "les 20 sachets", "image_url": "/assets/lion-power-face.jpg", "status": "available", "stock": null, "position": 2, "created_at": "2026-10-16T13:48:32.025182+00:00", "updated_at": "2026-10-16T13:48:32.025182+00:00" },
  { "id": "2c7b27d0-beda-4477-bda1-363cb5440e99", "slug": "laveur-de-sang", "name": "Laveur de sang", "category": "Compléments alimentaires", "tagline": "", "details": [], "description": "Les Capsules Xueqingfu sont le fruit de longues années de recherche menées par des experts en médecine traditionnelle chinoise de l’Institut de Recherche en Santé FOHOW. Ce complément alimentaire naturel agit de façon globale sur l’hypertension, l’hyperlipidémie, l’hyperglycémie, les maladies coronariennes, les thromboses cérébrales, l’artériosclérose, l’insuffisance d’irrigation cardiaque et cérébrale, les séquelles d’AVC, le syndrome climatérique, ainsi que sur le vieillissement. Il incarne le principe fondamental de la médecine traditionnelle chinoise : traiter le corps dans sa globalité.\n\n\n\nBienfaits principaux\nAide à fluidifier le sang et à limiter la formation de caillots\n\nGrâce à la nattokinase, l’extrait de natto contribue à la dissolution des caillots déjà formés et à la prévention de nouvelles formations, favorisant ainsi une meilleure circulation sanguine.\nSoutient la souplesse des vaisseaux sanguins\n\nLes procyanidines de l’extrait de pépins de raisin aident à protéger les parois vasculaires contre le stress oxydatif, contribuant ainsi à maintenir leur élasticité.\nAccompagne la régulation des « trois hauts »\n\nLa formule à base de Gynostemma apporte un soutien complémentaire dans la régulation de la tension artérielle, des lipides et de la glycémie.\nEn combinant ces trois extraits naturels selon les principes de la médecine traditionnelle chinoise, les Capsules Xueqingfu offrent une approche globale visant à soutenir la santé cardiovasculaire et cérébrovasculaire, à favoriser le maintien de vaisseaux souples et à accompagner le bien-être à long terme.Informations pratiques", "composition": [ { "text": "Extrait de natto : riche en nattokinase et en enzymes bénéfiques, il favorise le transit intestinal, contribue à la régulation des lipides sanguins, aide à réduire le cholestérol, assouplit les vaisseaux sanguins, soutient la prévention de l’hypertension et de l’artériosclérose, et participe à la protection du foie ainsi qu’au maintien de la vitalité.", "title": "Extrait de natto" }, { "text": "Extrait de pépins de raisin : puissant antioxydant naturel (procyanidines OPC). Son activité antioxydante est estimée 50 fois supérieure à celle de la vitamine E et 20 fois supérieure à celle de la vitamine C. Il aide à neutraliser les radicaux libres excessifs, soutient le ralentissement du vieillissement cellulaire et renforce les défenses de l’organisme.", "title": "extrait de pépins de raisin" }, { "text": "Extrait de Gynostemma : contient plus de 50 gypénosides. Reconnu pour ses effets bénéfiques sur la régulation des lipides sanguins, le soutien de la vitalité, ainsi que ses propriétés tonifiantes et protectrices, le Gynostemma est généralement bien toléré.", "title": "extrait de Gynostemma" } ], "usage": "Posologie : 2 à 3 gélules, 2 fois par jour, avec de l’eau tiède.", "cautions": [], "gallery": ["https://lwhxfiokwtcknhgujbud.supabase.co/storage/v1/object/public/media/7b93efb8-a5c0-4c7c-991c-f2ce7666d182.png"], "packshot": false, "origin": "", "price": 40000, "unit": "", "image_url": "https://lwhxfiokwtcknhgujbud.supabase.co/storage/v1/object/public/media/db9fb1df-7329-4937-a715-f0359900385d.png", "status": "available", "stock": null, "position": 3, "created_at": "2026-11-12T16:59:16.031625+00:00", "updated_at": "2026-11-12T16:59:16.031625+00:00" },
  { "id": "6ee5d4d1-74d5-405f-83af-1130502587e2", "slug": "booster-prota", "name": "Booster prota", "category": "Compléments alimentaires", "tagline": "Aide au maintien d'une prostate en bonne santé.", "details": [], "description": "Prosta Booster Capsules\nCleaning away heart and dampness\n\nRemoving blood stasis and knots.\n\nDredging the internal meridians of the prostate.\n\nEffectively improving symptoms and accelerating repair of lesions.\n\nImproving the cellular and tissue metabolism as well as the internal micro-circulation of the prostate through the effective ingredient of traditional Chinese medicine.\n\nRemoves root cause and help the patients to get rid of the hidden problems.\n\nExtracted from Chinese herbal ingredients, mild and efficient recovery with high safety.", "composition": [], "usage": "2 deux le midi et deux le soir.", "cautions": [], "gallery": [], "packshot": false, "origin": "", "price": 25000, "unit": "", "image_url": "https://lwhxfiokwtcknhgujbud.supabase.co/storage/v1/object/public/media/192b0617-9856-4e56-9542-6cd9e85fda1b.png", "status": "available", "stock": null, "position": 4, "created_at": "2026-11-12T18:56:18.165231+00:00", "updated_at": "2026-11-12T18:56:18.165231+00:00" }
]
$json$::jsonb) r
on conflict (slug) do nothing;

-- 4. Publicité (déjà expirée au 17/11/2026 : elle ne s'affichera pas, mais reste dans l'historique) --
insert into public.ads (
  id, title, subtitle, image_url, video_url, link_url, cta_label, active, position, starts_at, ends_at, created_at, updated_at
)
select
  (r->>'id')::uuid, r->>'title', r->>'subtitle', r->>'image_url', r->>'video_url', r->>'link_url', r->>'cta_label',
  (r->>'active')::boolean, (r->>'position')::integer,
  (r->>'starts_at')::timestamptz, (r->>'ends_at')::timestamptz,
  (r->>'created_at')::timestamptz, (r->>'updated_at')::timestamptz
from jsonb_array_elements($json$
[
  { "id": "fe63a311-f2ed-4d3d-a1d6-4f937851cece", "title": "tu te soigne tu gagne ton djê CASH", "subtitle": "nouveau consepte de nature et vie", "image_url": "https://lwhxfiokwtcknhgujbud.supabase.co/storage/v1/object/public/media/211b65b5-2a77-462d-88c0-c02ef8b43666.png", "video_url": null, "link_url": null, "cta_label": "Découvrir", "active": true, "position": 1, "starts_at": "2026-11-12T15:57:00+00:00", "ends_at": "2026-11-17T15:00:00+00:00", "created_at": "2026-10-14T15:00:43.18965+00:00", "updated_at": "2026-11-12T15:57:36.154826+00:00" }
]
$json$::jsonb) r
on conflict (id) do nothing;
