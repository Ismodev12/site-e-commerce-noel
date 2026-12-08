# Maison Givre · Boutique de Noël 2026

Boutique e-commerce 100 % statique (HTML5, CSS3, JavaScript natif) : 40 cadeaux utiles et malins sélectionnés sur AliExpress, vendus au prix fournisseur avec une petite marge, promotion -30 % jusqu'au 24 décembre, panier complet, parcours de commande et historique local.

## Ouvrir le site

Le site doit être servi par un petit serveur statique (les navigateurs limitent certaines fonctions en `file://`).

**Avec VS Code** : installez l'extension *Live Server*, ouvrez le dossier, clic droit sur `index.html` puis *Open with Live Server*.

**Avec Python** (déjà installé sur la plupart des postes) :

```powershell
python -m http.server 5500
```

puis ouvrez http://localhost:5500 dans le navigateur.

## Tester le parcours d'achat

1. Accueil : parcourez les catégories, les idées cadeaux (onglets) et les coups de cœur.
2. Boutique : recherchez « lampe », filtrez par catégorie ou budget, triez par prix.
3. Ajoutez des produits (le compteur du panier s'anime, une notification apparaît).
4. Ouvrez le panier (icône sac) : modifiez les quantités, retirez un article. Rechargez la page : le panier est conservé.
5. « Passer la commande » : essayez de valider à vide pour voir la validation, puis remplissez le formulaire. Pour la carte, utilisez un numéro de test public : `4242 4242 4242 4242` (Visa) ou `5555 5555 5555 4444` (Mastercard), une date future (ex. `12/29`) et n'importe quel cryptogramme à 3 chiffres.
6. Après le « paiement » (1,4 s simulées) : page de confirmation avec numéro de commande et carte utilisée (marque + 4 derniers chiffres), panier vidé.
7. `commandes.html` : historique des commandes passées dans ce navigateur.

## Important : comment fonctionnent les commandes

- Il n'y a **ni serveur ni base de données**. Les commandes sont enregistrées dans le **localStorage du navigateur** utilisé.
- Elles **ne sont pas transmises à un commerçant** et **ne sont pas visibles depuis un autre appareil** ou un autre navigateur. Effacer les données du site les supprime.
- **Le paiement par carte est simulé.** Le formulaire vérifie le numéro (algorithme de Luhn, Visa / Mastercard / American Express), la date et le cryptogramme, puis attend 1,4 s. **Rien n'est débité ni envoyé** à une banque ou à un serveur. Le numéro complet et le cryptogramme sont effacés du formulaire au moment de la validation et **ne sont jamais enregistrés** : seuls la marque, les 4 derniers chiffres, le titulaire et la date d'expiration sont gardés avec la commande.
- Le site n'affiche plus aucune mention « démonstration ». **Ne le mettez donc pas en ligne tel quel** : de vrais clients croiraient avoir payé et passé commande. Avant toute mise en ligne, remplacez le bloc carte par un prestataire de paiement (Stripe Checkout, PayPal…) et branchez un vrai système de commandes et d'e-mailing (la newsletter n'envoie rien non plus).
- Les champs carte ont `autocomplete="off"` pour éviter que le navigateur propose les vraies cartes enregistrées.

### Recevoir les commandes par WhatsApp (facultatif)

Dans `js/config.js`, renseignez le numéro WhatsApp de la boutique au format international, chiffres uniquement :

```js
whatsapp: "33612345678", // pour 06 12 34 56 78
```

Sur la confirmation et dans l'historique, un bouton « Envoyer via WhatsApp » ouvre alors un message pré-rempli (produits, quantités, totaux, coordonnées). Le client doit appuyer lui-même sur « Envoyer » dans WhatsApp. Sans numéro, aucun bloc WhatsApp n'est affiché et la commande reste uniquement locale.

## Personnaliser

| Fichier | À modifier |
|---|---|
| `js/config.js` | Nom, coordonnées et réseaux sociaux (vides par défaut : rien ne s'affiche tant qu'ils ne sont pas remplis), frais et seuils de livraison à domicile et en point relais (`livraison.relais` : réseau, prix, seuil, lien de recherche), logos de paiement affichés, pays, WhatsApp, promotion, **coefficient de marge** (`marge.coefficient` : prix de vente = prix fournisseur × coefficient, 1,6 par défaut ; ne pas descendre sous 1,43 tant que la promo -30 % est active), date de vérification des prix |
| `js/products.js` | Produits : prix fournisseur (`prixFournisseur`), statut (`disponible`, `limite`, `differe`, `indisponible`), stock, badges, descriptions |
| `css/style.css` | Couleurs et typographies (variables en tête de fichier) |

## Structure

```
index.html  boutique.html  produit.html  panier.html  checkout.html  confirmation.html  commandes.html
css/        style.css, responsive.css
js/         config.js, products.js, cart.js, app.js, home.js, shop.js, product.js, checkout.js, orders.js
assets/images/
  products/     82 visuels produits détourés (WebP)
  categories/   photos d'univers
  banners/      hero et bannières
  branding/     logo.svg, favicon.svg
documentation/
  references-design.md   recherche visuelle, références, direction artistique, palette
  sources-produits.md    annonce AliExpress, prix fournisseur et prix de vente de chaque produit, crédits photos
  notes-projet.md        architecture, tests réalisés, limites
  captures/              captures de la recherche visuelle
```

## Avant une mise en ligne réelle

- Renseigner l'e-mail, le téléphone, l'adresse et les réseaux sociaux dans `js/config.js`.
- Vérifier le prix de chaque variante chez le fournisseur avant de commander, puis actualiser les prix et les stocks.
- Adapter le délai de livraison affiché aux délais réels du fournisseur (souvent 7 à 15 jours depuis la Chine).
- Demander au fournisseur l'accord pour utiliser ses photos, ou photographier vos propres exemplaires.
- Brancher un vrai système de commande et de paiement (ce prototype n'en a pas, volontairement).
"# site-e-commerce-noel" 
"# site-e-commerce-noel" 
