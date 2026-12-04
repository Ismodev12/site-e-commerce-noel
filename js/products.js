/* =========================================================
   Maison Givre · Catalogue centralisé (72 références)
   Prix relevés le 3 décembre 2026 sur la page produit indiquée dans `source`
   (Amazon.fr, livraison 75001, TVA incluse) sauf mention contraire.
   `prixReference` : prix barré affiché par la source le jour du relevé
   (prix conseillé ou prix de référence du vendeur). Jamais inventé.
   `stock` : stock de démonstration de la boutique, calé sur la disponibilité
   observée chez la source quand elle était indiquée.
   ========================================================= */
(function () {
  const AMZ = (asin) => ({ nom: "Amazon.fr", url: "https://www.amazon.fr/dp/" + asin });
  const IMG = (key, nums) => nums.map((n) => `assets/images/products/${key}-${n}.webp`);
  const POINTURES = (min, max) => {
    const out = [];
    for (let i = min; i <= max; i++) out.push(String(i));
    return out;
  };

  const CATEGORIES = [
    { id: "high-tech", nom: "High-tech", accroche: "Smartphones, audio, liseuses", image: "assets/images/categories/high-tech.webp" },
    { id: "gaming", nom: "Gaming", accroche: "Consoles, jeux, accessoires", image: "assets/images/categories/gaming.webp" },
    { id: "beaute", nom: "Beauté", accroche: "Coffrets, parfums, coiffure", image: "assets/images/categories/beaute.webp" },
    { id: "mode", nom: "Mode", accroche: "Sneakers, montres, bijoux", image: "assets/images/categories/mode.webp" },
    { id: "maison", nom: "Maison", accroche: "Lumière, café, parfum d'intérieur", image: "assets/images/categories/maison.webp" },
    { id: "jouets", nom: "Jouets", accroche: "LEGO, Pokémon, peluches", image: "assets/images/categories/jouets.webp" },
    { id: "sport", nom: "Sport", accroche: "Running, récupération, gourdes", image: "assets/images/categories/sport.webp" },
    { id: "cuisine", nom: "Cuisine", accroche: "Arts de la table et gourmandise", image: "assets/images/categories/cuisine.webp" },
    { id: "livres", nom: "Livres & lifestyle", accroche: "BD, romans, papeterie", image: "assets/images/categories/livres.webp" }
  ];

  const STATUTS = {
    disponible: { label: "En stock", achetable: true },
    limite: { label: "Stock limité", achetable: true },
    differe: { label: "Expédition différée", achetable: true },
    indisponible: { label: "Momentanément indisponible", achetable: false }
  };

  const P = [
    /* ---------------- HIGH-TECH (12) ---------------- */
    {
      id: "iphone-17-pro-max", nom: "iPhone 17 Pro Max 512 Go", marque: "Apple", categorie: "high-tech",
      prix: 1569.22, prixReference: 1729, images: IMG("ip17", [1, 2, 3]), coloris: "Orange cosmique",
      variantes: null, statut: "disponible", stock: 6, badge: "Idée cadeau", sortie: "2025-09",
      pour: ["lui", "elle", "tech", "premium"], selection: true,
      description: "Le grand format de la génération 17 : un écran de 6,9 pouces, la puce A19 Pro et une autonomie qui tient sans peine une longue journée de fêtes. Son triple module photo Pro Fusion capture les repas aux chandelles comme les sorties dans la neige. La version 512 Go laisse de la place pour toutes les vidéos de l'année.",
      caracteristiques: ["Écran Super Retina XDR 6,9 pouces", "Puce A19 Pro", "Stockage 512 Go", "Caméra avant Center Stage", "Châssis aluminium, coloris orange cosmique"],
      source: AMZ("B0FQG85891"), note: "Apple a remplacé ce modèle par l'iPhone 18 Pro Max sur apple.com en septembre 2026 ; il reste vendu neuf chez les distributeurs."
    },
    {
      id: "iphone-18-pro-max", nom: "iPhone 18 Pro Max 256 Go", marque: "Apple", categorie: "high-tech",
      prix: 1629, prixReference: null, images: IMG("ip18", [1, 2]), coloris: "Bourgogne",
      variantes: null, statut: "disponible", stock: 8, badge: "Tendance 2026", sortie: "2026-09",
      pour: ["lui", "elle", "tech", "premium"], selection: false, coupDeCoeur: true,
      description: "Le dernier iPhone haut de gamme, sorti en septembre 2026, dans un bourgogne profond qui s'accorde parfaitement aux fêtes. Pour offrir ce qui se fait de plus récent chez Apple, sans hésiter sur le modèle.",
      caracteristiques: ["Génération septembre 2026", "Stockage 256 Go", "Grand écran Pro Max", "Coloris bourgogne"],
      source: AMZ("B0HJBDGDY1")
    },
    {
      id: "galaxy-s26-ultra", nom: "Galaxy S26 Ultra 256 Go", marque: "Samsung", categorie: "high-tech",
      prix: 999, prixReference: 1569, images: IMG("s26u", [1, 3]), coloris: "Violet",
      variantes: null, statut: "limite", stock: 12, badge: "Tendance 2026", sortie: "2026-02",
      pour: ["lui", "elle", "tech", "premium"], selection: true,
      description: "Le fleuron Android de 2026, avec son stylet S Pen intégré et Galaxy AI pour traduire, résumer ou retoucher en un geste. Un écran immense, une photo de nuit très convaincante et un chargeur rapide 25 W fourni dans la boîte.",
      caracteristiques: ["Android 16 avec Galaxy AI", "12 Go de RAM, 256 Go de stockage", "Stylet S Pen intégré", "Chargeur secteur 25 W inclus", "Version française"],
      source: AMZ("B0G53SG3X5")
    },
    {
      id: "apple-watch-series-12", nom: "Apple Watch Series 12 GPS 42 mm", marque: "Apple", categorie: "high-tech",
      prix: 399, prixReference: 449, images: IMG("aw12", [1, 2]), coloris: "Aluminium bronze sombre, bracelet sport",
      variantes: null, statut: "disponible", stock: 10, badge: "Tendance 2026", sortie: "2026-09",
      pour: ["elle", "lui", "tech"], selection: true,
      description: "La montre qui veille sur la forme sans se faire remarquer : suivi du sommeil, variabilité cardiaque pour mesurer le stress et la récupération, notifications d'hypertension. Le boîtier bronze sombre lui donne une allure de bijou discret.",
      caracteristiques: ["Boîtier aluminium 42 mm", "Version GPS", "Suivi cardiaque et VFC", "Notifications d'hypertension", "Compatible iPhone"],
      source: AMZ("B0HJ9YFY6V")
    },
    {
      id: "airpods-pro-3", nom: "AirPods Pro 3", marque: "Apple", categorie: "high-tech",
      prix: 199, prixReference: 249, images: IMG("app3", [1]), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 20, badge: "Idée cadeau", sortie: "2025-09",
      pour: ["elle", "lui", "tech"], selection: true,
      description: "La réduction de bruit la plus poussée d'Apple, deux fois plus efficace que la génération précédente selon la marque. Ils mesurent aussi la fréquence cardiaque pendant le sport : un cadeau qui accompagne autant le métro que le footing du dimanche.",
      caracteristiques: ["Réduction active du bruit", "Mesure de la fréquence cardiaque", "Audio spatial personnalisé", "Boîtier de charge USB-C"],
      source: AMZ("B0FQF32239")
    },
    {
      id: "sony-wh-1000xm6", nom: "Casque WH-1000XM6", marque: "Sony", categorie: "high-tech",
      prix: 349.99, prixReference: 449, images: IMG("wh1000xm6", [1]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 14, badge: "Coup de cœur", sortie: "2025-05",
      pour: ["lui", "elle", "tech"], selection: false, coupDeCoeur: true,
      description: "Le casque qui fait disparaître l'open space et le train du retour. Sony a encore affiné sa réduction de bruit et son confort : on le garde des heures sans y penser. Pliable, il se range dans un étui compact pour les voyages des fêtes.",
      caracteristiques: ["Réduction de bruit adaptative", "Bluetooth multipoint", "Pliable avec étui", "Autonomie longue durée"],
      source: AMZ("B0F2TT8Q7M")
    },
    {
      id: "ipad-air-m4", nom: "iPad Air 11 pouces (M4) 128 Go", marque: "Apple", categorie: "high-tech",
      prix: 729, prixReference: 819, images: IMG("ipadair", [1, 2]), coloris: "Bleu",
      variantes: null, statut: "disponible", stock: 9, badge: "Tendance 2026", sortie: "2026-03",
      pour: ["elle", "lui", "tech", "premium"], selection: false,
      description: "La tablette polyvalente par excellence, désormais animée par la puce M4. Assez puissante pour le dessin et le montage, assez légère pour les séries au lit. Le Wi-Fi 7 accélère les téléchargements de la soirée de Noël.",
      caracteristiques: ["Écran Liquid Retina 11 pouces", "Puce M4", "128 Go", "Wi-Fi 7 avec puce Apple N1", "Touch ID"],
      source: AMZ("B0GQV4XW46")
    },
    {
      id: "kindle-colorsoft", nom: "Kindle Colorsoft 16 Go", marque: "Amazon", categorie: "high-tech",
      prix: 299.99, prixReference: null, images: IMG("kindlecs", [2, 1]), coloris: "Noir",
      variantes: null, statut: "limite", stock: 8, badge: "Idée cadeau", sortie: "2024-10",
      pour: ["elle", "lui"], selection: false,
      description: "La liseuse Kindle passe à la couleur : couvertures, bandes dessinées et surlignages apparaissent enfin en teintes douces, sans fatiguer les yeux. Étanche, elle suit son lecteur jusqu'au bain moussant du 25 décembre.",
      caracteristiques: ["Écran couleur 7 pouces", "16 Go de stockage", "Éclairage réglable", "Étanche"],
      source: AMZ("B0CX8MQF7R")
    },
    {
      id: "kobo-libra-colour", nom: "Kobo Libra Colour", marque: "Rakuten Kobo", categorie: "high-tech",
      prix: 237.98, prixReference: 269.99, images: IMG("kobolc", [1, 2]), coloris: "Noir",
      variantes: null, statut: "limite", stock: 5, badge: "Coup de cœur", sortie: "2024-04",
      pour: ["elle", "lui"], selection: false,
      description: "Une liseuse couleur avec boutons physiques pour tourner les pages d'une main, et la possibilité d'annoter au stylet (vendu séparément). Elle accepte les livres de nombreuses librairies et l'emprunt en bibliothèque.",
      caracteristiques: ["Écran E Ink Kaleido 3 de 7 pouces", "Boutons de page", "Compatible stylet Kobo", "Étanche"],
      source: AMZ("B0CZXX465Z")
    },
    {
      id: "instax-mini-41", nom: "Instax mini 41", marque: "Fujifilm", categorie: "high-tech",
      prix: 99, prixReference: 109.99, images: IMG("instax", [1, 2, 3]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 18, badge: "Idée cadeau", sortie: "2025-04",
      pour: ["elle", "lui", "petits"], selection: true,
      description: "L'appareil instantané qui fait sortir les photos du téléphone. Exposition automatique, mode gros plan et petit miroir pour les selfies : chaque invité repart avec son souvenir du réveillon.",
      caracteristiques: ["Exposition automatique", "Flash intégré", "Mode gros plan et miroir selfie", "Film instax mini (vendu séparément)"],
      source: AMZ("B0DYVSGMT5")
    },
    {
      id: "marshall-emberton-iii", nom: "Enceinte Emberton III", marque: "Marshall", categorie: "high-tech",
      prix: 119, prixReference: 179, images: IMG("emberton", [1, 2]), coloris: "Noir et laiton",
      variantes: null, statut: "disponible", stock: 11, badge: "Idée cadeau", sortie: "2024-06",
      pour: ["lui", "elle", "tech"], selection: false,
      description: "Le look d'un ampli de légende dans une enceinte qui tient dans la main. Plus de 32 heures d'écoute, résistance IP67 à l'eau et à la poussière : elle passe de la cuisine du réveillon au chalet sans broncher.",
      caracteristiques: ["Plus de 32 h d'autonomie", "Certifiée IP67", "Son stéréo multidirectionnel", "Charge rapide"],
      source: AMZ("B0DDCJMDJC")
    },
    {
      id: "dji-osmo-pocket-3", nom: "Osmo Pocket 3", marque: "DJI", categorie: "high-tech",
      prix: 306.5, prixReference: 429, images: IMG("osmo", [1]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 7, badge: "Coup de cœur", sortie: "2023-10",
      pour: ["lui", "elle", "tech"], selection: false,
      description: "Une caméra stabilisée de poche avec un grand capteur de 1 pouce, idéale pour filmer les fêtes même en lumière tamisée. L'écran pivote pour passer du paysage au format vertical des réseaux sociaux.",
      caracteristiques: ["Capteur CMOS 1 pouce", "Vidéo 4K jusqu'à 120 i/s", "Stabilisation 3 axes", "Écran rotatif 2 pouces"],
      source: AMZ("B0CG19QXWD")
    },

    /* ---------------- GAMING (10) ---------------- */
    {
      id: "playstation-5", nom: "Console PlayStation 5 Standard 1 To", marque: "Sony", categorie: "gaming",
      prix: 649.99, prixReference: null, images: IMG("ps5", [1]), coloris: "Blanc",
      variantes: null, statut: "indisponible", stock: 0, badge: null, sortie: "2025-09",
      pour: ["gaming", "lui", "enfants", "premium"], selection: false,
      description: "La PS5 avec lecteur Blu-ray 4K et 1 To de stockage, livrée avec une manette DualSense. Depuis la sortie de GTA VI le 19 novembre 2026, les stocks français sont très tendus : nous la présentons au prix officiel Sony, sans la proposer à l'achat tant qu'un réassort n'est pas confirmé.",
      caracteristiques: ["Lecteur Blu-ray Ultra HD", "SSD 1 To", "Manette DualSense incluse", "Ray tracing et audio 3D"],
      source: { nom: "Prix officiel Sony France et état des stocks (Blog Nouvelles Technologies, Clubic)", url: "https://www.blog-nouvelles-technologies.fr/395393/ps5-black-friday-2026-prix-stocks-penurie/" },
      messageClient: "Victime de son succès depuis la sortie de GTA VI : la console est momentanément indisponible. Revenez vite, nous attendons un réassort.",
      note: "Prix officiel depuis le 2 avril 2026. Rupture constatée chez les principaux revendeurs fin novembre 2026."
    },
    {
      id: "gta-vi-ps5", nom: "Grand Theft Auto VI · PS5", marque: "Rockstar Games", categorie: "gaming",
      prix: 79.99, prixReference: null, images: IMG("gta6", [1, 2, 3]), coloris: null,
      variantes: null, statut: "disponible", stock: 30, badge: "Tendance 2026", sortie: "2026-11",
      pour: ["gaming", "lui"], selection: true, coupDeCoeur: true,
      description: "Le jeu le plus attendu de la décennie, commercialisé depuis le 19 novembre 2026. Retour à Vice City et dans l'État de Leonida avec Lucia et Jason, dans un monde ouvert d'une densité jamais vue. Édition standard PS5, code de téléchargement dans la boîte.",
      caracteristiques: ["Édition standard", "PlayStation 5", "Code de téléchargement en boîte (pas de disque)", "PEGI 18"],
      source: AMZ("B0GZW5D8YF"), note: "Version physique « code en boîte » : aucun disque n'est inclus."
    },
    {
      id: "manette-dualsense", nom: "Manette DualSense Techno Red", marque: "Sony", categorie: "gaming",
      prix: 64.99, prixReference: 84.99, images: IMG("dualsense", [1]), coloris: "Techno Red",
      variantes: null, statut: "disponible", stock: 25, badge: "Idée cadeau", sortie: "2025-01",
      pour: ["gaming", "petits"], selection: false,
      description: "La seconde manette indispensable pour jouer à deux pendant les vacances. Retour haptique et gâchettes adaptatives font ressentir chaque surface ; le rouge Techno Red ajoute une touche festive au salon.",
      caracteristiques: ["Retour haptique", "Gâchettes adaptatives", "Micro intégré", "Compatible PS5 et PC"],
      source: AMZ("B0GFX9VJLQ")
    },
    {
      id: "playstation-portal", nom: "PlayStation Portal", marque: "Sony", categorie: "gaming",
      prix: 249, prixReference: null, images: IMG("portal", [1]), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 9, badge: "Coup de cœur", sortie: "2023-11",
      pour: ["gaming"], selection: false,
      description: "Pour continuer sa partie de PS5 depuis le canapé pendant que la famille regarde le film de Noël. Le Portal diffuse les jeux de la console en Wi-Fi sur un écran Full HD de 8 pouces, avec les sensations de la DualSense.",
      caracteristiques: ["Écran LCD 8 pouces 1080p", "Lecture à distance de la PS5 en Wi-Fi", "Retour haptique et gâchettes adaptatives", "Nécessite une PS5"],
      source: AMZ("B0DSPWD3RP")
    },
    {
      id: "nintendo-switch-2", nom: "Console Nintendo Switch 2", marque: "Nintendo", categorie: "gaming",
      prix: 429.99, prixReference: 499.99, images: IMG("switch2", [1, 2, 3]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 15, badge: "Idée cadeau", sortie: "2025-06",
      pour: ["gaming", "enfants", "premium"], selection: true,
      description: "La console familiale de la saison, à brancher sur la télévision ou à emporter. Cette révision récente dispose d'une batterie remplaçable par l'utilisateur. Plus grand écran, Joy-Con aimantés et rétrocompatibilité avec la plupart des jeux Switch.",
      caracteristiques: ["Mode salon et mode portable", "Batterie remplaçable par l'utilisateur", "Joy-Con 2 aimantés", "Compatible avec la plupart des jeux Switch"],
      source: AMZ("B0HCPTNRZJ")
    },
    {
      id: "mario-kart-world", nom: "Mario Kart World", marque: "Nintendo", categorie: "gaming",
      prix: 65.99, prixReference: 89.99, images: IMG("mkw", [1, 2, 3]), coloris: null,
      variantes: null, statut: "differe", stock: 20, badge: "Idée cadeau", sortie: "2025-06",
      pour: ["gaming", "enfants"], selection: false,
      description: "Le Mario Kart taillé pour la Switch 2 : un monde ouvert à parcourir entre les circuits et des courses à 24 pilotes. Le jeu parfait pour les après-midi en famille, du plus petit au grand-père compétitif.",
      caracteristiques: ["Exclusivité Nintendo Switch 2", "Courses à 24 joueurs", "Jusqu'à 4 joueurs sur une console", "PEGI 3"],
      source: AMZ("B0F3J9FTLC"), messageClient: "Forte demande : expédition sous 1 à 2 mois.",
      note: "Le jour du relevé, la source indiquait une expédition sous 1 à 2 mois."
    },
    {
      id: "donkey-kong-bananza", nom: "Donkey Kong Bananza", marque: "Nintendo", categorie: "gaming",
      prix: 74.98, prixReference: null, images: IMG("dkb", [1, 2, 3]), coloris: null,
      variantes: null, statut: "limite", stock: 9, badge: "Coup de cœur", sortie: "2025-07",
      pour: ["gaming", "enfants"], selection: false,
      description: "Donkey Kong creuse, frappe et détruit presque tout le décor dans cette aventure en 3D inventive. Un jeu réjouissant qui se partage à deux, avec Pauline en renfort.",
      caracteristiques: ["Exclusivité Nintendo Switch 2", "Aventure 3D", "Mode coopératif à deux", "Décors destructibles"],
      source: AMZ("B0F3NVWM37")
    },
    {
      id: "pokemon-legendes-za", nom: "Légendes Pokémon : Z-A + Méga Dimension", marque: "Nintendo / The Pokémon Company", categorie: "gaming",
      prix: 89.99, prixReference: 99.99, images: IMG("pkmza", [1]), coloris: null,
      variantes: null, statut: "limite", stock: 10, badge: "Idée cadeau", sortie: "2025-12",
      pour: ["gaming", "enfants"], selection: false,
      description: "L'aventure Pokémon à Illumis, inspirée de Paris, dans son édition Nintendo Switch 2 accompagnée du contenu additionnel Méga Dimension. Un cadeau idéal pour les fans de Méga-Évolutions.",
      caracteristiques: ["Édition Nintendo Switch 2", "Contenu additionnel Méga Dimension inclus", "Ville d'Illumis", "PEGI 7"],
      source: AMZ("B0HLZP1P37")
    },
    {
      id: "pulse-elite", nom: "Casque-micro sans fil Pulse Elite", marque: "Sony", categorie: "gaming",
      prix: 140, prixReference: 149.99, images: IMG("pulse", [1]), coloris: "Noir minuit",
      variantes: null, statut: "disponible", stock: 8, badge: null, sortie: "2025-03",
      pour: ["gaming"], selection: false,
      description: "Le casque officiel PlayStation à haut-parleurs magnétiques planaires, pour entendre exactement d'où vient l'ennemi. Son micro escamotable filtre les bruits de fond et il se connecte aussi au PC et au Mac.",
      caracteristiques: ["Haut-parleurs magnétiques planaires", "Micro rétractable avec réduction de bruit", "Compatible PS5, PC et Mac", "Sans fil"],
      source: AMZ("B0DSPWT99L")
    },
    {
      id: "manette-pro-switch-2", nom: "Manette Pro Nintendo Switch 2", marque: "Nintendo", categorie: "gaming",
      prix: 74.99, prixReference: 89.99, images: IMG("procon2", [1, 2, 3]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 14, badge: null, sortie: "2025-06",
      pour: ["gaming"], selection: false,
      description: "La manette confortable pour les longues sessions sur Switch 2, avec deux boutons arrière programmables et une prise jack. Sa prise en main ferme rend Mario Kart World encore plus précis.",
      caracteristiques: ["Boutons arrière GL et GR", "Prise jack 3,5 mm", "Bouton C pour GameChat", "Batterie rechargeable"],
      source: AMZ("B0F3JR79YY")
    },

    /* ---------------- BEAUTÉ (8) ---------------- */
    {
      id: "dyson-airwrap-co-anda-2x", nom: "Airwrap Co-anda2x · coffret Prune cuivré", marque: "Dyson", categorie: "beaute",
      prix: 649, prixReference: null, images: IMG("airwrap", [2]), coloris: "Prune cuivré, édition limitée",
      variantes: null, statut: "limite", stock: 1, badge: "Dernières pièces", sortie: "2025-09",
      pour: ["elle", "premium"], selection: true, coupDeCoeur: true,
      description: "Le multistyler Dyson de nouvelle génération, avec une pression d'air deux fois supérieure, présenté en coffret cadeau Prune cuivré pour Noël. Il sèche, boucle, lisse et donne du volume sans chaleur extrême, pour des cheveux raides à ondulés.",
      caracteristiques: ["Pression d'air doublée", "Embouts boucles, lissage et volume", "Pour cheveux raides à ondulés", "Coffret de Noël édition limitée"],
      source: AMZ("B0FM8PW57N")
    },
    {
      id: "dyson-supersonic-nural", nom: "Sèche-cheveux Supersonic Nural", marque: "Dyson", categorie: "beaute",
      prix: 299, prixReference: 399, images: IMG("supersonic", [1, 2]), coloris: "Cheveux bouclés à frisés",
      variantes: null, statut: "differe", stock: 6, badge: "Idée cadeau", sortie: "2025-03",
      pour: ["elle", "premium"], selection: false,
      description: "Un sèche-cheveux qui mesure la distance avec la chevelure et baisse la chaleur pour protéger le cuir chevelu. Cette version est livrée avec les accessoires adaptés aux cheveux bouclés à frisés.",
      caracteristiques: ["Capteur de distance", "Mode protection du cuir chevelu", "Accessoires pour boucles", "Embouts magnétiques"],
      source: AMZ("B0F7LT3PGH"), messageClient: "Forte demande : expédition sous 4 à 7 mois.",
      note: "Le jour du relevé, la source indiquait une expédition sous 4 à 7 mois."
    },
    {
      id: "ghd-chronos", nom: "Lisseur Chronos", marque: "ghd", categorie: "beaute",
      prix: 258, prixReference: 379, images: IMG("ghd", [1]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 9, badge: "Idée cadeau", sortie: "2024-01",
      pour: ["elle"], selection: false,
      description: "Le lisseur le plus abouti de ghd, qui promet un coiffage trois fois plus rapide en un seul passage et un résultat qui tient la journée. Une valeur sûre pour qui se coiffe tous les matins.",
      caracteristiques: ["Technologie HD Motion-Responsive", "Coiffage en un passage", "Pour tous types de cheveux", "Arrêt automatique"],
      source: AMZ("B0CSTC6R4G")
    },
    {
      id: "foreo-luna-4", nom: "LUNA 4 brosse nettoyante visage", marque: "FOREO", categorie: "beaute",
      prix: 113.9, prixReference: 199, images: IMG("foreo", [1]), coloris: "Lavande",
      variantes: null, statut: "disponible", stock: 12, badge: null, sortie: "2022-09",
      pour: ["elle"], selection: false,
      description: "Une brosse en silicone douce qui nettoie la peau en une minute grâce à 16 intensités de pulsations, puis la masse pour la raffermir. Hygiénique et rechargeable, elle dure des années.",
      caracteristiques: ["16 intensités T-Sonic", "Massages raffermissants guidés par l'appli", "Silicone hygiénique", "Rechargeable"],
      source: AMZ("B0BFQLHRXK")
    },
    {
      id: "rituals-sakura-coffret", nom: "Coffret The Ritual of Sakura", marque: "Rituals", categorie: "beaute",
      prix: 52.99, prixReference: 54.99, images: IMG("rituals", [1]), coloris: null,
      variantes: null, statut: "disponible", stock: 15, badge: "Petit prix", sortie: "2025-10",
      pour: ["elle", "petits"], selection: false,
      description: "Un rituel de soin parfumé à la fleur de cerisier et au lait de riz : de quoi transformer une douche ordinaire en moment de calme. Le coffret est prêt à glisser sous le sapin.",
      caracteristiques: ["Fleur de cerisier et lait de riz", "Gel douche, crème, huile et brume", "Coffret prêt à offrir"],
      source: AMZ("B0GDVR3V4W")
    },
    {
      id: "jpg-le-male-coffret", nom: "Coffret Le Male eau de toilette 125 ml + 20 ml", marque: "Jean Paul Gaultier", categorie: "beaute",
      prix: 107.49, prixReference: 115.02, images: IMG("lemale", [1]), coloris: null,
      variantes: null, statut: "disponible", stock: 7, badge: "Idée cadeau", sortie: "2024-10",
      pour: ["lui"], selection: false,
      description: "Le célèbre buste marin et son sillage de lavande, de menthe et de vanille, accompagné d'un format voyage de 20 ml. Un parfum culte qui ne déçoit jamais au pied du sapin.",
      caracteristiques: ["Eau de toilette 125 ml", "Vaporisateur voyage 20 ml", "Famille aromatique fougère"],
      source: AMZ("B0DLBJSH1L")
    },
    {
      id: "lancome-la-vie-est-belle", nom: "La Vie est Belle eau de parfum 50 ml", marque: "Lancôme", categorie: "beaute",
      prix: 79.36, prixReference: null, images: IMG("lavie", [1, 2]), coloris: null,
      variantes: null, statut: "disponible", stock: 10, badge: null, sortie: "2012-07",
      pour: ["elle"], selection: false,
      description: "Un gourmand floral devenu classique : iris, praliné et vanille dans le flacon au sourire de cristal. Une valeur sûre pour une première fois comme pour un renouvellement.",
      caracteristiques: ["Eau de parfum 50 ml", "Notes d'iris, praliné et vanille", "Vendu par Lancôme France"],
      source: AMZ("B0GV144V7X")
    },
    {
      id: "apivita-queen-bee-coffret", nom: "Coffret Queen Bee anti-âge", marque: "APIVITA", categorie: "beaute",
      prix: 63.99, prixReference: null, images: IMG("apivita", [1, 2]), coloris: null,
      variantes: null, statut: "disponible", stock: 8, badge: "Coup de cœur", sortie: "2026-10",
      pour: ["elle"], selection: false,
      description: "Une routine de soin grecque à la gelée royale : le sérum Queen Bee en format standard et sa crème légère, dans une trousse de fête. Un coffret soin premium à prix raisonnable.",
      caracteristiques: ["Sérum Queen Bee 30 ml", "Crèmes visage et yeux", "Gelée royale brevetée", "Trousse incluse"],
      source: AMZ("B0H26J9W52")
    },

    /* ---------------- MODE (8) ---------------- */
    {
      id: "adidas-samba-og", nom: "Samba OG", marque: "adidas", categorie: "mode",
      prix: 88, prixReference: null, images: IMG("samba", [1, 2, 3]), coloris: "Blanc, noir et gomme",
      variantes: { label: "Pointure (EU)", options: POINTURES(38, 46) }, statut: "disponible", stock: 16, badge: "Tendance 2026", sortie: "2023-01",
      pour: ["lui", "elle"], selection: true,
      description: "La silhouette de terrain devenue icône de rue, avec sa tige en cuir, ses bandes noires et sa semelle gomme. Elle va avec tout, du jean au manteau long.",
      caracteristiques: ["Tige en cuir pleine fleur", "Empiècement en daim", "Semelle en caoutchouc gomme", "Coupe homme, taille normalement"],
      source: AMZ("B07D76BNPG")
    },
    {
      id: "nike-air-max-ltd-3", nom: "Air Max LTD 3", marque: "Nike", categorie: "mode",
      prix: 108, prixReference: 119.99, images: IMG("am90", [1]), coloris: "Noir intégral",
      variantes: { label: "Pointure (EU)", options: POINTURES(39, 47) }, statut: "disponible", stock: 12, badge: null, sortie: "2014-01",
      pour: ["lui"], selection: false,
      description: "Une Air Max entièrement noire, confortable au quotidien grâce à son amorti Air visible au talon. Sobre, elle se porte en ville tout l'hiver.",
      caracteristiques: ["Amorti Max Air au talon", "Tige cuir et mesh", "Coloris tout noir"],
      source: AMZ("B00MAMY2T6")
    },
    {
      id: "fjallraven-kanken", nom: "Sac à dos Kånken", marque: "Fjällräven", categorie: "mode",
      prix: 73.7, prixReference: null, images: IMG("kanken", [1, 2, 3]), coloris: "Vert",
      variantes: null, statut: "disponible", stock: 14, badge: null, sortie: "1978-01",
      pour: ["elle", "lui", "enfants"], selection: false,
      description: "Le sac suédois au renard, imaginé à l'origine pour soulager le dos des écoliers. Sa toile Vinylon F résiste à tout et sa forme rectangulaire tient ordinateur, livres et goûter.",
      caracteristiques: ["Volume 16 litres", "Toile Vinylon F déperlante", "Poignées et bretelles", "Tapis d'assise amovible"],
      source: AMZ("B007AGQF7E")
    },
    {
      id: "casio-g-shock-ga-2100", nom: "G-Shock GA-2100", marque: "Casio", categorie: "mode",
      prix: 80.61, prixReference: 108, images: IMG("gshock", [1, 2, 3]), coloris: "Noir",
      variantes: null, statut: "limite", stock: 1, badge: "Dernières pièces", sortie: "2019-07",
      pour: ["lui", "petits"], selection: false,
      description: "La G-Shock octogonale au boîtier fin, surnommée par les amateurs pour son air de montre de luxe. Résistante aux chocs, étanche à 200 m et lisible en analogique comme en numérique.",
      caracteristiques: ["Boîtier en carbone 48,5 mm", "Étanche 200 m", "Affichage analogique et numérique", "Résistante aux chocs"],
      source: AMZ("B07WDD3YW9")
    },
    {
      id: "pandora-moments-coeur", nom: "Bracelet Moments fermoir cœur 18 cm", marque: "Pandora", categorie: "mode",
      prix: 91.9, prixReference: 99, images: IMG("pandora", [1, 2]), coloris: "Doré",
      variantes: null, statut: "limite", stock: 2, badge: "Dernières pièces", sortie: "2024-02",
      pour: ["elle"], selection: false,
      description: "Une maille serpent fine fermée par un cœur, à porter seule ou à habiller de charms au fil des années. Un cadeau qui commence une histoire.",
      caracteristiques: ["Maille serpent", "Fermoir en forme de cœur", "Longueur 18 cm", "Compatible charms Moments"],
      source: AMZ("B0D1KY32M2")
    },
    {
      id: "ugg-tasman-ii", nom: "Chaussons Tasman II", marque: "UGG", categorie: "mode",
      prix: 124.5, prixReference: null, images: IMG("ugg", [1, 2, 3]), coloris: "Bronze clair",
      variantes: { label: "Pointure (EU)", options: POINTURES(36, 42) }, statut: "disponible", stock: 10, badge: "Tendance 2026", sortie: "2023-09",
      pour: ["elle", "enfants"], selection: true,
      description: "Le chausson-mocassin en daim doublé de laine que l'on porte aussi bien au coin du feu que pour sortir le chien. Sa bordure tressée lui donne un charme chaleureux.",
      caracteristiques: ["Daim et doublure laine", "Bordure tressée", "Semelle extérieure légère", "Se porte dedans et dehors"],
      source: AMZ("B0G3KTT68F")
    },
    {
      id: "ray-ban-meta-gen-2", nom: "Lunettes connectées Ray-Ban Meta Wayfarer (Gen 2)", marque: "Ray-Ban × Meta", categorie: "mode",
      prix: 314.25, prixReference: 419, images: IMG("rayban", [1, 2]), coloris: "Noir mat",
      variantes: null, statut: "limite", stock: 2, badge: "Dernières pièces", sortie: "2025-09",
      pour: ["lui", "elle", "tech", "premium"], selection: false,
      description: "Des Wayfarer qui photographient, filment, diffusent la musique et répondent aux questions grâce à l'assistant Meta AI. La deuxième génération améliore l'autonomie et la qualité vidéo.",
      caracteristiques: ["Caméra intégrée", "Haut-parleurs ouverts et micros", "Assistant Meta AI", "Étui de charge"],
      source: AMZ("B0FLYDJHB4")
    },
    {
      id: "bellroy-hide-and-seek", nom: "Portefeuille Hide & Seek", marque: "Bellroy", categorie: "mode",
      prix: 99, prixReference: null, images: IMG("bellroy", [1, 2, 3]), coloris: "Cuir brun",
      variantes: null, statut: "disponible", stock: 9, badge: null, sortie: "2018-01",
      pour: ["lui"], selection: false,
      description: "Un portefeuille fin en cuir qui contient jusqu'à 12 cartes et des billets à plat, avec une poche cachée pour les cartes peu utilisées. Le genre de cadeau qu'on garde dix ans.",
      caracteristiques: ["Jusqu'à 12 cartes", "Poche à billets pleine longueur", "Compartiment caché", "Cuir tanné de façon responsable"],
      source: AMZ("B07F1XN5X3")
    },

    /* ---------------- MAISON (8) ---------------- */
    {
      id: "roborock-qrevo-edge-2", nom: "Robot aspirateur laveur Qrevo Edge 2", marque: "Roborock", categorie: "maison",
      prix: 479.99, prixReference: 899.99, images: IMG("qrevo", [1]), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 6, badge: "Tendance 2026", sortie: "2026-03",
      pour: ["premium"], selection: true,
      description: "Un robot qui aspire avec 25 000 Pa et lave les sols, puis vide, lave et sèche lui-même ses serpillières sur sa station. Haut de moins de 8 cm, il passe sous les canapés où se cachent les aiguilles du sapin.",
      caracteristiques: ["Aspiration 25 000 Pa", "Hauteur 7,98 cm", "Station de vidage et de lavage", "Serpillières rotatives"],
      source: AMZ("B0GMHC87FB")
    },
    {
      id: "dyson-v15-detect-absolute", nom: "Aspirateur V15 Detect Absolute", marque: "Dyson", categorie: "maison",
      prix: 631.5, prixReference: 668, images: IMG("v15", [1]), coloris: "Jaune et nickel",
      variantes: null, statut: "limite", stock: 2, badge: "Dernières pièces", sortie: "2021-03",
      pour: ["premium"], selection: false,
      description: "L'aspirateur balai qui éclaire la poussière invisible d'un faisceau laser et compte les particules aspirées. Puissant, il passe des tapis au plafond sans fil.",
      caracteristiques: ["Révélateur de poussière laser", "Capteur de particules", "Sans fil", "Accessoires inclus"],
      source: AMZ("B099NLCLZH")
    },
    {
      id: "philips-hue-go", nom: "Lampe portable Hue Go", marque: "Philips Hue", categorie: "maison",
      prix: 112.99, prixReference: 149.99, images: IMG("huego", [1, 2, 3]), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 13, badge: "Coup de cœur", sortie: "2022-09",
      pour: ["elle", "lui", "tech"], selection: false, coupDeCoeur: true,
      description: "Une lampe sans fil qui se pose sur la table du réveillon puis sur la terrasse. Des millions de couleurs, du blanc chaud de bougie aux scènes animées, et jusqu'à 48 heures d'autonomie.",
      caracteristiques: ["Sans fil, jusqu'à 48 h", "White & Color Ambiance", "Bouton de scènes sur le dessus", "Pilotable par application"],
      source: AMZ("B0B2PR4GXZ")
    },
    {
      id: "philips-hue-kit-essential", nom: "Kit de démarrage Hue Essential (Bridge + 4 ampoules)", marque: "Philips Hue", categorie: "maison",
      prix: 115.63, prixReference: 129.99, images: IMG("huekit", [1, 3]), coloris: null,
      variantes: null, statut: "disponible", stock: 10, badge: null, sortie: "2025-09",
      pour: ["tech", "lui"], selection: false,
      description: "Pour commencer l'éclairage connecté : un pont Hue et quatre ampoules E27 couleur. On programme le réveil en douceur, la lumière des fêtes ou l'extinction générale depuis son lit.",
      caracteristiques: ["Hue Bridge inclus", "4 ampoules E27 couleur", "Commande vocale et application", "Programmation horaire"],
      source: AMZ("B0FJXZJ9N7")
    },
    {
      id: "delonghi-magnifica-evo", nom: "Machine à café Magnifica Evo", marque: "De'Longhi", categorie: "maison",
      prix: 399.99, prixReference: null, images: IMG("delonghi", [1]), coloris: "Argent",
      variantes: null, statut: "disponible", stock: 7, badge: "Idée cadeau", sortie: "2021-09",
      pour: ["premium", "lui", "elle"], selection: false,
      description: "Le café en grains moulu à la minute, en une pression : espresso, café long ou cappuccino grâce à la buse vapeur. Une machine simple qui change les petits-déjeuners de toute l'année.",
      caracteristiques: ["Broyeur intégré", "5 boissons en accès direct", "Buse vapeur pour la mousse de lait", "Réservoir 1,8 l"],
      source: AMZ("B09CGSCBK5")
    },
    {
      id: "lampe-berger-essentielle", nom: "Coffret Lampe Berger Essentielle carrée", marque: "Maison Berger Paris", categorie: "maison",
      prix: 41.9, prixReference: null, images: IMG("berger", [1, 2]), coloris: "Verre transparent",
      variantes: null, statut: "disponible", stock: 12, badge: "Petit prix", sortie: "2019-09",
      pour: ["elle", "petits"], selection: false,
      description: "La lampe à catalyse française qui purifie et parfume l'air, livrée avec deux recharges de 250 ml. Un objet décoratif autant qu'un rituel de maison.",
      caracteristiques: ["Lampe à catalyse en verre", "2 recharges 250 ml", "Coffret cadeau"],
      source: AMZ("B07XQJZ93S")
    },
    {
      id: "yankee-candle-cookie-noel", nom: "Grande jarre Signature « Cookie de Noël »", marque: "Yankee Candle", categorie: "maison",
      prix: 29, prixReference: 34.9, images: IMG("yankee", [1, 3]), coloris: null,
      variantes: null, statut: "disponible", stock: 20, badge: "Petit prix", sortie: "2022-09",
      pour: ["elle", "petits"], selection: false,
      description: "Le parfum du beurre, de la vanille et des biscuits tout juste sortis du four. Une grande bougie qui accompagne toute la saison des fêtes.",
      caracteristiques: ["Grande jarre Signature", "Parfum biscuit vanille", "Longue durée de combustion"],
      source: AMZ("B0BB1RGB4V")
    },
    {
      id: "sonos-era-100-sl", nom: "Enceinte Era 100 SL", marque: "Sonos", categorie: "maison",
      prix: 159, prixReference: 199, images: IMG("sonos", [1, 2, 3]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 11, badge: "Tendance 2026", sortie: "2026-05",
      pour: ["tech", "lui", "elle"], selection: false,
      description: "Une enceinte connectée compacte au son stéréo riche, qui diffuse par Wi-Fi, Bluetooth ou AirPlay 2. La porte d'entrée idéale dans l'univers Sonos, extensible pièce par pièce.",
      caracteristiques: ["Son stéréo", "Wi-Fi, Bluetooth, AirPlay 2", "Multiroom Sonos", "Format compact"],
      source: AMZ("B0GK9WHMKP")
    },

    /* ---------------- JOUETS & COLLECTIONS (10) ---------------- */
    {
      id: "lego-grogu-landau-75403", nom: "LEGO Star Wars Grogu et son landau (75403)", marque: "LEGO", categorie: "jouets",
      prix: 63.99, prixReference: 99.99, images: IMG("grogu", [1, 2, 3]), coloris: null,
      variantes: null, statut: "disponible", stock: 12, badge: "Coup de cœur", sortie: "2025-01",
      pour: ["enfants", "lui"], selection: true, coupDeCoeur: true,
      description: "Grogu en grand format, assis dans son landau flottant. Un bouton anime ses bras, sa tête et ses oreilles sont articulées : un set à construire puis à exposer pour les fans de The Mandalorian.",
      caracteristiques: ["Bras mobiles par bouton", "Tête et oreilles articulées", "Modèle d'exposition", "Dès 10 ans"],
      source: AMZ("B0DHSDMSWQ")
    },
    {
      id: "lego-ideas-niche-snoopy-21368", nom: "LEGO Ideas Peanuts : la niche de Snoopy (21368)", marque: "LEGO", categorie: "jouets",
      prix: 55.99, prixReference: 79.99, images: IMG("snoopy", [1, 2]), coloris: null,
      variantes: null, statut: "disponible", stock: 10, badge: "Tendance 2026", sortie: "2025-10",
      pour: ["enfants", "elle"], selection: true,
      description: "La niche rouge la plus célèbre de la bande dessinée, avec Snoopy allongé sur le toit. Un set Ideas plein de tendresse, pour les fans de Peanuts de tous âges.",
      caracteristiques: ["Snoopy à construire", "Niche rouge emblématique", "Série LEGO Ideas", "Modèle d'exposition"],
      source: AMZ("B0FPXDDTDB")
    },
    {
      id: "lego-maison-pain-epices-40809", nom: "LEGO La maison en pain d'épices festive (40809)", marque: "LEGO", categorie: "jouets",
      prix: 34.99, prixReference: 39.99, images: IMG("pain", [1, 2]), coloris: null,
      variantes: null, statut: "disponible", stock: 15, badge: "Idée cadeau", sortie: "2025-10",
      pour: ["enfants", "petits"], selection: false,
      description: "Une maisonnette de pain d'épices aux murs en glaçage, à construire en famille pendant l'Avent puis à poser sur le buffet. Le set de Noël le plus décoratif de la saison.",
      caracteristiques: ["Set saisonnier de Noël", "Décor en glaçage et sucreries", "Dès 10 ans"],
      source: AMZ("B0FTWYVHV9")
    },
    {
      id: "lego-botanicals-bouquet-rose-10342", nom: "LEGO Botanicals Le joli bouquet de fleurs roses (10342)", marque: "LEGO", categorie: "jouets",
      prix: 41.99, prixReference: 59.99, images: IMG("botanicals", [1, 2]), coloris: null,
      variantes: null, statut: "disponible", stock: 11, badge: null, sortie: "2024-12",
      pour: ["elle", "petits"], selection: false,
      description: "Quinze tiges de fleurs en briques, roses, marguerites et eucalyptus, pour un bouquet qui ne fane jamais. Un moment de construction apaisant pour adultes.",
      caracteristiques: ["15 tiges de fleurs", "Composition modulable", "Gamme pour adultes", "Dès 18 ans"],
      source: AMZ("B0DHSDBVKV")
    },
    {
      id: "lego-pokemon-pikachu-72164", nom: "LEGO Pokémon SMART Play : Pikachu et la cabane d'entraînement (72164)", marque: "LEGO", categorie: "jouets",
      prix: 49.99, prixReference: 69.99, images: IMG("legopika", [1, 2]), coloris: null,
      variantes: null, statut: "disponible", stock: 9, badge: "Tendance 2026", sortie: "2026-08",
      pour: ["enfants"], selection: false,
      description: "La toute nouvelle rencontre entre LEGO et Pokémon : Pikachu, sa cabane d'entraînement et la brique SMART Play qui réagit aux jeux. Le cadeau qui fera parler dans la cour de récréation.",
      caracteristiques: ["Gamme LEGO Pokémon 2026", "Compatible SMART Play", "Figurine Pikachu", "Dès 6 ans"],
      source: AMZ("B0GK86VB5T")
    },
    {
      id: "pokemon-collection-ultra-premium-30e", nom: "Pokémon JCC Collection Ultra-Premium 30ᵉ Anniversaire · Soirée", marque: "The Pokémon Company", categorie: "jouets",
      prix: 229.99, prixReference: null, images: IMG("upc30", [1, 2, 3]), coloris: null,
      variantes: null, statut: "indisponible", stock: 0, badge: "Tendance 2026", sortie: "2026-11",
      pour: ["enfants", "lui", "premium"], selection: false, coupDeCoeur: true,
      description: "Le coffret anniversaire des 30 ans de Pokémon, version Soirée (Noctali) : 30 boosters, des cartes promo exclusives et une pile d'accessoires de collection. Très demandé, il est momentanément épuisé.",
      caracteristiques: ["30 boosters", "Cartes promo exclusives", "Accessoires de collection", "Version Soirée"],
      source: AMZ("B0H8SZV8L7"), messageClient: "Coffret épuisé pour le moment : il n'est pas disponible à la commande.",
      note: "La source indiquait « Disponible sur invitation » le jour du relevé : non proposé à l'achat."
    },
    {
      id: "jellycat-bartholomew-bear", nom: "Peluche Bartholomew Bear (taille moyenne)", marque: "Jellycat", categorie: "jouets",
      prix: 56.1, prixReference: null, images: IMG("jellycat", [1]), coloris: "Brun fauve",
      variantes: null, statut: "disponible", stock: 8, badge: "Coup de cœur", sortie: "2018-01",
      pour: ["enfants", "elle"], selection: false,
      description: "L'ours le plus doux de Jellycat, au pelage brun fauve et au sourire brodé. On l'offre aux tout-petits comme aux adultes qui ne l'avoueront pas.",
      caracteristiques: ["Pelage très doux", "Taille moyenne", "Visage brodé"],
      source: AMZ("B0CM9Z77YS")
    },
    {
      id: "pop-mart-labubu-big-into-energy", nom: "Labubu The Monsters « Big Into Energy » (boîte surprise)", marque: "POP MART", categorie: "jouets",
      prix: 49.99, prixReference: null, images: IMG("labubu", [1]), coloris: "Modèle aléatoire",
      variantes: null, statut: "limite", stock: 5, badge: "Tendance 2026", sortie: "2025-04",
      pour: ["elle", "enfants", "petits"], selection: false,
      description: "Le petit monstre aux dents pointues devenu phénomène mondial, en pendentif peluche vinyle. Le modèle est tiré au hasard : la surprise fait partie du cadeau.",
      caracteristiques: ["Figurine peluche avec visage vinyle", "Modèle aléatoire", "Série Big Into Energy"],
      source: AMZ("B08DXYQG5G")
    },
    {
      id: "aventuriers-du-rail-europe", nom: "Les Aventuriers du Rail : Europe", marque: "Days of Wonder", categorie: "jouets",
      prix: 35.99, prixReference: 47.93, images: IMG("aventuriers", [1, 3]), coloris: null,
      variantes: null, statut: "disponible", stock: 14, badge: "Idée cadeau", sortie: "2005-01",
      pour: ["enfants", "petits"], selection: false,
      description: "Le grand classique des soirées en famille : on relie Paris à Constantinople en posant ses wagons et en creusant des tunnels. Facile à expliquer, difficile à lâcher.",
      caracteristiques: ["2 à 5 joueurs", "Dès 8 ans", "Parties de 30 à 60 minutes", "Version française"],
      source: AMZ("B000NJL2GO")
    },
    {
      id: "tamagotchi-paradise", nom: "Tamagotchi Paradise · Ciel", marque: "Bandai", categorie: "jouets",
      prix: 39.99, prixReference: 59.99, images: IMG("tamagotchi", [1]), coloris: "Bleu ciel",
      variantes: null, statut: "disponible", stock: 16, badge: "Petit prix", sortie: "2025-07",
      pour: ["enfants", "petits"], selection: false,
      description: "Le retour du compagnon virtuel, avec une molette de zoom qui permet d'explorer sa planète jusqu'aux cellules de son Tama. Nostalgie garantie pour les parents, découverte pour les enfants.",
      caracteristiques: ["Molette de zoom", "Planète à faire évoluer", "Plusieurs dizaines de personnages"],
      source: AMZ("B0F93NF6WF")
    },

    /* ---------------- SPORT (6) ---------------- */
    {
      id: "on-cloudmonster-3", nom: "Cloudmonster 3", marque: "On", categorie: "sport",
      prix: 199.99, prixReference: null, images: IMG("cloudmonster", [1, 2, 3]), coloris: "Blanc",
      variantes: { label: "Pointure (EU)", options: ["42.5"] }, statut: "limite", stock: 1, badge: "Dernières pièces", sortie: "2025-03",
      pour: ["lui", "premium"], selection: true,
      description: "La chaussure de running au rebond spectaculaire, avec ses grosses alvéoles CloudTec. Elle rend les sorties longues plus douces et se porte aussi en ville.",
      caracteristiques: ["Amorti maximal CloudTec", "Plaque Speedboard", "Coloris blanc", "Seule pointure disponible : 42,5"],
      source: AMZ("B0F7CRY5D6"), note: "Une seule paire en pointure 42,5 indiquée par la source le jour du relevé."
    },
    {
      id: "stanley-iceflow-flip-straw", nom: "Gobelet IceFlow Flip Straw 0,89 l", marque: "Stanley", categorie: "sport",
      prix: 49.95, prixReference: null, images: IMG("iceflow", [1, 2]), coloris: "Rose Quartz",
      variantes: null, statut: "disponible", stock: 22, badge: "Tendance 2026", sortie: "2025-02",
      pour: ["elle", "petits"], selection: false,
      description: "Le gobelet isotherme qui garde l'eau glacée pendant des heures, avec une paille rabattable et une poignée de transport. L'accessoire que l'on voit partout, de la salle de sport au bureau.",
      caracteristiques: ["Contenance 0,89 l", "Acier inoxydable isotherme", "Paille rabattable", "Poignée de transport"],
      source: AMZ("B0FBMG1QT2")
    },
    {
      id: "hoka-clifton-10", nom: "Clifton 10 (largeur Wide)", marque: "HOKA", categorie: "sport",
      prix: 111.99, prixReference: null, images: IMG("clifton", [1, 2, 3]), coloris: "Sage, Neon Flame",
      variantes: { label: "Pointure (EU)", options: ["40", "41 1/3", "42", "42 2/3", "43 1/3", "44", "44 2/3", "45 1/3", "46"] }, statut: "disponible", stock: 10, badge: null, sortie: "2025-06",
      pour: ["lui"], selection: false,
      description: "La chaussure de course polyvalente par excellence, encore plus moelleuse dans sa dixième version. Le chaussant large convient aux pieds qui aiment l'espace.",
      caracteristiques: ["Amorti épais et léger", "Chaussant large (Wide)", "Drop réduit", "Usage quotidien"],
      source: AMZ("B0F9QX62LD")
    },
    {
      id: "owala-freesip-710", nom: "Gourde FreeSip 710 ml", marque: "Owala", categorie: "sport",
      prix: 34.73, prixReference: 36.99, images: IMG("owala", [1]), coloris: "Dreamy Field",
      variantes: null, statut: "disponible", stock: 24, badge: "Petit prix", sortie: "2023-01",
      pour: ["elle", "enfants", "petits"], selection: false,
      description: "La gourde qui se boit à la paille ou à la goulée, d'une seule main, avec un capuchon verrouillable anti-fuite. Isotherme, elle garde la boisson fraîche toute la journée.",
      caracteristiques: ["710 ml", "Bec 2-en-1 paille ou goulée", "Acier inoxydable sans BPA", "Anneau de transport verrouillable"],
      source: AMZ("B0C59BYVTQ")
    },
    {
      id: "garmin-forerunner-570", nom: "Forerunner 570 · 42 mm", marque: "Garmin", categorie: "sport",
      prix: 517.89, prixReference: null, images: IMG("fr570", [1]), coloris: "Blanc et jaune",
      variantes: null, statut: "limite", stock: 8, badge: "Idée cadeau", sortie: "2025-05",
      pour: ["lui", "elle", "tech", "premium"], selection: false,
      description: "Une montre de course et de triathlon à l'écran AMOLED lumineux, qui guide l'entraînement et analyse la récupération. Jusqu'à 10 jours d'autonomie en mode montre.",
      caracteristiques: ["Écran tactile AMOLED 42 mm", "Jusqu'à 10 jours d'autonomie", "Jusqu'à 18 h en GPS", "Plans d'entraînement adaptatifs"],
      source: AMZ("B0F8QYGR9D")
    },
    {
      id: "theragun-mini-plus", nom: "Pistolet de massage Theragun Mini Plus", marque: "Therabody", categorie: "sport",
      prix: 269, prixReference: null, images: IMG("theragun", [1]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 8, badge: null, sortie: "2025-09",
      pour: ["lui", "elle"], selection: false,
      description: "Un pistolet de massage compact qui ajoute la chaleur à la percussion pour détendre les muscles après le sport ou une longue journée. Il se glisse dans un sac de voyage.",
      caracteristiques: ["Percussion et chaleur", "Format portable", "Application de routines guidées"],
      source: AMZ("B0FNX61RRD")
    },

    /* ---------------- CUISINE & GASTRONOMIE (5) ---------------- */
    {
      id: "nespresso-vertuo-pop", nom: "Machine Vertuo Pop", marque: "Nespresso × De'Longhi", categorie: "cuisine",
      prix: 49.99, prixReference: null, images: IMG("nespresso", [1, 3]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 18, badge: "Petit prix", sortie: "2022-09",
      pour: ["petits", "elle", "lui"], selection: false,
      description: "Une machine compacte qui lit le code de chaque capsule pour préparer espresso, café long ou mug avec la bonne crema. Le petit cadeau qui sert tous les matins.",
      caracteristiques: ["Système Vertuo à lecture de code", "4 tailles de tasse", "Format compact"],
      source: AMZ("B0B8DS337Z")
    },
    {
      id: "smeg-bouilloire-klf03", nom: "Bouilloire KLF03 1,7 l", marque: "Smeg", categorie: "cuisine",
      prix: 156.78, prixReference: null, images: IMG("smeg", [1, 2, 3]), coloris: "Crème",
      variantes: null, statut: "disponible", stock: 9, badge: "Coup de cœur", sortie: "2015-01",
      pour: ["elle"], selection: false, coupDeCoeur: true,
      description: "Les courbes années 50 de Smeg dans un crème lumineux, pour une cuisine qui a du style. Filtre anticalcaire lavable et arrêt automatique.",
      caracteristiques: ["Capacité 1,7 l", "Filtre anticalcaire lavable", "Arrêt automatique", "Socle 360°"],
      source: AMZ("B075WW8GGL")
    },
    {
      id: "le-creuset-cocotte-24", nom: "Cocotte Signature ronde 24 cm", marque: "Le Creuset", categorie: "cuisine",
      prix: 210.44, prixReference: 369, images: IMG("lecreuset", [1, 2, 3]), coloris: "Noir mat",
      variantes: null, statut: "disponible", stock: 7, badge: "Idée cadeau", sortie: "2015-01",
      pour: ["premium", "lui", "elle"], selection: true,
      description: "La cocotte en fonte émaillée qui se transmet de génération en génération. 4,2 litres pour la volaille du réveillon, les mijotés de janvier et le pain maison.",
      caracteristiques: ["Fonte émaillée", "Diamètre 24 cm, 4,2 l", "Tous feux dont induction, et four", "Fabriquée en France"],
      source: AMZ("B00NQYOFHG")
    },
    {
      id: "ninja-double-stack-xl", nom: "Friteuse sans huile Double Stack XL", marque: "Ninja", categorie: "cuisine",
      prix: 189.99, prixReference: 289.99, images: IMG("ninja", [1]), coloris: "Gris",
      variantes: null, statut: "disponible", stock: 10, badge: "Idée cadeau", sortie: "2024-06",
      pour: ["lui", "elle"], selection: false,
      description: "Deux tiroirs superposés pour cuire quatre aliments à la fois sans prendre plus de place sur le plan de travail. Idéale pour les familles nombreuses.",
      caracteristiques: ["2 tiroirs superposés", "Grande capacité", "Plusieurs programmes de cuisson", "Encombrement réduit"],
      source: AMZ("B0DQ5KTLFX")
    },
    {
      id: "kitchenaid-artisan-47", nom: "Robot pâtissier Artisan 4,7 l", marque: "KitchenAid", categorie: "cuisine",
      prix: 369, prixReference: 379.97, images: IMG("kitchenaid", [1, 2, 3]), coloris: "Milkshake",
      variantes: null, statut: "disponible", stock: 6, badge: "Coup de cœur", sortie: "2023-01",
      pour: ["elle", "premium"], selection: false,
      description: "Le robot iconique à tête inclinable, dans un rose poudré Milkshake. Bûches, brioches et sablés de Noël n'ont jamais été aussi simples.",
      caracteristiques: ["Bol inox 4,7 l", "Tête inclinable", "Fouet, batteur et crochet inclus", "Corps en métal"],
      source: AMZ("B0BLSM4PRW")
    },

    /* ---------------- LIVRES & LIFESTYLE (5) ---------------- */
    {
      id: "asterix-en-lusitanie", nom: "Astérix tome 41 : Astérix en Lusitanie", marque: "Éditions Albert René", categorie: "livres",
      prix: 10.99, prixReference: null, images: IMG("asterix41", [1]), coloris: null,
      variantes: null, statut: "disponible", stock: 30, badge: "Petit prix", sortie: "2025-10",
      pour: ["enfants", "lui", "petits"], selection: false,
      description: "Astérix et Obélix partent au Portugal antique dans le 41ᵉ album de la série. L'album qui se lit en famille le soir de Noël.",
      caracteristiques: ["Album cartonné", "Tome 41", "Scénario Fabcaro, dessin Didier Conrad"],
      source: AMZ("2017253707")
    },
    {
      id: "one-piece-tome-114", nom: "One Piece tome 114", marque: "Glénat", categorie: "livres",
      prix: 7.2, prixReference: null, images: IMG("onepiece", [1]), coloris: null,
      variantes: null, statut: "disponible", stock: 30, badge: "Petit prix", sortie: "2026-10",
      pour: ["enfants", "lui", "petits"], selection: false,
      description: "Le dernier volume de l'édition originale du manga d'Eiichirō Oda. Le petit cadeau qui fait toujours plaisir aux lecteurs qui suivent la série.",
      caracteristiques: ["Manga, édition originale", "Tome 114", "Format poche"],
      source: AMZ("234407113X")
    },
    {
      id: "freida-mcfadden-chere-debbie", nom: "Chère Debbie · Freida McFadden", marque: "City Éditions", categorie: "livres",
      prix: 22, prixReference: null, images: IMG("mcfadden", [1]), coloris: null,
      variantes: null, statut: "disponible", stock: 20, badge: "Idée cadeau", sortie: "2026-01",
      pour: ["elle", "petits"], selection: false,
      description: "Un thriller de la reine du suspense domestique, dont les romans s'arrachent depuis « La Femme de ménage ». Parfait pour la semaine entre Noël et le Nouvel An.",
      caracteristiques: ["Roman broché", "Thriller psychologique", "Traduit de l'anglais"],
      source: AMZ("2824624574")
    },
    {
      id: "moleskine-agenda-2027", nom: "Agenda hebdomadaire 2027, grand format", marque: "Moleskine", categorie: "livres",
      prix: 28, prixReference: null, images: IMG("moleskine", [1, 3]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 25, badge: "Petit prix", sortie: "2026-08",
      pour: ["elle", "lui", "petits"], selection: false,
      description: "Une semaine sur la page de gauche, des notes à droite : l'agenda classique pour organiser l'année 2027. Couverture souple et élastique de fermeture.",
      caracteristiques: ["Année 2027, 12 mois", "Format 13 × 21 cm", "Couverture souple", "Élastique et marque-page"],
      source: AMZ("B0G41HS989")
    },
    {
      id: "polaroid-now-gen-3", nom: "Appareil instantané Polaroid Now Gen 3", marque: "Polaroid", categorie: "livres",
      prix: 82.69, prixReference: 129.99, images: IMG("polaroid", [2, 1]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 10, badge: "Idée cadeau", sortie: "2025-01",
      pour: ["elle", "lui", "petits"], selection: false,
      description: "Le grand format carré Polaroid et ses couleurs inimitables, avec un autofocus à deux zones. Un appareil pour garder la trace des fêtes en vrais tirages.",
      caracteristiques: ["Format photo Polaroid i-Type et 600", "Autofocus deux zones", "Batterie rechargeable USB-C"],
      source: AMZ("B0DS4141DJ")
    }
  ];

  const DATE = "2026-12-03";

  // Promotion globale (js/config.js) : remise appliquée ici, une seule fois, pour tout le site.
  const PROMO = (window.GIVRE_CONFIG && window.GIVRE_CONFIG.promo) || null;
  const promoActive = !!(PROMO && PROMO.actif && PROMO.taux > 0 && Date.now() <= new Date(PROMO.fin).getTime());

  P.forEach((p, i) => {
    p.dateVerification = DATE;
    p.ordre = i; // pertinence éditoriale
    p.coupDeCoeur = !!p.coupDeCoeur;
    if (promoActive) {
      p.prixAvantPromo = p.prix;
      p.prix = Math.round(p.prix * (1 - PROMO.taux) * 100) / 100;
      p.prixReference = p.prixAvantPromo; // le prix barré devient le prix habituel de la boutique
      p.enPromo = true;
    }
  });

  window.GIVRE_DATA = { categories: CATEGORIES, statuts: STATUTS, produits: P, promo: promoActive ? PROMO : null };
})();
