/* =========================================================
   Maison Givre · Configuration commerciale
   Modifiez ce fichier pour personnaliser la boutique.
   ========================================================= */
window.GIVRE_CONFIG = {
  boutique: {
    nom: "Maison Givre",
    slogan: "Cadeaux choisis pour Noël 2026",
    // Coordonnées affichées dans le pied de page. Laissez "" pour ne rien afficher.
    email: "",      // ex. "contact@votre-domaine.fr"
    // Numéro inventé, pris dans la plage 01 99 00 xx xx que l'ARCEP réserve à la fiction : il n'appartient à personne.
    telephone: "01 99 00 12 25",
    // Adresse inventée : à remplacer par la vôtre avant une mise en ligne.
    adresse: "24 rue des Flocons, 75003 Paris",
    // Réseaux sociaux : seuls ceux renseignés apparaissent (ex. "https://www.instagram.com/votre-compte").
    reseaux: {
      instagram: "",
      pinterest: "",
      tiktok: "",
      facebook: ""
    }
  },

  // Frais de livraison (en euros). Utilisés dans le panier, la commande et la barre d'annonce.
  // `standard`, `seuilGratuit` et `delai` concernent la livraison à domicile (mode par défaut).
  livraison: {
    standard: 3.9,
    seuilGratuit: 49, // livraison offerte à partir de ce sous-total. Mettre null pour désactiver.
    delai: "3 à 5 jours ouvrés après expédition",
    // Livraison en point relais : le client choisit son point sur le site du réseau puis en saisit le nom et l'adresse.
    relais: {
      actif: false, // point relais désactivé : remettre true pour le proposer à nouveau
      reseau: "Mondial Relay",
      prix: 3.9,
      seuilGratuit: 60,
      delai: "3 à 6 jours ouvrés après expédition",
      // Page officielle de recherche des points relais (à vérifier / adapter selon votre transporteur).
      rechercheUrl: "https://www.mondialrelay.fr/trouver-le-point-relais-le-plus-proche-de-chez-moi/"
    }
  },

  // Pays proposés dans le formulaire de commande.
  pays: ["France", "Belgique", "Luxembourg", "Suisse", "Monaco", "Allemagne", "Espagne", "Italie", "Pays-Bas", "Portugal"],

  /* WhatsApp (facultatif).
     Renseignez le numéro de la boutique au format international, chiffres uniquement,
     sans « + » ni espaces. Exemple pour un numéro français 06 12 34 56 78 : "33612345678".
     Laissez vide ("") pour désactiver l'envoi : les commandes restent enregistrées localement. */
  whatsapp: "",

  // Moyens de paiement affichés dans le pied de page (logos dans assets/images/paiement/, source : datatrans/payment-logos, CC BY-SA 4.0).
  // Seule la carte bancaire est proposée au paiement (simulé).
  paiementsEnvisages: [
    { nom: "CB", logo: "cartes-bancaires" },
    { nom: "Visa", logo: "visa" },
    { nom: "Mastercard", logo: "mastercard" },
    { nom: "American Express", logo: "american-express" }
  ],

  /* Promotion appliquée à tous les produits. Elle s'arrête d'elle-même après la date de fin.
     Le prix barré affiché est le prix habituel de la boutique. Mettre actif: false pour la couper. */
  promo: {
    actif: true,
    taux: 0.3,                        // 30 %
    fin: "2026-12-24T23:59:59+01:00", // jusqu'au 24 décembre inclus (heure de Paris)
    libelle: "-30 % sur toute la boutique jusqu'au 24 décembre"
  },

  /* Coffret personnalisé offert avec chaque commande (photos dans assets/images/coffrets/). */
  coffrets: [
    { id: "kraft-etiquette", nom: "Kraft & étiquette", texte: "Papier kraft, ficelle sucre d'orge et étiquette écrite à la main.", image: "assets/images/coffrets/kraft-etiquette.webp" },
    { id: "ecrin-dore", nom: "Écrin doré", texte: "Boîte pailletée or et ruban blanc, pour un cadeau qui brille.", image: "assets/images/coffrets/ecrin-dore.webp" },
    { id: "noir-ruban-rouge", nom: "Noir & ruban rouge", texte: "Coffret noir mat, ruban de satin rouge : élégant et sobre.", image: "assets/images/coffrets/noir-ruban-rouge.webp" },
    { id: "rondes-neige", nom: "Boîtes rondes neige", texte: "Boîtes rondes blanches et rubans chocolat, ambiance chalet.", image: "assets/images/coffrets/rondes-neige.webp" }
  ],

  /* Marge appliquée au prix fournisseur (AliExpress) de chaque produit.
     Prix de vente = prix fournisseur × coefficient, arrondi à ,90 €.
     Attention : la promo ci-dessus retire 30 %. En dessous de 1,43 la boutique vend à perte
     pendant la promo. Avec 1,6 il reste environ 12 % de marge sur le prix promo. */
  marge: {
    coefficient: 1.6
  },

  /* Packs cadeaux (catégorie Coffrets & bijoux) : remise supplémentaire sur la somme des prix
     actuels des articles du pack. Pendant la promo à -30 %, 5 % de plus laisse environ 6 % de marge ;
     au-delà de 10 %, les packs sont vendus à perte. */
  packs: {
    remise: 0.05
  },

  dateVerificationPrix: "2026-12-07",
  devise: "EUR",
  locale: "fr-FR"
};
