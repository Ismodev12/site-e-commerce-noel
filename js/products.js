/* =========================================================
   Maison Givre · Catalogue centralisé (40 références)
   Produits sélectionnés sur AliExpress le 7 décembre 2026, parmi les plus vendus
   et les mieux notés de chaque recherche.
   `prixFournisseur` : prix relevé chez le fournisseur (variante décrite, en euros TTC).
   Le prix de vente se calcule automatiquement : prixFournisseur × coefficient de marge
   (réglable dans js/config.js, rubrique `marge`), arrondi à ,90 €.
   `stock` : stock affiché par la boutique.
   `sortie` : identifiant de l'annonce, plus il est grand plus le produit est récent
   (sert au tri « Nouveautés »).
   ========================================================= */
(function () {
  const ALI = (id) => ({ nom: "AliExpress", url: "https://fr.aliexpress.com/item/" + id + ".html" });
  // IMG(cle, 3) donne les photos 1 à 3 ; IMG(cle, [3, 1]) choisit lesquelles et dans quel ordre.
  const IMG = (key, n) => (Array.isArray(n) ? n : Array.from({ length: n }, (_, i) => i + 1)).map((i) => `assets/images/products/${key}-${i}.webp`);
  const SELECTION = "Sélection Givre"; // produits sans marque mise en avant

  const CATEGORIES = [
    { id: "maison", nom: "Maison & lumière", accroche: "Veilleuses, lampes, ambiance", image: "assets/images/categories/maison.webp" },
    { id: "tech", nom: "Tech utile", accroche: "Audio, projection, gadgets malins", image: "assets/images/categories/high-tech.webp" },
    { id: "bien-etre", nom: "Bien-être", accroche: "Massage, soin, beauté", image: "assets/images/categories/beaute.webp" },
    { id: "cuisine", nom: "Cuisine", accroche: "Café, cuisson, petits outils", image: "assets/images/categories/cuisine.webp" },
    { id: "enfants", nom: "Enfants & loisirs", accroche: "Briques, casse-têtes, créatif", image: "assets/images/categories/jouets.webp" },
    { id: "voyage", nom: "Voyage & hiver", accroche: "Chaleur, confort, organisation", image: "assets/images/categories/sport.webp" }
  ];

  const STATUTS = {
    disponible: { label: "En stock", achetable: true },
    limite: { label: "Stock limité", achetable: true },
    differe: { label: "Expédition différée", achetable: true },
    indisponible: { label: "Momentanément indisponible", achetable: false }
  };

  const P = [
    /* ---------------- MAISON & LUMIÈRE (8) ---------------- */
    {
      id: "planetarium-astronaute", nom: "Projecteur planétarium astronaute", marque: SELECTION, categorie: "maison",
      prixFournisseur: 20.79, images: IMG("planetarium-astronaute", 3), coloris: "Astronaute blanc, 12 disques d'images",
      variantes: null, statut: "disponible", stock: 18, badge: "Tendance 2026", sortie: "1005009890378414",
      pour: ["enfants", "cocooning", "lui"], selection: true, coupDeCoeur: true,
      description: "Un petit astronaute qui projette galaxies, nébuleuses et ciels étoilés au plafond. Les 12 disques changent complètement l'ambiance de la chambre : idéal pour endormir les enfants, ou pour transformer un salon en planétarium le soir de Noël.",
      caracteristiques: ["12 disques d'images interchangeables", "Tête orientable pour viser le plafond ou les murs", "Minuterie d'arrêt automatique", "Alimentation USB, câble fourni"],
      source: ALI("1005009890378414")
    },
    {
      id: "lampe-lune-3d", nom: "Lampe lune imprimée en 3D", marque: SELECTION, categorie: "maison",
      prixFournisseur: 12.59, images: IMG("lampe-lune-3d", 3), coloris: "Lune 12 cm, socle bois",
      variantes: null, statut: "disponible", stock: 24, badge: "Idée cadeau", sortie: "1005007009621997",
      pour: ["elle", "cocooning", "petits"], selection: true,
      description: "Une réplique de la lune imprimée en 3D, avec ses cratères en relief, qui s'allume d'une lumière chaude ou froide. Posée sur son petit socle en bois, elle fait une veilleuse poétique sur une table de nuit et un cadeau qui plaît à tous les âges.",
      caracteristiques: ["Relief lunaire imprimé en 3D", "Lumière blanche chaude ou froide", "Batterie rechargeable par USB", "Interrupteur tactile", "Socle en bois fourni"],
      source: ALI("1005007009621997")
    },
    {
      id: "diffuseur-flamme", nom: "Diffuseur d'huiles essentielles effet flamme", marque: SELECTION, categorie: "maison",
      prixFournisseur: 11.99, images: IMG("diffuseur-flamme", 3), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 20, badge: null, sortie: "1005010141285403",
      pour: ["elle", "cocooning"], selection: false,
      description: "La brume parfumée s'éclaire de l'intérieur et imite une flamme qui danse, sans feu ni chaleur. On ajoute quelques gouttes d'huile essentielle pour parfumer la pièce et humidifier l'air sec de l'hiver : l'ambiance d'une cheminée, sans la cheminée.",
      caracteristiques: ["Effet flamme lumineux", "Fonctionne aussi comme humidificateur", "Arrêt automatique quand le réservoir est vide", "Silencieux, adapté à une chambre", "Alimentation USB"],
      source: ALI("1005010141285403")
    },
    {
      id: "lampe-coucher-soleil", nom: "Lampe coucher de soleil connectée", marque: SELECTION, categorie: "maison",
      prixFournisseur: 12.19, images: IMG("lampe-coucher-soleil", 3), coloris: "Noir, lumière multicolore",
      variantes: null, statut: "disponible", stock: 16, badge: null, sortie: "1005006199460208",
      pour: ["elle", "tech", "cocooning"], selection: false,
      description: "Une lampe qui projette un halo de coucher de soleil sur le mur, à régler depuis son téléphone. Choisissez la couleur, l'intensité ou un mode qui suit la musique : parfaite pour les photos, les soirées tranquilles ou un bureau un peu trop blanc.",
      caracteristiques: ["Pilotage depuis l'application Tuya / Smart Life", "Couleurs RGB et modes dynamiques", "Tête orientable", "Alimentation USB"],
      source: ALI("1005006199460208")
    },
    {
      id: "lune-flottante", nom: "Lune flottante magnétique", marque: SELECTION, categorie: "maison",
      prixFournisseur: 66.39, images: IMG("lune-flottante", 3), coloris: "Lune 3 couleurs, socle bois",
      variantes: null, statut: "limite", stock: 6, badge: "Coup de cœur", sortie: "1005007058501045",
      pour: ["elle", "lui", "cocooning", "premium"], selection: true, coupDeCoeur: true,
      description: "Le cadeau qui fait dire « mais comment ça tient ? ». La lune lévite au-dessus de son socle en bois grâce à un champ magnétique et tourne doucement sur elle-même, éclairée de l'intérieur. Un objet de décoration spectaculaire, qu'on ne se lasse pas de regarder.",
      caracteristiques: ["Lévitation magnétique et rotation lente", "Éclairage LED en 3 couleurs", "Socle en bois", "Alimentation secteur fournie"],
      source: ALI("1005007058501045")
    },
    {
      id: "barre-ecran", nom: "Barre lumineuse d'écran 30 cm", marque: SELECTION, categorie: "maison",
      prixFournisseur: 11.59, images: IMG("barre-ecran", 3), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 30, badge: null, sortie: "1005011743097337",
      pour: ["lui", "tech", "petits"], selection: false,
      description: "Elle se clipse en haut de l'écran et éclaire le bureau sans se refléter dans la dalle. On règle l'intensité et la température de couleur pour travailler le soir sans se fatiguer les yeux. Un indispensable pour le télétravail qui libère de la place sur le bureau.",
      caracteristiques: ["Longueur 30 cm", "Gradation continue de l'intensité", "Lumière chaude à froide", "Fixation sur l'écran, sans perçage", "Alimentation USB"],
      source: ALI("1005011743097337")
    },
    {
      id: "lanterne-boule-neige", nom: "Lanterne boule à neige du Père Noël", marque: SELECTION, categorie: "maison",
      prixFournisseur: 46.79, images: IMG("lanterne-boule-neige", 3), coloris: "Père Noël, lumière chaude",
      variantes: null, statut: "limite", stock: 8, badge: "Tendance 2026", sortie: "1005013144751155",
      pour: ["enfants", "cocooning", "premium"], selection: true, coupDeCoeur: true,
      description: "Une lanterne de Noël où la neige tourbillonne autour du Père Noël, sur fond de musique et de lumière. Elle se pose sur la cheminée ou au pied du sapin et donne tout de suite l'impression d'être dans un film de Noël.",
      caracteristiques: ["Neige en mouvement continu", "Boîte à musique intégrée", "Éclairage LED", "Décoration de table ou de cheminée"],
      source: ALI("1005013144751155")
    },
    {
      id: "bougies-led", nom: "Bougies LED sans flamme avec télécommande", marque: SELECTION, categorie: "maison",
      prixFournisseur: 33.59, images: IMG("bougies-led", 3), coloris: "Lot de 12, blanc ivoire",
      variantes: null, statut: "disponible", stock: 12, badge: null, sortie: "1005006982211955",
      pour: ["elle", "cocooning"], selection: false,
      description: "La lumière vacillante d'une vraie bougie, sans flamme, sans cire qui coule et sans risque près du sapin ou des rideaux. On les allume toutes d'un coup avec la télécommande et la minuterie les éteint toute seule.",
      caracteristiques: ["Lot de 12 bougies", "Télécommande et minuterie", "Flamme LED vacillante", "Utilisables à l'intérieur comme à l'extérieur"],
      source: ALI("1005006982211955")
    },

    /* ---------------- TECH UTILE (8) ---------------- */
    {
      id: "projecteur-hy300", nom: "Vidéoprojecteur HY300 Pro", marque: "Magcubic", categorie: "tech",
      prixFournisseur: 37.98, images: IMG("projecteur-hy300", 3), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 10, badge: "Tendance 2026", sortie: "1005010130929906",
      pour: ["lui", "tech", "cocooning", "premium"], selection: true, coupDeCoeur: true,
      description: "Un mini projecteur sous Android avec ses applications, qui se connecte au Wi-Fi et diffuse films et séries directement au mur ou au plafond, sans ordinateur. Sa tête pivotante vise où l'on veut : la soirée film de Noël sous la couette est réglée.",
      caracteristiques: ["Android avec applications intégrées", "Wi-Fi 6 et Bluetooth 5.4", "Tête pivotante à 180°", "Mise au point et correction du trapèze automatiques", "Haut-parleur intégré"],
      source: ALI("1005010130929906")
    },
    {
      id: "ecouteurs-conduction", nom: "Écouteurs à conduction B22s", marque: "Sanag", categorie: "tech",
      prixFournisseur: 27.99, images: IMG("ecouteurs-conduction", 3), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 14, badge: "Idée cadeau", sortie: "1005007791350535",
      pour: ["lui", "elle", "tech"], selection: true,
      description: "Des écouteurs qui laissent les oreilles libres : le son passe par l'os de la pommette, on entend la musique et la circulation en même temps. Parfaits pour courir, faire du vélo ou travailler en restant attentif à ce qui se passe autour.",
      caracteristiques: ["Oreilles dégagées, conduction osseuse", "Jusqu'à 16 heures d'écoute", "Résistant à la transpiration (IPX5)", "Bluetooth", "Arceau souple et léger"],
      source: ALI("1005007791350535")
    },
    {
      id: "batterie-magnetique", nom: "Batterie magnétique sans fil 5000 mAh", marque: "Baseus", categorie: "tech",
      prixFournisseur: 30.39, images: IMG("batterie-magnetique", 3), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 15, badge: null, sortie: "1005008708384313",
      pour: ["lui", "elle", "tech"], selection: false,
      description: "Elle se colle magnétiquement au dos de l'iPhone et le recharge sans fil, sans câble qui traîne. Fine et légère, elle reste dans la poche pour les longues journées de marché de Noël ou de voyage.",
      caracteristiques: ["Capacité 5000 mAh", "Fixation magnétique compatible MagSafe", "Recharge sans fil 15 W", "Port USB-C pour recharger d'autres appareils"],
      source: ALI("1005008708384313")
    },
    {
      id: "imprimante-etiquettes", nom: "Imprimante d'étiquettes P15", marque: "Marklife", categorie: "tech",
      prixFournisseur: 22.39, images: IMG("imprimante-etiquettes", 3), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 20, badge: "Idée cadeau", sortie: "1005010089176367",
      pour: ["elle", "tech"], selection: true,
      description: "La petite machine qui range une maison entière : bocaux, câbles, cahiers, boîtes de rangement, tout reçoit une étiquette nette en quelques secondes depuis le téléphone. Elle imprime sans encre, sur papier thermique.",
      caracteristiques: ["Impression thermique, sans encre", "Pilotage par application Bluetooth", "Polices, icônes et QR codes", "Batterie rechargeable", "Rouleau d'étiquettes fourni"],
      source: ALI("1005010089176367")
    },
    {
      id: "traceur-localiser", nom: "Traceur compatible Apple Localiser", marque: "JSPTEC", categorie: "tech",
      prixFournisseur: 6.59, images: IMG("traceur-localiser", 3), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 40, badge: null, sortie: "1005009738123674",
      pour: ["lui", "elle", "tech", "petits"], selection: false,
      description: "Glissé dans un sac, une valise ou accroché aux clés, il apparaît dans l'application Localiser de l'iPhone. On retrouve ce qu'on a égaré, chez soi comme à l'autre bout du monde. Le petit cadeau très utile à glisser dans un bas de Noël.",
      caracteristiques: ["Compatible uniquement iPhone et iPad (application Localiser)", "Sonnerie pour le retrouver à proximité", "Pile bouton remplaçable", "Format porte-clés"],
      source: ALI("1005009738123674")
    },
    {
      id: "souris-verticale", nom: "Souris verticale ergonomique sans fil", marque: "UGREEN", categorie: "tech",
      prixFournisseur: 24.39, images: IMG("souris-verticale", [2, 3]), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 14, badge: null, sortie: "1005007145866213",
      pour: ["lui", "tech"], selection: false,
      description: "La main se pose de côté, comme pour une poignée de main, et le poignet arrête de se tordre. Pour qui passe ses journées à l'ordinateur, c'est le genre de cadeau dont on ne se passe plus au bout d'une semaine.",
      caracteristiques: ["Prise en main verticale", "Bluetooth 5.0 et récepteur 2,4 GHz", "Jusqu'à 4000 DPI", "Compatible Mac, Windows et tablettes"],
      source: ALI("1005007145866213")
    },
    {
      id: "aspirateur-bureau", nom: "Mini aspirateur de bureau rechargeable", marque: "HOMEFISH", categorie: "tech",
      prixFournisseur: 14.49, images: IMG("aspirateur-bureau", 3), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 22, badge: null, sortie: "1005010137869722",
      pour: ["tech", "petits"], selection: false,
      description: "Miettes, gommes, poussière de clavier : ce petit aspirateur nettoie le bureau ou la table en deux secondes. Sans fil et rechargeable, il reste à portée de main sans prendre de place.",
      caracteristiques: ["Format compact sans fil", "Batterie rechargeable par USB", "Idéal clavier, bureau, table", "Réservoir facile à vider"],
      source: ALI("1005010137869722")
    },
    {
      id: "mini-drone", nom: "Mini drone pliable avec caméra", marque: "HTMCK", categorie: "tech",
      prixFournisseur: 16.59, images: IMG("mini-drone", 3), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 12, badge: "Idée cadeau", sortie: "1005010706757538",
      pour: ["enfants", "lui", "tech"], selection: false,
      description: "Un petit drone pliable pour faire ses premiers vols et prendre des photos vues du ciel. Il se pilote avec sa radiocommande et l'image s'affiche sur le téléphone : un excellent cadeau de découverte pour les ados.",
      caracteristiques: ["Bras pliables, se range dans une poche", "Caméra grand angle", "Retour vidéo sur smartphone", "Maintien d'altitude pour débuter", "Vol de loisir : rester à vue et loin des personnes (règles DGAC)"],
      source: ALI("1005010706757538")
    },

    /* ---------------- BIEN-ÊTRE (6) ---------------- */
    {
      id: "masque-yeux-chauffant", nom: "Masque yeux chauffant et vibrant", marque: SELECTION, categorie: "bien-etre",
      prixFournisseur: 18.89, images: IMG("masque-yeux-chauffant", 3), coloris: "Gris",
      variantes: null, statut: "disponible", stock: 18, badge: "Coup de cœur", sortie: "1005012646454279",
      pour: ["elle", "cocooning"], selection: true, coupDeCoeur: true,
      description: "Une chaleur douce et de légères vibrations autour des yeux, pour décompresser après une journée d'écran. Dix minutes allongé avec ce masque et l'on se sent comme après un soin en institut.",
      caracteristiques: ["Chaleur douce réglable", "Massage par vibrations", "Bandeau ajustable et rembourré", "Rechargeable par USB"],
      source: ALI("1005012646454279")
    },
    {
      id: "pistolet-massage", nom: "Mini pistolet de massage", marque: SELECTION, categorie: "bien-etre",
      prixFournisseur: 17.99, images: IMG("pistolet-massage", 3), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 20, badge: null, sortie: "1005007171266187",
      pour: ["lui", "elle"], selection: false,
      description: "Le format poche du pistolet de massage des sportifs : il dénoue la nuque, les épaules et les mollets après le sport ou une journée assise. Plusieurs embouts et vitesses pour doser l'intensité.",
      caracteristiques: ["Plusieurs vitesses", "Embouts interchangeables", "Batterie rechargeable USB", "Format compact, se glisse dans un sac"],
      source: ALI("1005007171266187")
    },
    {
      id: "kit-gua-sha", nom: "Kit gua sha et rouleau de jade", marque: SELECTION, categorie: "bien-etre",
      prixFournisseur: 3.39, images: IMG("kit-gua-sha", 3), coloris: "Jade vert",
      variantes: null, statut: "disponible", stock: 35, badge: null, sortie: "1005012530410313",
      pour: ["elle", "petits"], selection: false,
      description: "Le rituel beauté venu de la médecine chinoise : on masse le visage avec la pierre fraîche pour le dégonfler et faire pénétrer les crèmes. Un joli petit cadeau pour une routine du soir plus douce.",
      caracteristiques: ["Rouleau double tête", "Pierre gua sha", "Se range au réfrigérateur pour un effet frais", "Se nettoie à l'eau"],
      source: ALI("1005012530410313")
    },
    {
      id: "miroir-led", nom: "Miroir de maquillage LED tactile", marque: SELECTION, categorie: "bien-etre",
      prixFournisseur: 15.99, images: IMG("miroir-led", 3), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 16, badge: null, sortie: "1005008406011830",
      pour: ["elle"], selection: false,
      description: "Un miroir éclairé comme dans une loge, avec trois tons de lumière pour se maquiller selon qu'on sort le jour ou le soir. L'écran tactile règle l'intensité d'un effleurement.",
      caracteristiques: ["3 couleurs de lumière", "Intensité variable, commande tactile", "Rechargeable ou sur USB", "Pied pliable"],
      source: ALI("1005008406011830")
    },
    {
      id: "coussin-trapeze", nom: "Coussin de massage des trapèzes", marque: "JAIYORL", categorie: "bien-etre",
      prixFournisseur: 58.69, images: IMG("coussin-trapeze", 3), coloris: "Gris",
      variantes: null, statut: "limite", stock: 7, badge: null, sortie: "1005007856992621",
      pour: ["lui", "elle", "cocooning", "premium"], selection: false,
      description: "Il se pose sur les épaules et masse les trapèzes en profondeur, avec une chaleur qui détend les nuques nouées. Sans fil, on l'utilise dans le canapé, au bureau ou en voiture à l'arrêt.",
      caracteristiques: ["Massage par pression des trapèzes", "Fonction chauffante", "Sans fil, batterie rechargeable", "Plusieurs niveaux d'intensité"],
      source: ALI("1005007856992621")
    },
    {
      id: "lisseur-sans-fil", nom: "Mini brosse lissante sans fil", marque: SELECTION, categorie: "bien-etre",
      prixFournisseur: 16.79, images: IMG("lisseur-sans-fil", 1), coloris: "Rose",
      variantes: null, statut: "disponible", stock: 14, badge: null, sortie: "1005010400046671",
      pour: ["elle"], selection: false,
      description: "Une brosse chauffante sans fil qui tient dans un sac à main, pour une retouche avant une soirée ou en voyage. Les picots répartissent la chaleur et lissent sans tirer sur les cheveux.",
      caracteristiques: ["Sans fil, batterie rechargeable", "Format de voyage", "Plusieurs températures", "Picots qui démêlent en lissant"],
      source: ALI("1005010400046671")
    },

    /* ---------------- CUISINE (6) ---------------- */
    {
      id: "balance-cafe", nom: "Balance à café Basic 2", marque: "TIMEMORE", categorie: "cuisine",
      prixFournisseur: 19.39, images: IMG("balance-cafe", [1, 3]), coloris: "Black Mirror",
      variantes: null, statut: "disponible", stock: 10, badge: "Idée cadeau", sortie: "1005006861735608",
      pour: ["lui", "elle"], selection: true,
      description: "La balance des amateurs de café filtre : elle pèse au dixième de gramme et chronomètre l'infusion en même temps. Avec elle, chaque V60 ou Chemex se reproduit à l'identique. Un vrai cadeau de passionné, à petit prix.",
      caracteristiques: ["Pesée et minuterie simultanées", "Précision 0,1 g", "Surface miroir noire, minimaliste", "Rechargeable par USB-C"],
      source: ALI("1005006861735608")
    },
    {
      id: "mousseur-lait", nom: "Mousseur à lait rechargeable 3 vitesses", marque: SELECTION, categorie: "cuisine",
      prixFournisseur: 5.59, images: IMG("mousseur-lait", 3), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 40, badge: null, sortie: "1005010530071556",
      pour: ["elle", "petits", "cocooning"], selection: false,
      description: "Une mousse de lait onctueuse en quelques secondes pour un cappuccino, un chocolat chaud ou un matcha latte maison. Il se recharge par USB et sert aussi à fouetter un œuf ou une petite sauce.",
      caracteristiques: ["3 vitesses", "Batterie rechargeable 300 mAh", "Fouet en inox", "Lait chaud ou froid"],
      source: ALI("1005010530071556")
    },
    {
      id: "thermometre-cuisson", nom: "Thermomètre de cuisson TP-03H", marque: "ThermoPro", categorie: "cuisine",
      prixFournisseur: 17.99, images: IMG("thermometre-cuisson", 3), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 15, badge: null, sortie: "1005006860666922",
      pour: ["lui"], selection: false,
      description: "La sonde qui évite la dinde trop cuite : on la pique au cœur de la viande et la température s'affiche en quelques secondes. Utile aussi pour le caramel, le pain ou le barbecue de l'été.",
      caracteristiques: ["Lecture instantanée", "Sonde repliable en inox", "Écran rétroéclairé", "Aimant pour le ranger sur le frigo"],
      source: ALI("1005006860666922")
    },
    {
      id: "moulin-electrique", nom: "Moulin à sel ou poivre électrique", marque: SELECTION, categorie: "cuisine",
      prixFournisseur: 13.59, images: IMG("moulin-electrique", 3), coloris: "Noir, 1 moulin",
      variantes: null, statut: "disponible", stock: 25, badge: null, sortie: "1005010487376364",
      pour: ["lui", "elle", "petits"], selection: false,
      description: "On le retourne et il moud tout seul, d'une seule main, avec une petite lumière qui éclaire l'assiette. La finesse de mouture se règle, et il se recharge comme un téléphone.",
      caracteristiques: ["Mouture automatique d'une main", "Finesse réglable", "Lumière LED", "Rechargeable"],
      source: ALI("1005010487376364")
    },
    {
      id: "blender-portable", nom: "Mini blender portable USB", marque: SELECTION, categorie: "cuisine",
      prixFournisseur: 20.99, images: IMG("blender-portable", 3), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 18, badge: null, sortie: "1005009874284192",
      pour: ["elle", "lui"], selection: false,
      description: "Un blender qui tient dans un sac de sport : on mixe un smoothie ou un shake protéiné directement dans le gobelet, et on le boit sur place. Il se recharge en USB et se rince en un instant.",
      caracteristiques: ["Mixe et se boit dans le même gobelet", "Rechargeable par USB", "Lames en inox", "Format de voyage"],
      source: ALI("1005009874284192")
    },
    {
      id: "thermos-temperature", nom: "Bouteille isotherme avec affichage de température", marque: SELECTION, categorie: "cuisine",
      prixFournisseur: 11.29, images: IMG("thermos-temperature", 1), coloris: "500 ml, noir",
      variantes: null, statut: "disponible", stock: 30, badge: null, sortie: "1005007433246294",
      pour: ["lui", "elle", "petits"], selection: false,
      description: "Le bouchon affiche la température de la boisson : on sait si le thé est encore trop chaud avant de se brûler. Double paroi en inox pour garder le chaud ou le froid pendant des heures.",
      caracteristiques: ["Contenance 500 ml", "Affichage de la température sur le bouchon", "Double paroi inox", "Chaud ou froid"],
      source: ALI("1005007433246294")
    },

    /* ---------------- ENFANTS & LOISIRS (6) ---------------- */
    {
      id: "appareil-photo-enfant", nom: "Appareil photo enfant à impression instantanée", marque: SELECTION, categorie: "enfants",
      prixFournisseur: 21.99, images: IMG("appareil-photo-enfant", 1), coloris: "Coloris selon arrivage",
      variantes: null, statut: "disponible", stock: 14, badge: "Coup de cœur", sortie: "1005008077434775",
      pour: ["enfants"], selection: true, coupDeCoeur: true,
      description: "Un vrai appareil photo pour enfant, qui imprime la photo tout de suite sur du papier thermique, sans encre. Les petits photographes adorent coller leurs tirages partout et les colorier.",
      caracteristiques: ["Impression instantanée sans encre", "Photos et vidéos", "Rechargeable", "Rouleaux de papier fournis"],
      source: ALI("1005008077434775")
    },
    {
      id: "bonsai-briques", nom: "Bonsaï cerisier en briques (462 pièces)", marque: SELECTION, categorie: "enfants",
      prixFournisseur: 11.89, images: IMG("bonsai-briques", 3), coloris: "Cerisier en fleurs",
      variantes: null, statut: "disponible", stock: 20, badge: "Tendance 2026", sortie: "1005008666317292",
      pour: ["enfants", "elle", "cocooning"], selection: true,
      description: "Un cerisier japonais à construire brique par brique, qui devient ensuite un objet de déco qui ne fane jamais. Une activité calme pour les fêtes, à faire seul ou à deux, dès 8 ans comme pour les adultes.",
      caracteristiques: ["462 pièces", "Compatible avec les grandes marques de briques", "Notice illustrée", "Dès 8 ans"],
      source: ALI("1005008666317292")
    },
    {
      id: "rose-briques", nom: "Rose éternelle en briques", marque: SELECTION, categorie: "enfants",
      prixFournisseur: 1.89, images: IMG("rose-briques", 3), coloris: "Rose rouge, à l'unité",
      variantes: null, statut: "disponible", stock: 50, badge: null, sortie: "1005006996236963",
      pour: ["elle", "enfants", "petits"], selection: false,
      description: "Une rose à assembler soi-même, qui ne fane pas. Une petite attention à glisser dans une carte ou à offrir en plusieurs exemplaires pour composer un bouquet.",
      caracteristiques: ["Vendue à l'unité : les photos montrent plusieurs roses réunies en bouquet", "Montage en 15 minutes environ", "Compatible avec les grandes marques de briques", "Dès 6 ans"],
      source: ALI("1005006996236963")
    },
    {
      id: "puzzle-voiture-bois", nom: "Maquette voiture en bois à assembler", marque: SELECTION, categorie: "enfants",
      prixFournisseur: 8.29, images: IMG("puzzle-voiture-bois", 1), coloris: "Bois naturel",
      variantes: null, statut: "disponible", stock: 22, badge: null, sortie: "1005006995419017",
      pour: ["enfants", "lui", "petits"], selection: false,
      description: "Un puzzle 3D en bois découpé au laser : on détache les pièces, on les emboîte sans colle et une jolie voiture apparaît. Une activité manuelle apaisante pour les grands enfants et les adultes.",
      caracteristiques: ["Bois découpé au laser", "Assemblage sans colle ni outil", "Notice illustrée", "Objet de décoration une fois monté"],
      source: ALI("1005006995419017")
    },
    {
      id: "cube-4x4", nom: "Cube de vitesse 4x4 magnétique Meilong", marque: "MoYu", categorie: "enfants",
      prixFournisseur: 13.29, images: IMG("cube-4x4", 3), coloris: "Sans autocollants",
      variantes: null, statut: "disponible", stock: 18, badge: null, sortie: "1005004129436456",
      pour: ["enfants", "lui"], selection: false,
      description: "Le cube de vitesse 4x4 des joueurs qui ont déjà résolu le 3x3. Ses aimants guident chaque rotation : il tourne vite, sans accrocher, et donne envie de battre son record pendant les vacances.",
      caracteristiques: ["Format 4x4", "Version magnétique", "Couleurs dans la masse, sans autocollants", "Rotation fluide et réglée en usine"],
      source: ALI("1005004129436456")
    },
    {
      id: "kit-crochet", nom: "Kit crochet capybara et tortue", marque: SELECTION, categorie: "enfants",
      prixFournisseur: 4.99, images: IMG("kit-crochet", 3), coloris: "Capybara et tortue",
      variantes: null, statut: "disponible", stock: 26, badge: null, sortie: "1005009297017991",
      pour: ["elle", "enfants", "petits", "cocooning"], selection: false,
      description: "Tout ce qu'il faut pour crocheter deux petits animaux tout doux, même sans jamais avoir tenu un crochet : laine, crochet, yeux et explications pas à pas. Une activité créative parfaite pour les soirées d'hiver.",
      caracteristiques: ["Pensé pour les débutants", "Laine, crochet et accessoires fournis", "Explications pas à pas", "Deux modèles : capybara et tortue"],
      source: ALI("1005009297017991")
    },

    /* ---------------- VOYAGE & HIVER (6) ---------------- */
    {
      id: "chauffe-mains", nom: "Chauffe-mains rechargeables (lot de 2)", marque: SELECTION, categorie: "voyage",
      prixFournisseur: 16.99, images: IMG("chauffe-mains", 3), coloris: "Lot de 2",
      variantes: null, statut: "disponible", stock: 20, badge: "Idée cadeau", sortie: "1005013410873170",
      pour: ["elle", "lui", "cocooning"], selection: true,
      description: "Deux galets chauffants qui se glissent dans les poches ou les gants pour les matins de gel. Ils chauffent en quelques secondes, se rechargent par USB et s'emboîtent l'un dans l'autre pour être rangés.",
      caracteristiques: ["Lot de 2 chauffe-mains", "Plusieurs niveaux de chaleur", "Rechargeables par USB", "Format de poche, s'adapte aux gants"],
      source: ALI("1005013410873170")
    },
    {
      id: "oreiller-voyage", nom: "Oreiller de voyage en mousse à mémoire de forme", marque: SELECTION, categorie: "voyage",
      prixFournisseur: 13.19, images: IMG("oreiller-voyage", 3), coloris: "Gris",
      variantes: null, statut: "disponible", stock: 22, badge: null, sortie: "1005006760465481",
      pour: ["lui", "elle"], selection: false,
      description: "Il soutient vraiment la tête et le menton, contrairement aux coussins gonflables, et permet enfin de dormir en train ou en avion. Sa mousse à mémoire de forme épouse la nuque.",
      caracteristiques: ["Mousse à mémoire de forme", "Maintien du menton et de la nuque", "Housse douce amovible", "Se fixe à la valise"],
      source: ALI("1005006760465481")
    },
    {
      id: "trousse-cables", nom: "Trousse de rangement pour câbles", marque: SELECTION, categorie: "voyage",
      prixFournisseur: 5.59, images: IMG("trousse-cables", 3), coloris: "Gris",
      variantes: null, statut: "disponible", stock: 30, badge: null, sortie: "1005007537125363",
      pour: ["lui", "tech", "petits"], selection: false,
      description: "Chargeurs, câbles, écouteurs et clés USB trouvent chacun leur place dans cette trousse étanche. Fini le nœud de câbles au fond du sac à chaque départ en vacances.",
      caracteristiques: ["Tissu déperlant", "Élastiques et poches de rangement", "Format compact", "Fermeture éclair"],
      source: ALI("1005007537125363")
    },
    {
      id: "adaptateur-voyage", nom: "Adaptateur de voyage universel 4 prises USB-C", marque: SELECTION, categorie: "voyage",
      prixFournisseur: 15.89, images: IMG("adaptateur-voyage", [3, 2]), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 18, badge: null, sortie: "1005007878532656",
      pour: ["lui", "elle", "tech"], selection: false,
      description: "Un seul adaptateur pour brancher ses appareils dans plus de 150 pays, avec plusieurs ports USB pour recharger téléphone, montre et écouteurs en même temps. Le compagnon de tous les voyages.",
      caracteristiques: ["Fiches Europe, Royaume-Uni, États-Unis et Australie", "Ports USB-A et USB-C", "Jusqu'à 2400 W", "Format compact"],
      source: ALI("1005007878532656")
    },
    {
      id: "porte-cartes-rfid", nom: "Porte-cartes anti-RFID en aluminium", marque: SELECTION, categorie: "voyage",
      prixFournisseur: 10.69, images: IMG("porte-cartes-rfid", 3), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 24, badge: null, sortie: "1005008419848341",
      pour: ["lui", "petits"], selection: false,
      description: "Un portefeuille fin qui fait sortir les cartes en éventail d'une simple pression. Sa coque en aluminium bloque la lecture sans contact frauduleuse. Il remplace le gros portefeuille dans la poche avant.",
      caracteristiques: ["Éjection des cartes en éventail", "Protection RFID", "Coque aluminium et cuir synthétique", "Format très fin"],
      source: ALI("1005008419848341")
    },
    {
      id: "gants-tactiles", nom: "Gants tactiles en laine", marque: SELECTION, categorie: "voyage",
      prixFournisseur: 2.79, images: IMG("gants-tactiles", 3), coloris: "Coloris selon arrivage",
      variantes: null, statut: "disponible", stock: 50, badge: null, sortie: "1005007171165319",
      pour: ["elle", "lui", "petits"], selection: false,
      description: "Des gants chauds et extensibles avec des bouts de doigts conducteurs : on répond au téléphone sans enlever ses gants. Taille unique, ils conviennent aux femmes comme aux hommes.",
      caracteristiques: ["Bouts des doigts tactiles", "Laine tricotée extensible", "Taille unique", "Mixte"],
      source: ALI("1005007171165319")
    }
  ];

  const CFG = window.GIVRE_CONFIG || {};
  const DATE = CFG.dateVerificationPrix;
  // Prix de vente = prix fournisseur × coefficient, arrondi à ,90 € au-dessus.
  const COEF = (CFG.marge && CFG.marge.coefficient) || 1.6;
  const prixVente = (f) => Math.round((Math.ceil(f * COEF) - 0.1) * 100) / 100;

  const PROMO = CFG.promo || null;
  const promoActive = !!(PROMO && PROMO.actif && PROMO.taux > 0 && Date.now() <= new Date(PROMO.fin).getTime());

  P.forEach((p, i) => {
    p.dateVerification = DATE;
    p.ordre = i; // pertinence éditoriale
    p.coupDeCoeur = !!p.coupDeCoeur;
    p.prix = prixVente(p.prixFournisseur);
    p.prixReference = null;
    if (promoActive) {
      p.prixAvantPromo = p.prix;
      p.prix = Math.round(p.prix * (1 - PROMO.taux) * 100) / 100;
      p.prixReference = p.prixAvantPromo; // le prix barré est le prix habituel de la boutique
      p.enPromo = true;
    }
  });

  window.GIVRE_DATA = { categories: CATEGORIES, statuts: STATUTS, produits: P, promo: promoActive ? PROMO : null };
})();
