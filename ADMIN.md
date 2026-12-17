# Administration du site — guide d'installation

L'administration vit à l'adresse **https://votre-domaine/admin/** (aucun lien ne mène à elle depuis le site).
Elle permet de modifier les pages (textes, images, vidéos, sections, ordre), de gérer les publicités de la page d'accueil, les couleurs, les informations de la maison, les produits de la boutique, les couleurs et les polices.

Le site reste un site statique chez Hostinger ; les contenus et la connexion sont gérés par **Supabase**.

## 1. Créer le projet Supabase (gratuit)

1. Créez un compte sur <https://supabase.com> et **activez la validation à 2 étapes sur ce compte** (Account > Security).
2. « New project » : nom `nature-et-vie`, région **Europe (Paris)** si disponible, mot de passe de base de données **long et unique** (notez-le dans un gestionnaire de mots de passe).
3. **SQL Editor > New query** : collez tout le contenu de `supabase/schema.sql`, cliquez **Run**. Cela crée les tables, les règles de sécurité (RLS) et le stockage des images/vidéos.

## 2. Verrouiller la connexion

Dans Supabase :

1. **Authentication > Sign In / Providers > Email** : tant que vous n'avez pas ouvert les comptes clients, désactivez **« Allow new users to sign up »**. Le jour où vous exécutez `supabase/accounts.sql` pour ouvrir les comptes clients, **activez-le** et gardez « Confirm email » activé : un client qui crée un compte n'a aucun accès à l'administration (elle exige la ligne `admins` ET le code à 2 étapes).
2. **Authentication > Sign In / Providers** : longueur minimale du mot de passe = **12**.
3. **Authentication > Multi-Factor** : laissez le TOTP activé.
4. **Authentication > URL Configuration** : « Site URL » = `https://www.naturetvie.com`, et dans « Redirect URLs » ajoutez `https://www.naturetvie.com/compte/` (liens de confirmation d'e-mail et de réinitialisation du mot de passe des clients).
5. **Authentication > Users > Add user** : votre e-mail + un mot de passe fort, cochez « Auto Confirm User ».
6. **SQL Editor** : donnez-vous le rôle administrateur (remplacez l'e-mail) :

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'votre-adresse@exemple.com';
```

## 3. Relier le site à Supabase

1. Supabase > **Project Settings > API** : copiez **Project URL** et la clé **anon public**.
2. À la racine du projet, copiez `.env.example` en `.env.local` et collez les deux valeurs.
   **Ne copiez jamais la clé « service_role »** : elle donne tous les pouvoirs et ne doit jamais quitter Supabase.
3. Test en local : `npm.cmd run dev`, puis <http://localhost:3001/admin/>.
4. Mise en ligne : `npm.cmd run build`, puis déposez le contenu de `out/` dans `public_html` (comme pour le site).

## 4. Première connexion

1. Ouvrez `/admin/`, entrez votre e-mail et votre mot de passe.
2. Au premier passage, scannez le **code QR** avec Google Authenticator, Microsoft Authenticator ou Authy, puis saisissez le code à 6 chiffres.
3. À chaque connexion suivante : mot de passe **puis** code à 6 chiffres.

Si vous perdez votre téléphone : dans Supabase > Authentication > Users > votre compte, supprimez le « factor » MFA, puis reconnectez-vous et scannez un nouveau code.

## 5. Utiliser l'administration

- **Pages du site** : choisissez une page, ouvrez une section pour la modifier, utilisez ↑ ↓ pour la déplacer, « Ajouter une section » pour en créer. **Aperçu** montre le résultat. « Enregistrer le brouillon » ne change rien sur le site ; **« Publier »** met le site à jour immédiatement. « Contenu d'origine » restaure le texte de départ.
- **Pages du site, onglets Votre santé et Distribution** : tous leurs textes, images, cartes, étapes et liens se modifient dans un formulaire ; « Publier » met la page à jour. Chaque section des autres pages a aussi ses propres choix de **police** (titres et textes).
- **Publicités** : ajoutez une affiche (image, ou vidéo), un lien, des dates de début/fin. Elles s'affichent dans une fenêtre flottante déplaçable, agrandissable et fermable ; la vidéo peut être écoutée en cliquant sur « Activer le son ». Vous pouvez indiquer un **produit lié** (son adresse, ex. `lion-power`) : si le lien du bouton reste vide, « Découvrir » mène directement à la fiche de ce produit, où la promotion s'affiche.
- **Médiathèque** : envoyez vos images (JPG, PNG, WebP, AVIF) et vidéos (MP4, WebM), 50 Mo maximum. Pensez à compresser les images (idéalement moins de 1,5 Mo) pour que le site reste rapide sur téléphone.
- **Apparence** : couleurs de la charte (avec contrôle de lisibilité) et polices du site (9 polices de titres, 9 de textes). Les espacements restent protégés.
- **Boutique (produits)** : exécutez d'abord `supabase/shop.sql` dans le SQL Editor. Puis « Importer les produits actuels », et ajoutez, modifiez ou masquez vos produits. Un produit apparaît dans la boutique et dans le filtre de sa **gamme** (Compléments alimentaires, Tisanes, Cafés nutritifs, Solutions innovantes). Vous pouvez ajouter une **promotion** (remise en pourcentage ou en montant fixe, avec une fin facultative) : le prix barré et le nouveau prix s'affichent aussitôt sur la carte produit et la fiche.
- **Commandes** : exécutez d'abord `supabase/accounts.sql`. Chaque commande validée sur le site apparaît ici avec les produits et les coordonnées du client ; le client l'envoie aussi sur WhatsApp. Vous contactez le client (WhatsApp ou appel en un clic), puis changez le statut : confirmée, livrée ou annulée.
- **Pages d'aide et pages légales** (Pages du site > onglets Questions fréquentes, Livraison et paiement, Conditions de vente, Mentions légales, Confidentialité, Cookies) : relisez-les et adaptez-les à vos conditions réelles (délais, frais, retours) avant de les considérer comme définitives. Les textes peuvent contenir `{{societe}}`, `{{rccm}}`, `{{adresse}}`, `{{email}}`, `{{telephone}}` : ils sont remplacés par vos informations.
- **Informations** : numéro d'appel, numéro WhatsApp, message du bandeau bordeaux, adresse, e-mail, horaires, Google Meet, réseaux sociaux.

Règles de contenu à garder en tête : aucune promesse de guérison, pas de liste de maladies, pas de prix ni de chiffres inventés.

## 5 bis. E-mails envoyés aux clients (confirmation de compte, mot de passe oublié)

Ces e-mails sont envoyés par Supabase. Deux réglages les rendent professionnels :

**1. Le modèle aux couleurs de Nature et Vie.** Supabase > **Authentication > Emails > Templates** (ou « Email Templates ») :

| Modèle Supabase | Objet à saisir | Contenu à coller |
|---|---|---|
| Confirm sign up | `Bienvenue chez Nature et Vie : confirmez votre adresse e-mail` | tout le fichier `supabase/email-templates/confirmation.html` |
| Reset password | `Votre nouveau mot de passe Nature et Vie` | tout le fichier `supabase/email-templates/recovery.html` |

Le logo est chargé depuis `https://www.naturetvie.com/assets/logo.png` : il s'affiche dès que le site est en ligne. Ne supprimez pas `{{ .ConfirmationURL }}` : c'est le lien du bouton.

**2. L'expéditeur « Nature et Vie » (SMTP personnalisé).** Sans cela, l'e-mail part de `noreply@mail.app.supabase.io`, et **Supabase n'envoie alors qu'aux membres de votre équipe Supabase** (et très peu par heure) : les vrais clients ne recevraient rien. Supabase > **Authentication > Emails > SMTP Settings**, activez « Enable custom SMTP », puis :

- *Option recommandée, gratuite* : un compte [Resend](https://resend.com). Ajoutez le domaine `naturetvie.com`, copiez dans la zone DNS du domaine les enregistrements qu'il demande (là où se gèrent les DNS de naturetvie.com), puis saisissez les paramètres SMTP donnés par Resend. Expéditeur : `noreply@naturetvie.com`, nom : `Nature et Vie`.
- *Option immédiate, sans DNS* : le SMTP de Gmail (`smtp.gmail.com`, port 465) avec l'adresse de la maison et un « mot de passe d'application » (validation en 2 étapes du compte Gmail requise). Nom : `Nature et Vie`. Limité en volume.

Après le réglage, créez un compte test avec une adresse qui n'est pas la vôtre pour vérifier la réception.

## 6. Ce qui protège le site

| Protection | Rôle |
|---|---|
| Inscriptions désactivées + liste `admins` | Seul votre compte peut écrire. |
| Code à 2 étapes (TOTP) **exigé par la base elle-même** | Même avec le mot de passe volé, aucune modification n'est possible sans le code (règle RLS `is_admin()`). |
| RLS sur toutes les tables et sur le stockage | Le public peut seulement **lire** le contenu publié ; les brouillons ne sont jamais publics. |
| Contraintes SQL (types, tailles) | Une donnée mal formée est refusée par la base. |
| Nettoyage à l'affichage (`lib/safe.js`, `lib/blocks.js`) | Aucun contenu n'est injecté comme HTML ; les liens et couleurs sont validés. Pas de faille XSS via l'administration. |
| Envoi de fichiers limité | Types contrôlés (images/vidéos), 50 Mo, nom de fichier aléatoire. |
| En-têtes HTTP (`public/.htaccess`) | CSP, HSTS, anti-clickjacking, nosniff, `/admin/` non indexé et non mis en cache. |
| Journal d'audit | Chaque création/modification/suppression est enregistrée (onglet Sécurité). |
| Déconnexion automatique | Après 20 minutes d'inactivité. |
| Clé publique seulement dans le navigateur | La clé « anon » est limitée par les règles RLS ; la clé `service_role` n'est jamais utilisée. |

**À votre charge** (aucune technique ne remplace cela) : mot de passe long, unique et jamais partagé ; 2 étapes sur le compte Supabase ET sur les comptes Hostinger et LWS ; ne jamais diffuser `.env.local` ; garder le téléphone d'authentification en sécurité ; sauvegarder régulièrement (Supabase > Database > Backups, ou export SQL) ; activer **Cloudflare** devant le domaine pour une protection anti-attaques supplémentaire.

## 7. Recevoir les messages du formulaire de contact

Le formulaire de la page Contact propose deux envois : **par e-mail** et **sur WhatsApp**.

- **Sans Supabase** : « Envoyer par e-mail » ouvre la messagerie du visiteur avec le message prêt à envoyer à l'adresse de la maison (`lib/site.js` / onglet « Informations »).
- **Avec Supabase** : le message est enregistré dans l'onglet **Messages** de l'administration (lu / non lu, réponse en un clic).
  1. Exécutez `supabase/messages.sql` dans le SQL Editor (après `schema.sql`).
  2. Les messages apparaissent dans « Messages ». Protection : 5 messages par heure et par adresse, champ piège anti-robots, longueurs limitées, aucune lecture possible par le public.

### Être alerté par e-mail à chaque nouveau message (facultatif)

1. Créez un compte gratuit sur <https://resend.com> avec l'adresse qui doit recevoir les alertes.
2. Dans Supabase : **Edge Functions**, déployez `supabase/functions/notify-message` (commande `supabase functions deploy notify-message`, ou copier-coller dans le tableau de bord).
3. Dans **Edge Functions > notify-message > Secrets** : `RESEND_API_KEY`, `NOTIFY_TO` (votre e-mail), `WEBHOOK_SECRET` (une longue valeur aléatoire).
4. Dans **Database > Webhooks** : nouveau webhook, table `contact_messages`, événement `INSERT`, vers la fonction, avec l'en-tête `x-webhook-secret` égal à `WEBHOOK_SECRET`.

Avec l'offre gratuite de Resend sans domaine vérifié, les alertes ne peuvent être envoyées qu'à l'adresse du compte Resend. Pour envoyer depuis `contact@votre-domaine.com`, vérifiez votre domaine chez Resend.

## 8. Référencement (SEO)

Avant le build de mise en ligne, renseignez dans `.env.local` :

```
NEXT_PUBLIC_SITE_URL=https://www.votre-domaine.com
```

Cela active les adresses canoniques, le plan du site `sitemap.xml`, les données structurées et les aperçus de partage. Après la mise en ligne :

1. Créez la **fiche Google Business Profile** de l'entreprise (adresse à Angré, téléphone, horaires, photos) : c'est le levier n°1 du référencement local à Abidjan.
2. Ajoutez le site dans **Google Search Console** et **Bing Webmaster Tools**, puis envoyez `https://votre-domaine/sitemap.xml`.
3. Faites apparaître l'adresse du site sur vos réseaux sociaux et fiches (liens entrants).
4. Après avoir ajouté un produit dans `lib/catalog.js`, refaites un build : chaque produit du catalogue a sa propre page.

## 9. Empêcher la mise en pause (offre gratuite)

L'offre gratuite de Supabase met le projet en pause après environ 7 jours sans activité. Il suffit qu'une requête arrive régulièrement. Deux méthodes, à combiner si vous voulez être tranquille :

**A. Tâche cron dans cPanel (recommandé)** — cPanel > « Tâches Cron » > une fois par jour, commande :

```
curl -s -o /dev/null -H "apikey: VOTRE_CLE_ANON" "https://VOTRE_PROJET.supabase.co/rest/v1/settings?select=key&limit=1"
```

(`VOTRE_CLE_ANON` est la clé publique « anon », la même que dans `.env.local`.)

**B. GitHub Actions** — le fichier `.github/workflows/supabase-keep-alive.yml` envoie la requête tous les 3 jours. Ajoutez les secrets `SUPABASE_URL` et `SUPABASE_ANON_KEY` dans GitHub (Settings > Secrets and variables > Actions).

Le trafic réel du site (chaque visite lit la base) compte aussi comme activité. Si le projet est tout de même mis en pause : tableau de bord Supabase > « Restore project ». Aucune donnée n'est perdue.

Sur l'offre gratuite, il n'y a pas de sauvegarde automatique : faites un export de la base une fois par mois (Database > Backups ou export SQL).

## 10. Limites à connaître

- Les pages modifiées s'affichent après un très court chargement : le texte d'origine est visible une fraction de seconde puis remplacé par la version publiée. Les moteurs de recherche voient surtout le texte d'origine : pour le référencement, gardez les textes principaux (titres, descriptions) proches de ceux d'origine ou demandez une régénération du site (`npm.cmd run build`).
- Le paiement en ligne viendra à l'étape suivante (commandes par WhatsApp en attendant).
