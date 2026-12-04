# Notes de projet · Maison Givre

## Identité (version 2, plus festive)

- **Nom** : Maison Givre. Court, français, évoque l'hiver, prononçable dans toute l'Europe.
- **Signature** : « Cadeaux choisis pour Noël 2026 ».
- **Logo** : flocon rouge à six branches et cœur doré + « Givre » en calligraphie Great Vibes rouge + « MAISON DE CADEAUX » en petites capitales vertes. Sur le site il est composé en HTML (`logo()` dans `js/app.js`) pour utiliser les polices ; version fichier dans `assets/images/branding/logo.svg`, favicon rouge `favicon.svg`, motif de houx `houx.svg`.
- **Palette, typographie, principes de mise en page** : voir `references-design.md`.
- **Ton** : vouvoiement, chaleureux et joueur, aucun superlatif invérifiable.

## Architecture

```
index.html          Accueil (hero, catégories, sélection, idées cadeaux, coups de cœur, bannière, newsletter)
boutique.html       Catalogue : recherche, catégories, budget, disponibilité, sélections, tri, filtres dans l'URL
produit.html?id=…   Fiche produit : galerie, variantes, quantité, ajout, caractéristiques, source du prix
panier.html         Panier complet
checkout.html       Formulaire de commande + récapitulatif
confirmation.html   Confirmation (lit la commande dans localStorage)
commandes.html      Historique local des commandes

css/style.css       Jetons de design et composants
css/responsive.css  Paliers 1200 / 1024 / 820 / 600 / 380 px

js/config.js        Paramètres commerciaux (livraison, pays, WhatsApp, coordonnées fictives)
js/products.js      Catalogue centralisé (72 produits + catégories + statuts)
js/cart.js          Panier : logique, limites de stock, persistance localStorage, synchro entre onglets
js/app.js           Socle : en-tête, menu mobile, recherche, tiroir panier, aperçu rapide, toasts, neige, animations
js/home.js          Accueil
js/shop.js          Boutique
js/product.js       Fiche produit
js/checkout.js      Page panier et formulaire de commande (validation)
js/orders.js        Commandes : numéro unique, stockage, WhatsApp, pages confirmation et historique
```

L'en-tête et le pied de page sont générés une seule fois par `app.js` pour toutes les pages : aucune duplication de code HTML.

## Clés localStorage

| Clé | Contenu |
|---|---|
| `givre-panier-v1` | Lignes du panier `{cle, id, variante, qte}` |
| `givre-commandes-v1` | Commandes de démonstration (client, lignes, sous-total, livraison, total, date, numéro `MG-AAMMJJ-XXXXXX`) |

Toutes les lectures et écritures sont protégées (try/catch) : le site reste utilisable si le stockage est bloqué, et le formulaire signale l'échec d'enregistrement.

## Accessibilité et performance

- HTML sémantique, lien d'évitement, `aria-current`, onglets clavier (flèches), focus piégé dans les panneaux, fermeture par Échap.
- Images en WebP, `loading="lazy"` hors hero, dimensions déclarées.
- Neige sur canvas limitée au hero, suspendue hors écran, désactivée avec `prefers-reduced-motion` (toutes les animations aussi).
- Aucune bibliothèque JavaScript ; seules dépendances externes : deux polices Google Fonts.

## Tests réalisés (3 décembre 2026, navigateur Chromium intégré)

| Test | Résultat |
|---|---|
| Affichage accueil, boutique, fiche, panier, commande, confirmation, historique en 1440 px | OK, aucune erreur console |
| Mobile 375 px et tablette 768 px : menu hamburger, grille 2 colonnes, panneau de filtres | OK ; aucun débordement horizontal sur les 7 pages |
| Recherche (« lego » : 5, « pokemon » : 3, terme inconnu : message vide) | OK |
| Filtres catégorie, disponibilité, budget, coups de cœur, réinitialisation, puces de filtres actifs | OK |
| Tri prix croissant, décroissant, nouveautés, pertinence, nom | OK |
| Ajout depuis une carte, compteur animé, toast, vignette volante | OK |
| Produit à pointure : ouverture de l'aperçu, erreur si aucune pointure choisie | OK |
| Limite de stock (Airwrap stock 1, Pandora stock 2 pour 5 demandés), bouton + désactivé | OK |
| Produits indisponibles (PS5, coffret Pokémon) non ajoutables | OK |
| Augmenter, diminuer, retirer, persistance après rechargement et changement de page | OK |
| Formulaire : 8 erreurs détectées à vide, e-mail, téléphone et code postal invalides | OK |
| Commande valide : numéro unique, enregistrement localStorage, panier vidé, confirmation | OK |
| Historique : liste, détail, suppression avec confirmation | OK |
| WhatsApp avec un numéro fictif de test : lien `wa.me` pré-rempli avec tout le récapitulatif | OK (numéro remis à vide ensuite, aucun message envoyé) |
| Contrôle automatique : 72 produits, 138 images, 31 références locales | Aucun fichier manquant |

## Limites connues

- Pinterest impose une connexion après quelques secondes : la recherche y a été partielle (une grille de résultats observée), complétée sur Dribbble et Behance.
- Les prix sont ceux du 3 décembre 2026 et évolueront. Mettez à jour `js/products.js` (prix, `prixReference`, `statut`, `stock`) et la date dans `js/config.js`.
- Le compte client est un élément visuel, sans authentification.
- Aucune commande n'est transmise à un commerçant (voir README).

## Mise à jour du 3 décembre 2026 : sans mention de démo, paiement par carte simulé

- Toutes les mentions « démo », « démonstration », « prototype » et les explications sur le localStorage ont été retirées des pages (textes, menus, pied de page, métadonnées, messages). Elles restent dans le code (commentaires) et dans le README.
- `checkout.html` : bloc « Paiement par carte » (titulaire, numéro, expiration, CVC). Validation dans `js/checkout.js` : Luhn, détection Visa / Mastercard / American Express, date future, CVC de 3 ou 4 chiffres. Mise en forme automatique pendant la saisie. Délai d'autorisation simulé de 1,4 s.
- Données conservées : `paiement: { moyen, marque, derniers4, titulaire, expiration }`. Le numéro complet et le CVC ne sont jamais enregistrés et sont vidés du formulaire à la validation.
- Statut des commandes : « Payée ». La confirmation et l'historique affichent la carte utilisée (ex. « Visa se terminant par 4242 »).
- Testé : erreurs sur un numéro invalide, une carte expirée et un CVC trop court ; paiement avec 4242 4242 4242 4242 ; détection Mastercard ; aucune mention de démo trouvée sur les 7 pages.

## Corrections de l'audit Apple Design (3 décembre 2026)

| # | Point | Correction |
|---|---|---|
| 1 | Apparitions lentes | 0,45 s et 8 px au lieu de 0,9 s et 26 px ; sections déjà à l'écran affichées sans animation ; déclenchement 12 % avant l'entrée à l'écran. |
| 2 | Délai de la galerie | Plus d'attente de 180 ms : nouvelle photo immédiate, fondu court de 200 ms. |
| 3 | Retour à l'appui | `:active` en `scale(0.96)` sur 80 ms pour tous les éléments cliquables, plus de reflet gris au toucher. |
| 4 | Tailles de texte | Toutes les tailles en `rem`, minimum 12 px (sauf le sous-titre du logo, décoratif). |
| 5 | Glisser pour fermer | Panier (vers la droite), menu mobile (vers la gauche), filtres (vers la droite), aperçu mobile (vers le bas par sa poignée). Suivi 1:1, voile qui s'éclaircit, projection de l'élan avec la formule d'Apple, résistance élastique en sens inverse. |
| 6 | Galerie au doigt | Photo qui suit le doigt, photo suivante si le geste projeté dépasse 25 % de la largeur. |
| 7 | Filtres du mauvais côté | Le panneau arrive par la droite, côté du bouton « Filtres ». |
| 8 | Aperçu sans origine | Ordinateur : zoom depuis la carte cliquée. Mobile : vraie feuille qui monte du bas avec une poignée. |
| 9 | Annonce en boucle | 6 s par message, pause au survol, au focus et onglet masqué, bouton pause. |
| 10 | Notifications | La plus ancienne sort avec son animation au lieu de disparaître d'un coup. |
| 11 | Mouvement réduit | Glissements, zooms et rebonds retirés, fondus de 0,2 s conservés. |
| 12 | Transparence et contraste | `prefers-reduced-transparency` : en-tête opaque. `prefers-contrast: more` : filets et bordures plus marqués. |

Tests : gestes simulés au doigt (petit geste = retour en place, grand geste ou lancer rapide = fermeture, geste vertical = défilement normal), origine de l'aperçu calculée au centre de la carte, 3 notifications maximum, aucune page plus large que l'écran ni texte sous 12 px en 375 px, parcours de paiement complet, aucune erreur console.

## Logo, logos bancaires et point relais (3 décembre 2026)

- **Logo** : le logo fourni (« Givre, Maison des Cadeaux ») remplace le logo calligraphié dans l'en-tête (80 px de haut, 64 px sur tablette, 54 px sur mobile), le menu mobile et le pied de page (sur un fond crème arrondi).
- **Logos bancaires** : vrais logos CB, Visa, Mastercard et American Express au-dessus des champs carte. Quand le numéro saisi est reconnu, le logo correspondant est encadré et les autres s'estompent. Les mêmes logos remplacent les étiquettes texte du pied de page.
- **Point relais** : nouveau choix « Mode de livraison » au paiement. Livraison à domicile (5,90 €, offerte dès 100 €) ou point relais Mondial Relay (3,90 €, offert dès 60 €), réglables dans `js/config.js` (`livraison.relais`). En point relais, le client ouvre la recherche officielle du réseau puis saisit le nom et l'adresse du point choisi (champs obligatoires seulement dans ce mode). Les frais, le total et le bouton « Payer » se mettent à jour immédiatement. La commande enregistre `modeLivraison`, `modeLivraisonNom` et `relais` ; confirmation, historique et message WhatsApp les affichent.
- Limite : la page de recherche Mondial Relay est protégée par une vérification anti-robot, son adresse n'a pas pu être contrôlée automatiquement ; elle se modifie dans `js/config.js` (`rechercheUrl`).

## Favicon et retrait des mentions de relevé (3 décembre 2026)

- **Favicon** : le « G » coiffé du bonnet, recadré dans le logo (le logo entier est illisible en 16 px). Fichiers : `favicon.ico` (16, 32, 48 px) à la racine, `assets/images/branding/favicon-32.png`, `icone-192.png` et `apple-touch-icon.png` (180 px, fond crème pour iPhone). Branchés sur les 7 pages.
- **Onglet « Prix et source » retiré** des fiches et de l'aperçu rapide. Les sources et dates restent dans `js/products.js` (champs `source`, `dateVerification`, `note`) et dans `sources-produits.md`, mais ne sont plus affichées.
- **Mentions de relevé retirées** : bandeau d'annonce (« 72 références, prix relevés le… »), haut de l'accueil (« 3 déc. date du relevé »), bandeau des engagements (« Prix datés et sourcés », remplacé par « Point relais dès 3,90 € »), pied de page, page boutique, description de la page d'accueil.
- **Messages clients** : nouveau champ `messageClient` dans `js/products.js` pour les produits indisponibles ou à expédition différée (PS5, coffret Pokémon, Mario Kart World, Supersonic). Les `note` restent internes.
