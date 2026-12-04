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
    standard: 5.9,
    seuilGratuit: 100, // livraison offerte à partir de ce sous-total. Mettre null pour désactiver.
    delai: "3 à 5 jours ouvrés après expédition",
    // Livraison en point relais : le client choisit son point sur le site du réseau puis en saisit le nom et l'adresse.
    relais: {
      actif: true,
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

  dateVerificationPrix: "2026-12-03",
  devise: "EUR",
  locale: "fr-FR"
};
