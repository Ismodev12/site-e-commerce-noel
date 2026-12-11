/* =========================================================
   Maison Givre · Catalogue centralisé (194 références, dont 5 packs)
   Produits sélectionnés sur AliExpress les 7 et 9 décembre 2026, parmi les plus vendus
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
    { id: "coffrets", nom: "Coffrets & bijoux", accroche: "Coffrets, parfums, bijoux et packs", image: "assets/images/categories/coffrets.webp" },
    { id: "maison", nom: "Maison & lumière", accroche: "Veilleuses, lampes, ambiance", image: "assets/images/categories/maison.webp" },
    { id: "tech", nom: "Tech utile", accroche: "Audio, projection, gadgets malins", image: "assets/images/categories/high-tech.webp" },
    { id: "bien-etre", nom: "Bien-être", accroche: "Massage, soin, beauté", image: "assets/images/categories/beaute.webp" },
    { id: "cuisine", nom: "Cuisine", accroche: "Café, cuisson, petits outils", image: "assets/images/categories/cuisine.webp" },
    { id: "enfants", nom: "Enfants & loisirs", accroche: "Briques, casse-têtes, créatif", image: "assets/images/categories/jouets.webp" },
    { id: "voyage", nom: "Voyage & hiver", accroche: "Chaleur, confort, organisation", image: "assets/images/categories/sport.webp" },
    { id: "mode", nom: "Mode & accessoires", accroche: "Montres, sacs, petits bijoux", image: "assets/images/categories/mode.webp" },
    { id: "bureau", nom: "Bureau & papeterie", accroche: "Carnets, rangement, sous-mains", image: "assets/images/categories/livres.webp" },
    { id: "gaming", nom: "Gaming", accroche: "Manettes, claviers, consoles rétro", image: "assets/images/categories/gaming.webp" }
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
      prixFournisseur: 20.79, images: IMG("planetarium-astronaute", 2), coloris: "Astronaute blanc, 12 disques d'images",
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
      prixFournisseur: 11.99, images: IMG("diffuseur-flamme", 2), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 20, badge: null, sortie: "1005010141285403",
      pour: ["elle", "cocooning"], selection: false,
      description: "La brume parfumée s'éclaire de l'intérieur et imite une flamme qui danse, sans feu ni chaleur. On ajoute quelques gouttes d'huile essentielle pour parfumer la pièce et humidifier l'air sec de l'hiver : l'ambiance d'une cheminée, sans la cheminée.",
      caracteristiques: ["Effet flamme lumineux", "Fonctionne aussi comme humidificateur", "Arrêt automatique quand le réservoir est vide", "Silencieux, adapté à une chambre", "Alimentation USB"],
      source: ALI("1005010141285403")
    },
    {
      id: "lampe-coucher-soleil", nom: "Lampe coucher de soleil connectée", marque: SELECTION, categorie: "maison",
      prixFournisseur: 12.19, images: IMG("lampe-coucher-soleil", 1), coloris: "Noir, lumière multicolore",
      variantes: null, statut: "disponible", stock: 16, badge: null, sortie: "1005006199460208",
      pour: ["elle", "tech", "cocooning"], selection: false,
      description: "Une lampe qui projette un halo de coucher de soleil sur le mur, à régler depuis son téléphone. Choisissez la couleur, l'intensité ou un mode qui suit la musique : parfaite pour les photos, les soirées tranquilles ou un bureau un peu trop blanc.",
      caracteristiques: ["Pilotage depuis l'application Tuya / Smart Life", "Couleurs RGB et modes dynamiques", "Tête orientable", "Alimentation USB"],
      source: ALI("1005006199460208")
    },
    {
      id: "lune-flottante", nom: "Lune flottante magnétique", marque: SELECTION, categorie: "maison",
      prixFournisseur: 66.39, images: IMG("lune-flottante", 2), coloris: "Lune 3 couleurs, socle bois",
      variantes: null, statut: "limite", stock: 6, badge: "Coup de cœur", sortie: "1005007058501045",
      pour: ["elle", "lui", "cocooning", "premium"], selection: true, coupDeCoeur: true,
      description: "Le cadeau qui fait dire « mais comment ça tient ? ». La lune lévite au-dessus de son socle en bois grâce à un champ magnétique et tourne doucement sur elle-même, éclairée de l'intérieur. Un objet de décoration spectaculaire, qu'on ne se lasse pas de regarder.",
      caracteristiques: ["Lévitation magnétique et rotation lente", "Éclairage LED en 3 couleurs", "Socle en bois", "Alimentation secteur fournie"],
      source: ALI("1005007058501045")
    },
    {
      id: "barre-ecran", nom: "Barre lumineuse d'écran 30 cm", marque: SELECTION, categorie: "maison",
      prixFournisseur: 11.59, images: IMG("barre-ecran", 2), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 30, badge: null, sortie: "1005011743097337",
      pour: ["lui", "tech", "petits"], selection: false,
      description: "Elle se clipse en haut de l'écran et éclaire le bureau sans se refléter dans la dalle. On règle l'intensité et la température de couleur pour travailler le soir sans se fatiguer les yeux. Un indispensable pour le télétravail qui libère de la place sur le bureau.",
      caracteristiques: ["Longueur 30 cm", "Gradation continue de l'intensité", "Lumière chaude à froide", "Fixation sur l'écran, sans perçage", "Alimentation USB"],
      source: ALI("1005011743097337")
    },
    {
      id: "lanterne-boule-neige", nom: "Lanterne boule à neige du Père Noël", marque: SELECTION, categorie: "maison",
      prixFournisseur: 46.79, images: IMG("lanterne-boule-neige", 2), coloris: "Père Noël, lumière chaude",
      variantes: null, statut: "limite", stock: 8, badge: "Tendance 2026", sortie: "1005013144751155",
      pour: ["enfants", "cocooning", "premium"], selection: true, coupDeCoeur: true,
      description: "Une lanterne de Noël où la neige tourbillonne autour du Père Noël, sur fond de musique et de lumière. Elle se pose sur la cheminée ou au pied du sapin et donne tout de suite l'impression d'être dans un film de Noël.",
      caracteristiques: ["Neige en mouvement continu", "Boîte à musique intégrée", "Éclairage LED", "Décoration de table ou de cheminée"],
      source: ALI("1005013144751155")
    },
    {
      id: "bougies-led", nom: "Bougies LED sans flamme avec télécommande", marque: SELECTION, categorie: "maison",
      prixFournisseur: 33.59, images: IMG("bougies-led", 2), coloris: "Lot de 12, blanc ivoire",
      variantes: null, statut: "disponible", stock: 12, badge: null, sortie: "1005006982211955",
      pour: ["elle", "cocooning"], selection: false,
      description: "La lumière vacillante d'une vraie bougie, sans flamme, sans cire qui coule et sans risque près du sapin ou des rideaux. On les allume toutes d'un coup avec la télécommande et la minuterie les éteint toute seule.",
      caracteristiques: ["Lot de 12 bougies", "Télécommande et minuterie", "Flamme LED vacillante", "Utilisables à l'intérieur comme à l'extérieur"],
      source: ALI("1005006982211955")
    },

    /* ---------------- TECH UTILE (8) ---------------- */
    {
      id: "projecteur-hy300", nom: "Vidéoprojecteur HY300 Pro", marque: "Magcubic", categorie: "tech",
      prixFournisseur: 37.98, images: IMG("projecteur-hy300", 1), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 10, badge: "Tendance 2026", sortie: "1005010130929906",
      pour: ["lui", "tech", "cocooning", "premium"], selection: true, coupDeCoeur: true,
      description: "Un mini projecteur sous Android avec ses applications, qui se connecte au Wi-Fi et diffuse films et séries directement au mur ou au plafond, sans ordinateur. Sa tête pivotante vise où l'on veut : la soirée film de Noël sous la couette est réglée.",
      caracteristiques: ["Android avec applications intégrées", "Wi-Fi 6 et Bluetooth 5.4", "Tête pivotante à 180°", "Mise au point et correction du trapèze automatiques", "Haut-parleur intégré"],
      source: ALI("1005010130929906")
    },
    {
      id: "ecouteurs-conduction", nom: "Écouteurs à conduction B22s", marque: "Sanag", categorie: "tech",
      prixFournisseur: 27.99, images: IMG("ecouteurs-conduction", 1), coloris: "Noir",
      variantes: null, statut: "disponible", stock: 14, badge: "Idée cadeau", sortie: "1005007791350535",
      pour: ["lui", "elle", "tech"], selection: true,
      description: "Des écouteurs qui laissent les oreilles libres : le son passe par l'os de la pommette, on entend la musique et la circulation en même temps. Parfaits pour courir, faire du vélo ou travailler en restant attentif à ce qui se passe autour.",
      caracteristiques: ["Oreilles dégagées, conduction osseuse", "Jusqu'à 16 heures d'écoute", "Résistant à la transpiration (IPX5)", "Bluetooth", "Arceau souple et léger"],
      source: ALI("1005007791350535")
    },
    {
      id: "batterie-magnetique", nom: "Batterie magnétique sans fil 5000 mAh", marque: "Baseus", categorie: "tech",
      prixFournisseur: 30.39, images: IMG("batterie-magnetique", 2), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 15, badge: null, sortie: "1005008708384313",
      pour: ["lui", "elle", "tech"], selection: false,
      description: "Elle se colle magnétiquement au dos de l'iPhone et le recharge sans fil, sans câble qui traîne. Fine et légère, elle reste dans la poche pour les longues journées de marché de Noël ou de voyage.",
      caracteristiques: ["Capacité 5000 mAh", "Fixation magnétique compatible MagSafe", "Recharge sans fil 15 W", "Port USB-C pour recharger d'autres appareils"],
      source: ALI("1005008708384313")
    },
    {
      id: "imprimante-etiquettes", nom: "Imprimante d'étiquettes P15", marque: "Marklife", categorie: "tech",
      prixFournisseur: 22.39, images: IMG("imprimante-etiquettes", 1), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 20, badge: "Idée cadeau", sortie: "1005010089176367",
      pour: ["elle", "tech"], selection: true,
      description: "La petite machine qui range une maison entière : bocaux, câbles, cahiers, boîtes de rangement, tout reçoit une étiquette nette en quelques secondes depuis le téléphone. Elle imprime sans encre, sur papier thermique.",
      caracteristiques: ["Impression thermique, sans encre", "Pilotage par application Bluetooth", "Polices, icônes et QR codes", "Batterie rechargeable", "Rouleau d'étiquettes fourni"],
      source: ALI("1005010089176367")
    },
    {
      id: "traceur-localiser", nom: "Traceur compatible Apple Localiser", marque: "JSPTEC", categorie: "tech",
      prixFournisseur: 6.59, images: IMG("traceur-localiser", 2), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 40, badge: null, sortie: "1005009738123674",
      pour: ["lui", "elle", "tech", "petits"], selection: false,
      description: "Glissé dans un sac, une valise ou accroché aux clés, il apparaît dans l'application Localiser de l'iPhone. On retrouve ce qu'on a égaré, chez soi comme à l'autre bout du monde. Le petit cadeau très utile à glisser dans un bas de Noël.",
      caracteristiques: ["Compatible uniquement iPhone et iPad (application Localiser)", "Sonnerie pour le retrouver à proximité", "Pile bouton remplaçable", "Format porte-clés"],
      source: ALI("1005009738123674")
    },
    {
      id: "souris-verticale", nom: "Souris verticale ergonomique sans fil", marque: "UGREEN", categorie: "tech",
      prixFournisseur: 24.39, images: IMG("souris-verticale", 2), coloris: "Noir",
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
      prixFournisseur: 17.99, images: IMG("pistolet-massage", 2), coloris: "Noir",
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
      prixFournisseur: 15.99, images: IMG("miroir-led", 2), coloris: "Blanc",
      variantes: null, statut: "disponible", stock: 16, badge: null, sortie: "1005008406011830",
      pour: ["elle"], selection: false,
      description: "Un miroir éclairé comme dans une loge, avec trois tons de lumière pour se maquiller selon qu'on sort le jour ou le soir. L'écran tactile règle l'intensité d'un effleurement.",
      caracteristiques: ["3 couleurs de lumière", "Intensité variable, commande tactile", "Rechargeable ou sur USB", "Pied pliable"],
      source: ALI("1005008406011830")
    },
    {
      id: "coussin-trapeze", nom: "Coussin de massage des trapèzes", marque: "JAIYORL", categorie: "bien-etre",
      prixFournisseur: 58.69, images: IMG("coussin-trapeze", 2), coloris: "Gris",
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
      prixFournisseur: 19.39, images: IMG("balance-cafe", 2), coloris: "Black Mirror",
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
      prixFournisseur: 20.99, images: IMG("blender-portable", 2), coloris: "Blanc",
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
      prixFournisseur: 11.89, images: IMG("bonsai-briques", 2), coloris: "Cerisier en fleurs",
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
      prixFournisseur: 13.29, images: IMG("cube-4x4", 1), coloris: "Sans autocollants",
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
      prixFournisseur: 16.99, images: IMG("chauffe-mains", 2), coloris: "Lot de 2",
      variantes: null, statut: "disponible", stock: 20, badge: "Idée cadeau", sortie: "1005013410873170",
      pour: ["elle", "lui", "cocooning"], selection: true,
      description: "Deux galets chauffants qui se glissent dans les poches ou les gants pour les matins de gel. Ils chauffent en quelques secondes, se rechargent par USB et s'emboîtent l'un dans l'autre pour être rangés.",
      caracteristiques: ["Lot de 2 chauffe-mains", "Plusieurs niveaux de chaleur", "Rechargeables par USB", "Format de poche, s'adapte aux gants"],
      source: ALI("1005013410873170")
    },
    {
      id: "oreiller-voyage", nom: "Oreiller de voyage en mousse à mémoire de forme", marque: SELECTION, categorie: "voyage",
      prixFournisseur: 13.19, images: IMG("oreiller-voyage", 2), coloris: "Gris",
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
      prixFournisseur: 15.89, images: IMG("adaptateur-voyage", 1), coloris: "Blanc",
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
      prixFournisseur: 2.79, images: IMG("gants-tactiles", 2), coloris: "Coloris selon arrivage",
      variantes: null, statut: "disponible", stock: 50, badge: null, sortie: "1005007171165319",
      pour: ["elle", "lui", "petits"], selection: false,
      description: "Des gants chauds et extensibles avec des bouts de doigts conducteurs : on répond au téléphone sans enlever ses gants. Taille unique, ils conviennent aux femmes comme aux hommes.",
      caracteristiques: ["Bouts des doigts tactiles", "Laine tricotée extensible", "Taille unique", "Mixte"],
      source: ALI("1005007171165319")
    }
  ];


  /* =========================================================
     Nouveautés du 9 décembre 2026 : 120 références AliExpress de plus.
     A(id, clé, nom, marque, catégorie, prix fournisseur, pour, description, caractéristiques, options)
     Le nombre de photos de chaque produit est dans PHOTOS (fin du fichier).
     ========================================================= */
  const A = (id, cle, nom, marque, categorie, prixFournisseur, pour, description, caracteristiques, plus) =>
    Object.assign({
      id: cle, nom, marque, categorie, prixFournisseur, images: null, coloris: null, variantes: null,
      statut: "disponible", stock: 8 + (Number(id.slice(-2)) % 30), badge: null, sortie: id, pour,
      selection: false, description, caracteristiques, source: ALI(id)
    }, plus || {});
  const S = SELECTION;

  P.push(
    /* ---------- Maison & lumière ---------- */
    A("1005008070786721", "veilleuse-tactile", "Veilleuse tactile 13 couleurs", S, "maison", 9.10, ["enfants", "cocooning", "petits"],
      "Une petite lampe qui change de couleur d'un effleurement ou depuis sa télécommande. Elle rassure les enfants la nuit et donne une lumière douce pour lire sans réveiller toute la maison.",
      ["13 couleurs au choix", "Commande tactile et télécommande", "Rechargeable par USB", "Intensité réglable"]),
    A("1005008323008233", "boule-galaxie", "Boule de cristal système solaire", S, "maison", 6.69, ["enfants", "cocooning", "petits"],
      "Les planètes semblent flotter à l'intérieur de cette boule de verre gravée au laser, éclairée par son socle. Un petit objet fascinant à poser sur un bureau ou une étagère.",
      ["Gravure 3D intérieure", "Socle lumineux", "Alimentation USB", "Objet de décoration ou veilleuse"]),
    A("1005006168269235", "rideau-lumineux", "Rideau lumineux LED avec télécommande", S, "maison", 4.69, ["elle", "cocooning", "petits"],
      "Des cascades de petites lumières à accrocher derrière un rideau, au-dessus d'un lit ou sur une fenêtre. Huit modes, de la lumière fixe au scintillement, pour une ambiance de fête tout l'hiver.",
      ["8 modes d'éclairage", "Télécommande", "Alimentation USB", "Crochets de fixation fournis"]),
    A("1005012848404814", "rideau-connecte", "Rideau lumineux connecté à motifs", S, "maison", 32.19, ["tech", "cocooning"],
      "Un rideau de LED pilotable depuis le téléphone, qui affiche des couleurs, des animations et même des motifs que l'on dessine soi-même. De quoi transformer une fenêtre en décor de Noël animé.",
      ["Pilotage par application", "Couleurs RGB et animations", "Motifs personnalisables", "Intensité réglable"]),
    A("1005009788206926", "projecteur-aurore", "Projecteur aurore boréale et vagues", S, "maison", 11.78, ["enfants", "cocooning"],
      "Il projette au plafond des ondulations d'eau et des voiles de lumière qui bougent lentement, comme une aurore boréale. Idéal pour s'endormir ou pour une ambiance apaisante dans le salon.",
      ["16 couleurs", "Effet vagues et aurore en mouvement", "Télécommande et minuterie", "Alimentation USB"]),
    A("1005007527811142", "mini-humidificateur", "Mini humidificateur USB 180 ml", S, "maison", 3.89, ["elle", "petits"],
      "Un humidificateur de poche qui rend l'air moins sec au bureau ou dans la chambre quand le chauffage tourne. Quelques gouttes d'huile essentielle et il devient aussi diffuseur.",
      ["Réservoir 180 ml", "Brume fine et silencieuse", "Alimentation USB", "Veilleuse intégrée"]),
    A("1005005389929179", "reveil-bois", "Réveil numérique effet bois", S, "maison", 11.79, ["lui", "elle", "petits"],
      "Éteint, on dirait un simple bloc de bois. Il s'allume au son ou au toucher et affiche l'heure, la date et la température. Un réveil sobre qui s'accorde à toutes les tables de nuit.",
      ["Heure, date et température", "Allumage au son ou au toucher", "Luminosité réglable", "USB ou piles"]),
    A("1005006967276858", "horloge-lumineuse", "Horloge murale lumineuse en bois", S, "maison", 13.39, ["cocooning"],
      "Une horloge murale silencieuse dont les chiffres s'éclairent doucement dans le noir. Le bois clair et le mécanisme sans tic-tac en font une bonne pièce pour une chambre.",
      ["Diamètre 30 cm environ", "Mouvement silencieux", "Éclairage dans l'obscurité", "Cadre effet bois"]),
    A("1005009582241853", "reveil-chargeur", "Réveil en bois avec chargeur sans fil", S, "maison", 20.59, ["lui", "elle", "tech"],
      "Le téléphone se pose dessus pour la nuit et se recharge sans câble, pendant que l'horloge affiche l'heure, la date et la température. Un objet de chevet deux en un.",
      ["Recharge sans fil Qi", "Heure, date et température", "Plusieurs alarmes", "Finition effet bois"]),
    A("1005006652106186", "prise-connectee", "Prise connectée avec mesure de consommation", S, "maison", 12.99, ["tech", "lui"],
      "On allume la lampe ou la cafetière depuis son téléphone, on programme des horaires et on voit combien consomme chaque appareil. Le premier pas idéal vers une maison connectée.",
      ["Prise européenne", "Application Tuya / Smart Life", "Compatible Alexa et Google Home", "Suivi de la consommation"]),
    A("1005005174831591", "ruban-led", "Ruban LED Bluetooth pour télé", S, "maison", 4.39, ["tech", "petits"],
      "Il se colle au dos de la télévision ou d'un meuble et diffuse une lumière colorée qui suit la musique. Une ambiance de salle de cinéma pour quelques euros.",
      ["Alimentation USB", "Pilotage Bluetooth par application", "Mode musique", "Adhésif au dos"]),
    A("1005010089018272", "guirlande-noel", "Guirlande lumineuse LED étanche", S, "maison", 14.99, ["cocooning"],
      "Une guirlande pour le sapin, la fenêtre ou le balcon, en blanc chaud ou en couleurs. Elle résiste à la pluie et se branche sur une prise.",
      ["Blanc chaud ou multicolore", "Utilisable à l'extérieur", "Plusieurs modes d'éclairage", "Câble transparent discret"]),

    /* ---------- Tech utile ---------- */
    A("1005006860919298", "station-charge-3en1", "Station de charge magnétique 3 en 1", S, "tech", 21.17, ["lui", "elle", "tech"],
      "Un seul support pour recharger l'iPhone, l'Apple Watch et les AirPods ensemble. Le téléphone s'aimante en place et le bureau ou la table de nuit retrouve un peu d'ordre.",
      ["iPhone, Apple Watch et écouteurs", "Fixation magnétique", "Recharge sans fil", "Câble fourni"]),
    A("1005010675877430", "station-pliable", "Station de charge pliable 3 en 1", S, "tech", 14.71, ["tech", "lui"],
      "La même idée en version de voyage : elle se replie comme un petit boîtier et recharge téléphone, montre et écouteurs à l'hôtel comme à la maison.",
      ["Se plie pour le voyage", "Téléphone, montre et écouteurs", "Recharge sans fil", "Format compact"]),
    A("1005012301602609", "enceinte-x8", "Enceinte Bluetooth X8 Pro 40 W", "Ortizan", "tech", 35.79, ["lui", "tech"],
      "Une enceinte portable qui sonne fort, avec des basses généreuses, et qui supporte les éclaboussures. Elle anime les soirées, les pique-niques et les douches chantées.",
      ["Puissance 40 W", "Basses renforcées", "Étanche", "Bluetooth"]),
    A("1005007038567261", "enceinte-zealot", "Enceinte Bluetooth S32 Pro", "ZEALOT", "tech", 28.19, ["lui", "tech"],
      "Une enceinte d'extérieur robuste, avec éclairage LED et une grosse autonomie, qui se transporte partout grâce à sa poignée.",
      ["Basses puissantes", "Éclairage LED", "Bluetooth", "Batterie longue durée"]),
    A("1005012013994669", "mini-enceinte-sommeil", "Mini enceinte ultra-fine pour dormir", S, "tech", 4.89, ["cocooning", "petits"],
      "Une enceinte plate qui se glisse sous l'oreiller pour écouter un podcast ou du bruit blanc sans déranger la personne d'à côté.",
      ["Format ultra-fin", "Bluetooth 5.4", "Bruit blanc intégré", "Rechargeable"]),
    A("1005007038070319", "montre-btalk3", "Montre connectée Btalk 3 Pro", "Zeblaze", "tech", 45.99, ["lui", "elle", "tech", "premium"],
      "Un grand écran AMOLED très lisible, les appels passés depuis le poignet et le suivi de la santé au quotidien : tout ce qu'on attend d'une montre connectée, sans le prix des grandes marques.",
      ["Écran AMOLED 1,43 pouce", "Appels Bluetooth", "Suivi cardiaque, sommeil et activité", "Compatible iPhone et Android"]),
    A("1005010355508936", "montre-realme5", "Montre connectée Watch 5 avec GPS", "realme", "tech", 36.65, ["lui", "tech"],
      "Une montre avec GPS intégré et boussole, pour courir ou randonner sans emporter son téléphone. Son écran AMOLED reste lisible même en plein soleil.",
      ["GPS indépendant", "Boussole", "Écran AMOLED", "Nombreux modes sportifs"]),
    A("1005006593951067", "montre-p91", "Montre connectée P91 grand écran", "COLMI", "tech", 21.41, ["lui", "elle", "tech"],
      "Un premier prix très complet : grand écran de 1,9 pouce, appels depuis le poignet, plus de cent modes sportifs et suivi de la santé jour et nuit.",
      ["Écran 1,9 pouce", "Appels vocaux", "Plus de 100 modes sportifs", "Suivi santé 24 h sur 24"]),
    A("1005006677981770", "ecouteurs-xt80", "Écouteurs sport sans fil XT80", "Lenovo", "tech", 14.79, ["lui", "tech"],
      "Des écouteurs à crochet qui ne tombent pas pendant la course, avec un boîtier qui affiche la batterie restante.",
      ["Crochets d'oreille stables", "Boîtier avec affichage LED", "Bluetooth 5.3", "Micro pour les appels"]),
    A("1005007038638226", "ecouteurs-lp40", "Écouteurs sans fil LP40 Pro", "Lenovo", "tech", 13.37, ["elle", "tech", "petits"],
      "Des écouteurs légers et discrets, avec commandes tactiles, pour la musique et les appels au quotidien.",
      ["Bluetooth 5.4", "Commandes tactiles", "Boîtier de recharge", "Légers"]),
    A("1005012640145586", "hub-usbc", "Hub USB-C 8 en 1 avec HDMI 4K", S, "tech", 6.89, ["tech", "lui", "petits"],
      "Il ajoute à un ordinateur portable les prises qui lui manquent : écran HDMI, ports USB, lecteur de cartes et réseau.",
      ["Sortie HDMI 4K", "Ports USB", "Lecteur de cartes SD et microSD", "Prise réseau RJ45"]),
    A("1005013266020643", "perche-selfie", "Perche à selfie trépied 1,7 m", S, "tech", 12.39, ["tech", "elle"],
      "Elle se déplie en perche ou en trépied et se déclenche avec sa télécommande Bluetooth. Parfaite pour la photo de famille où personne ne manque.",
      ["Longueur jusqu'à 1,7 m", "Trépied intégré", "Télécommande Bluetooth", "Rotation à 360°"]),
    A("1005006902313811", "trepied-lumiere", "Trépied téléphone avec lumière", S, "tech", 5.39, ["tech", "petits"],
      "Un petit trépied avec éclairage d'appoint et télécommande, pour les appels vidéo, les vidéos de cuisine ou les selfies de groupe.",
      ["Lumière d'appoint", "Télécommande Bluetooth", "Extensible", "Compatible tous téléphones"]),
    A("1005010109533921", "webcam-emeet", "Webcam 4K à mise au point automatique", "EMEET", "tech", 26.79, ["tech", "lui"],
      "Une webcam nette qui fait enfin oublier la caméra floue de l'ordinateur portable, avec deux micros pour une voix claire en visio.",
      ["Jusqu'à la 4K", "Mise au point automatique", "Double micro", "Branchement USB"]),
    A("1005008350442044", "camera-motorisee", "Caméra Wi-Fi motorisée zoom 4x", S, "tech", 16.99, ["tech"],
      "Elle tourne sur elle-même, suit les mouvements et permet de parler à la maison depuis le téléphone. Pratique pour surveiller un animal ou un logement pendant les vacances.",
      ["Rotation motorisée", "Zoom 4x et suivi de mouvement", "Audio dans les deux sens", "Application mobile"]),
    A("1005007476666646", "camera-animaux", "Caméra pour animaux 2K", "Boykeep", "tech", 13.19, ["tech"],
      "Une caméra d'intérieur pour voir et entendre son chien ou son chat depuis le travail, avec image 2K et vision de nuit.",
      ["Image 2K", "Wi-Fi 2,4 et 5 GHz", "Vision nocturne", "Application mobile"]),
    A("1005006966487182", "casque-hd200", "Casque Bluetooth pliable HD200", "Lenovo", "tech", 22.46, ["lui", "elle", "tech"],
      "Un casque confortable qui se replie dans un sac, pour la musique, les cours en ligne ou le télétravail.",
      ["Bluetooth", "Pliable", "Coussinets confortables", "Micro intégré"]),

    /* ---------- Bien-être ---------- */
    A("1005011717861400", "masseur-cou-pulse", "Masseur de cou sans fil", S, "bien-etre", 10.99, ["elle", "lui", "petits"],
      "Il se pose autour du cou comme un collier et détend la nuque par de petites impulsions et une chaleur douce, après une journée d'écran.",
      ["Sans fil, rechargeable", "Chaleur douce", "Plusieurs modes et intensités", "Léger"]),
    A("1005007355072937", "masseur-cou-f2", "Masseur de cou chauffant F2", S, "bien-etre", 11.19, ["elle", "lui"],
      "Un masseur de nuque portable à vibrations et chaleur, discret sous une écharpe. Dix minutes suffisent à dénouer les épaules.",
      ["Vibrations et chaleur", "Rechargeable", "Portable", "Plusieurs niveaux"]),
    A("1005007344904537", "coussin-massage-cou", "Coussin de massage chauffant", S, "bien-etre", 34.79, ["cocooning", "lui", "elle"],
      "Un coussin à glisser derrière la nuque ou le dos, dans le canapé ou au bureau. Ses têtes rotatives chauffent et massent en profondeur.",
      ["Têtes de massage rotatives", "Fonction chaleur", "Nuque, dos, jambes", "Adaptateur voiture selon modèle"]),
    A("1005006112771870", "brosse-visage-5en1", "Brosse nettoyante visage 5 en 1", S, "bien-etre", 5.79, ["elle", "petits"],
      "Cinq têtes interchangeables pour nettoyer, exfolier et masser le visage. Elle rend le démaquillage du soir plus efficace et plus agréable.",
      ["5 têtes interchangeables", "Étanche", "Plusieurs vitesses", "Usage quotidien"]),
    A("1005007336014767", "brosse-visage-silicone", "Brosse visage en silicone", S, "bien-etre", 3.09, ["elle", "lui", "petits"],
      "Une petite brosse souple en silicone, hygiénique, qui nettoie la peau en douceur avec le gel habituel.",
      ["Silicone souple", "Hygiénique et facile à rincer", "Pour tous types de peau", "Format compact"]),
    A("1005011867452922", "masseur-pieds-ems", "Tapis de massage EMS pour les pieds", S, "bien-etre", 17.49, ["elle", "lui", "cocooning"],
      "On pose les pieds dessus et de légères impulsions électriques stimulent la circulation : idéal après une journée debout.",
      ["Stimulation EMS", "Télécommande", "Rechargeable", "Plusieurs modes"]),
    A("1005010155191971", "rouleau-pieds", "Rouleau et balle de massage", S, "bien-etre", 3.99, ["lui", "elle", "petits"],
      "Les accessoires des kinés pour masser la voûte plantaire et dénouer les muscles après le sport. Simples et redoutablement efficaces.",
      ["Rouleau pour la voûte plantaire", "Balle de massage", "Format de poche", "Sans pile"]),
    A("1005010653137995", "masseur-cuir-chevelu", "Masseur de cuir chevelu électrique", S, "bien-etre", 12.69, ["elle", "cocooning"],
      "Des picots souples qui tournent sur la tête et procurent une détente immédiate. On l'utilise aussi sous la douche, avec le shampoing.",
      ["Vitesse réglable", "Étanche", "Rechargeable", "Picots souples"]),
    A("1005007856918989", "peigne-lumiere-rouge", "Peigne de massage à lumière rouge", S, "bien-etre", 23.79, ["elle"],
      "Un peigne qui masse le cuir chevelu par vibrations et l'éclaire de lumière rouge, pour un rituel capillaire relaxant.",
      ["Lumière rouge 630 nm", "3 modes de vibration", "Rechargeable", "Applicateur pour sérum"]),
    A("1005007659866799", "brosse-soufflante", "Brosse soufflante 5 en 1", S, "bien-etre", 44.99, ["elle", "premium"],
      "Sèche-cheveux, brosse lissante, boucleurs : cinq embouts pour sécher et coiffer en une seule étape, avec un souffle ionique qui limite les frisottis.",
      ["5 embouts interchangeables", "Technologie ionique", "Plusieurs températures", "Séchage rapide"]),
    A("1005009960036688", "lampe-ongles", "Lampe à ongles sans fil", S, "bien-etre", 23.27, ["elle"],
      "Une lampe UV et LED rechargeable qui sèche le vernis semi-permanent en quelques secondes. Le capteur la déclenche dès qu'on glisse la main.",
      ["Sans fil, rechargeable", "Capteur automatique", "UV et LED", "Format compact"]),
    A("1005006904727168", "brosse-dents-fw507", "Brosse à dents sonique FW-507", "Fairywill", "bien-etre", 14.39, ["lui", "elle"],
      "Une brosse à dents sonique qui tient des semaines sur une charge USB, avec plusieurs modes et une minuterie qui guide le brossage.",
      ["Technologie sonique", "Plusieurs modes", "Minuterie intégrée", "Recharge USB"]),
    A("1005007129054989", "brosse-dents-seago", "Brosse à dents électrique longue autonomie", "Seago", "bien-etre", 28.07, ["lui", "elle"],
      "Une brosse à dents sonique très endurante, rechargeable en USB, avec un étui de voyage pour l'emporter partout.",
      ["Grande autonomie", "Recharge USB", "Plusieurs modes", "Têtes de rechange"]),
    A("1005005768593026", "tapis-acupression", "Tapis et coussin d'acupression", S, "bien-etre", 24.39, ["elle", "lui", "cocooning"],
      "On s'allonge dessus quelques minutes : les milliers de petits picots stimulent le dos et procurent une sensation de chaleur et de détente.",
      ["Tapis et coussin", "Milliers de picots", "Housse en tissu", "Sac de rangement"]),
    A("1005009806686758", "coussin-chauffant", "Coussin chauffant électrique 30 x 60 cm", S, "bien-etre", 17.99, ["cocooning", "elle"],
      "Une bouillotte électrique qui reste chaude aussi longtemps qu'on veut, pour le dos, le ventre ou les pieds pendant les soirées d'hiver.",
      ["30 x 60 cm", "Plusieurs niveaux de chaleur", "Arrêt automatique", "Housse douce"]),
    A("1005009675596459", "vapeur-visage", "Vaporisateur facial nano-ions", S, "bien-etre", 6.84, ["elle", "petits"],
      "Une fine brume tiède qui ouvre les pores avant un masque et hydrate la peau. Un petit soin d'institut à la maison.",
      ["Brume nano-ions", "Usage avant masque ou soin", "Réservoir d'eau", "Format compact"]),

    /* ---------- Cuisine ---------- */
    A("1005010044071066", "balance-cuisine", "Balance de cuisine en inox", S, "cuisine", 11.59, ["elle", "petits"],
      "Un plateau en acier inoxydable facile à essuyer, un grand écran lisible et la tare pour peser dans n'importe quel bol.",
      ["Plateau inox", "Écran LCD", "Fonction tare", "Plusieurs unités"]),
    A("1005008248141196", "balance-cafe-minuteur", "Balance à café avec minuteur", S, "cuisine", 13.29, ["lui"],
      "Elle pèse au dixième de gramme et chronomètre l'extraction : l'outil indispensable pour progresser en café filtre ou en espresso.",
      ["Précision 0,1 g", "Minuteur intégré", "Portée 3 kg", "Rechargeable"]),
    A("1005012594118921", "mini-hachoir", "Mini hachoir électrique sans fil 250 ml", "TINSOL", "cuisine", 7.89, ["elle", "petits"],
      "Ail, oignon, persil ou noisettes hachés en quelques secondes, sans couteau ni odeur sur les doigts. Il se recharge en USB.",
      ["Bol 250 ml", "Sans fil, rechargeable", "Lames en inox", "Se lave facilement"]),
    A("1005010083693188", "hachoir-350", "Hachoir électrique 350 ml", "TINSOL", "cuisine", 13.59, ["elle", "lui"],
      "Un hachoir un peu plus grand, qui vient aussi à bout de la viande ou d'une purée pour bébé.",
      ["Bol 350 ml", "Sans fil, rechargeable", "Lames en inox", "Viande, légumes, fruits secs"]),
    A("1005007014397317", "aiguiseur-couteaux", "Aiguiseur de couteaux 4 niveaux", S, "cuisine", 3.69, ["lui", "petits"],
      "Quatre fentes pour réparer, aiguiser et affiner les couteaux de cuisine et les ciseaux. On retrouve le plaisir de couper une tomate.",
      ["4 niveaux d'affûtage", "Couteaux et ciseaux", "Base antidérapante", "Compact"]),
    A("1005012594458120", "machine-sous-vide", "Machine de mise sous vide", S, "cuisine", 41.39, ["lui", "premium"],
      "Elle aspire l'air des sachets et les scelle pour conserver plus longtemps viandes, fromages et restes, ou pour cuisiner sous vide.",
      ["Mise sous vide et scellage", "Aliments secs et humides", "Sachets fournis", "Prise européenne"]),
    A("1005010089239157", "pompe-sous-vide", "Pompe sous vide USB", S, "cuisine", 5.69, ["elle", "petits"],
      "Une petite pompe rechargeable qui vide l'air des boîtes et sachets compatibles. Pour garder café, charcuterie ou fromage plus frais.",
      ["Rechargeable USB", "Automatique", "Pour sachets et boîtes à valve", "Compacte"]),
    A("1005006861906134", "mini-scelleuse", "Mini scelleuse de sachets", S, "cuisine", 12.79, ["petits"],
      "Elle referme d'un geste les paquets de chips, de céréales ou de café entamés, pour qu'ils restent croustillants.",
      ["Scellage par chaleur", "Pince à main", "Rechargeable", "Aimant pour le frigo"]),
    A("1005009719297075", "bouilloire-col-cygne", "Bouilloire col de cygne électrique", S, "cuisine", 52.69, ["lui", "premium"],
      "Le bec fin permet de verser l'eau goutte à goutte sur le café filtre, et le corps en inox chauffe vite. Le cadeau des amateurs de café de spécialité.",
      ["Bec col de cygne", "Acier inoxydable", "Puissance 1000 W", "Arrêt automatique"]),
    A("1005006783112195", "verseuse-col-cygne", "Verseuse col de cygne en inox 600 ml", S, "cuisine", 16.99, ["lui"],
      "Une verseuse de barista à poser sur le feu ou à remplir à la bouilloire, pour contrôler parfaitement le débit sur le café filtre.",
      ["Contenance 600 ml", "Inox 304", "Long bec fin", "Compatible feu"]),
    A("1005007344968891", "lunch-box-isotherme", "Lunch box isotherme avec sac", S, "cuisine", 23.39, ["lui", "elle"],
      "Des récipients isothermes qui gardent le repas chaud jusqu'à midi, rangés dans un sac de transport. Fini la file d'attente au micro-ondes.",
      ["Récipients isothermes", "Sac de transport", "Couverts fournis", "Plusieurs étages"]),
    A("1005007805630586", "lunch-box-inox", "Boîte repas inox à compartiments", S, "cuisine", 19.69, ["lui", "elle"],
      "Une boîte en acier inoxydable étanche, avec compartiments pour ne pas mélanger plat et dessert.",
      ["Acier inoxydable", "3 ou 4 compartiments", "Couvercle étanche", "Sans plastique au contact"]),
    A("1005007011810158", "tapis-patisserie", "Grand tapis de pâtisserie en silicone", S, "cuisine", 10.83, ["elle"],
      "Un grand tapis gradué pour étaler pâte à tarte et pâte à biscuits sans farine partout, puis enfourner directement.",
      ["Jusqu'à 80 cm", "Graduations imprimées", "Antiadhésif", "Va au four"]),
    A("1005006083286447", "bento-enfant", "Boîte bento enfant 2 étages", S, "cuisine", 8.33, ["enfants", "petits"],
      "Une boîte à goûter colorée et étanche, avec couverts, pour les pique-niques et les repas à l'école.",
      ["2 étages", "Couvercle étanche", "Couverts fournis", "Couleurs gaies"]),

    /* ---------- Enfants & loisirs ---------- */
    A("1005005050691040", "blocs-magnetiques", "Grands blocs de construction magnétiques", S, "enfants", 31.39, ["enfants"],
      "Des tuiles aimantées qui s'assemblent toutes seules en maisons, tours et fusées. Un jeu de construction qui occupe des heures, dès 3 ans.",
      ["Pièces aimantées grand format", "Formes variées", "Dès 3 ans", "Plastique robuste"]),
    A("1005009960234677", "blocs-magnetiques-boite", "Blocs magnétiques en boîte métal", S, "enfants", 8.69, ["enfants", "petits"],
      "Un petit set de construction aimanté, rangé dans une boîte en métal, à emporter en voyage ou chez les grands-parents.",
      ["26 ou 38 pièces", "Boîte en métal", "Aimants puissants", "Facile à transporter"]),
    A("1005011906454760", "voiture-drift", "Voiture de drift télécommandée 1:24", S, "enfants", 15.99, ["enfants", "lui"],
      "Une petite voiture radiocommandée qui glisse dans les virages comme au cinéma, avec ses pneus de drift et ses phares.",
      ["Échelle 1:24", "Jusqu'à 20 km/h", "4 roues motrices", "Pneus de drift"]),
    A("1005011787489982", "monster-truck", "Monster truck tout-terrain 1:16", "WLtoys", "enfants", 61.07, ["enfants", "lui", "premium"],
      "Un vrai bolide radiocommandé qui roule vite dans l'herbe, les graviers et la neige. Le cadeau qui fait sortir petits et grands dehors.",
      ["Échelle 1:16", "Tout-terrain", "Phares LED", "Radiocommande 2,4 GHz"]),
    A("1005009054893258", "camion-cascade", "Camion de cascade télécommandé", S, "enfants", 33.02, ["enfants"],
      "Il roule, se retourne et repart dans l'autre sens, avec des lumières qui clignotent. Un jouet spectaculaire pour les enfants.",
      ["Rotation à 360°", "Éclairage", "Radiocommande 2,4 GHz", "Rechargeable"]),
    A("1005009320479597", "tableau-lcd-16", "Grande tablette à dessin LCD 16 pouces", S, "enfants", 14.11, ["enfants"],
      "Une ardoise magique géante : on dessine avec le stylet et on efface d'un bouton. Pas de papier, pas de feutres qui sèchent.",
      ["Écran 16 pouces", "Effacement en un bouton", "Verrouillage de l'effacement", "Pile longue durée"]),
    A("1005010439282736", "tableau-lcd", "Tablette d'écriture LCD", S, "enfants", 20.73, ["enfants"],
      "Une tablette à dessin pour les plus jeunes, pour s'entraîner à écrire, gribouiller ou jouer au pendu en voiture.",
      ["Écran couleur LCD", "Stylet fourni", "Effacement en un bouton", "Légère"]),
    A("1005006994244114", "puzzle-spirale", "Maquette en bois spirale", S, "enfants", 7.59, ["enfants", "lui", "petits"],
      "Un puzzle 3D en bois qui s'assemble en une sculpture en spirale. Une activité manuelle calme pour les ados et les adultes.",
      ["Bois découpé au laser", "Sans colle", "Notice illustrée", "Objet de déco une fois monté"]),
    A("1005010688762060", "cabane-arbre", "Maquette cabane dans les arbres", S, "enfants", 12.36, ["enfants", "elle"],
      "Une maison miniature perchée dans un arbre, à assembler pièce par pièce. Le résultat est un joli décor pour une étagère.",
      ["Assemblage à la main", "Pièces détaillées", "Notice illustrée", "Dès 12 ans"]),
    A("1005010439369419", "orchidee-briques", "Orchidée en briques à construire", S, "enfants", 18.89, ["elle", "enfants", "cocooning"],
      "Une orchidée en pot à monter brique par brique, qui fleurit toute l'année sans arrosage.",
      ["Construction en briques", "Pot inclus", "Notice illustrée", "Décoration durable"]),
    A("1005006855769396", "plante-briques", "Petite plante en pot en briques", S, "enfants", 3.09, ["enfants", "petits"],
      "Une mini plante à construire en vingt minutes, à glisser dans un calendrier de l'Avent ou un bas de Noël.",
      ["Petit format", "Pot inclus", "Construction rapide", "Dès 6 ans"]),
    A("1005007038032753", "peluche-vache", "Peluche vache des Highlands 25 cm", S, "enfants", 10.99, ["enfants", "elle", "cocooning"],
      "Une vache écossaise toute douce, à longues mèches, qui attendrit les petits comme les grands.",
      ["Hauteur 25 cm environ", "Poils longs très doux", "Pour tous les âges", "Coutures solides"]),
    A("1005007805626466", "talkie-walkie", "Talkie-walkie PMR446 compact", "Btonera", "enfants", 29.99, ["enfants", "lui"],
      "Un talkie-walkie sur la bande PMR446, utilisable sans licence en France, pour les jeux de piste, le ski ou la randonnée.",
      ["Bande PMR446, sans licence", "Format compact", "Rechargeable", "Vendu à l'unité"]),
    A("1005005914725209", "cube-3x3", "Cube 3x3 Meilong sans autocollants", "MoYu", "enfants", 3.69, ["enfants", "petits"],
      "Le cube idéal pour apprendre : il tourne bien, coûte peu et ses couleurs ne se décollent jamais.",
      ["Format 3x3", "Couleurs dans la masse", "Rotation fluide", "Pour débuter"]),
    A("1005011782722602", "cube-gan", "Cube magnétique V100 Maglev", "GAN", "enfants", 39.97, ["enfants", "lui"],
      "Le cube de compétition : aimants de lévitation, réglages fins et une rapidité qui donne envie de battre son record.",
      ["Système Maglev", "Aimants réglables", "Sans autocollants", "Haut de gamme"]),
    A("1005010376509125", "grue-telecommandee", "Grue et chariot élévateur télécommandés", S, "enfants", 24.29, ["enfants"],
      "Des engins de chantier miniatures pilotés en Bluetooth, qui soulèvent et déplacent de petites charges.",
      ["Échelle 1:64", "Pilotage Bluetooth", "Grue et chariot élévateur", "Rechargeables"]),

    /* ---------- Voyage & hiver ---------- */
    A("1005007099600033", "sac-banane", "Sac banane sport et voyage", S, "voyage", 4.59, ["lui", "elle", "petits"],
      "Téléphone, clés et papiers restent contre soi en voyage, au festival ou pendant la course.",
      ["Sangle réglable", "Plusieurs poches", "Tissu léger", "Se porte en bandoulière"]),
    A("1005012011103498", "pochette-etanche", "Pochette téléphone étanche à la ceinture", S, "voyage", 3.09, ["lui", "petits"],
      "Une pochette transparente pour garder le téléphone au sec à la plage, en kayak ou sous la pluie, tout en pouvant l'utiliser.",
      ["Étanche", "Écran utilisable à travers", "Ceinture réglable", "Légère"]),
    A("1005007011689536", "cubes-rangement", "Cubes de rangement de valise", "HTMCK", "voyage", 13.19, ["elle", "lui"],
      "Des pochettes à glisser dans la valise pour trier vêtements, chaussures et affaires de toilette. On trouve tout sans tout déballer.",
      ["Plusieurs tailles", "Filet pour voir le contenu", "Fermetures éclair", "Tissu léger"]),
    A("1005008084780081", "sacs-voyage-6", "Lot de 6 sacs de voyage", S, "voyage", 5.79, ["petits"],
      "Six sacs de tailles différentes pour organiser une valise ou un sac de week-end à petit prix.",
      ["Lot de 6", "Tailles assorties", "Fermetures éclair", "Pliables"]),
    A("1005009532616470", "cadenas-tsa", "Lot de 4 cadenas TSA à code", S, "voyage", 12.79, ["lui"],
      "Des cadenas à code acceptés par les douanes américaines, qui peuvent les ouvrir sans les casser.",
      ["Lot de 4", "Agréés TSA", "Code à 3 chiffres modifiable", "Anse en acier"]),
    A("1005007899740366", "cagoule-rockbros", "Cagoule hiver coupe-vent", "ROCKBROS", "voyage", 10.39, ["lui"],
      "Une cagoule chaude et respirante pour le vélo, la moto, le ski ou les promenades par grand froid.",
      ["Polaire chaude", "Coupe-vent", "Respirante", "Se porte sous un casque"]),
    A("1005010285609025", "cagoule-tricot", "Cagoule tricotée avec capuche", S, "voyage", 10.14, ["elle", "lui"],
      "Bonnet, capuche et tour de cou en une seule pièce tricotée, pour affronter le vent sans écharpe.",
      ["Maille tricotée", "Capuche et tour de cou", "Unisexe", "Coupe-vent"]),
    A("1005013255461760", "bouteille-pliable", "Gourde pliable en silicone", S, "voyage", 3.84, ["lui", "elle", "petits"],
      "Elle se replie une fois vide et ne prend presque pas de place dans le sac : parfaite en randonnée ou en voyage.",
      ["Silicone alimentaire", "Pliable", "Plusieurs contenances", "Mousqueton"]),
    A("1005009960307408", "support-voiture", "Support téléphone voiture magnétique", S, "voyage", 3.99, ["lui", "petits"],
      "Le téléphone s'aimante sur son support à ventouse et pivote à 360° : le GPS reste toujours à portée de vue.",
      ["Fixation magnétique", "Ventouse", "Rotation à 360°", "Compatible tous téléphones"]),
    A("1005013266302236", "cubes-valise-10", "Ensemble de 10 pochettes de valise", S, "voyage", 12.74, ["elle"],
      "Un ensemble complet de cubes et trousses pour ranger toute une valise de famille.",
      ["10 pièces", "Tailles assorties", "Fermetures éclair", "Tissu déperlant"]),

    /* ---------- Mode & accessoires ---------- */
    A("1005010089128562", "montre-quartz", "Montre homme quartz avec calendrier", S, "mode", 11.59, ["lui", "petits"],
      "Une montre fine en acier, au cadran sobre avec date, qui va aussi bien avec un costume qu'avec un jean.",
      ["Mouvement à quartz", "Boîtier et bracelet acier", "Calendrier", "Design fin"]),
    A("1005007793958038", "montre-nibosi", "Montre homme étanche", "NIBOSI", "mode", 11.05, ["lui", "petits"],
      "Une montre élégante, étanche et lumineuse, qui affiche le jour et la date.",
      ["Étanche", "Aiguilles lumineuses", "Jour et date", "Acier inoxydable"]),
    A("1005006941554023", "collier-coeur", "Collier pendentif cœur de l'océan", S, "mode", 1.48, ["elle", "petits"],
      "Un pendentif en forme de cœur bleu, à offrir dans un petit écrin : l'attention romantique à tout petit prix.",
      ["Pendentif cœur", "Chaîne fournie", "Fermoir mousqueton", "Bijou fantaisie"]),
    A("1005008406114665", "portefeuille-baellerry", "Portefeuille minimaliste porte-cartes", "Baellerry", "mode", 3.99, ["lui", "petits"],
      "Un portefeuille plat qui tient dans la poche avant, avec une pince à billets et quelques fentes pour les cartes.",
      ["Format plat", "Pince à billets", "Fentes pour cartes", "Cuir synthétique"]),
    A("1005009232842455", "portefeuille-mince", "Portefeuille court pliable", S, "mode", 4.09, ["lui", "petits"],
      "Un portefeuille classique et fin, pour les cartes, les billets et quelques pièces.",
      ["Pliable", "Plusieurs compartiments", "Cuir synthétique", "Format court"]),
    A("1005010530424103", "lunettes-anti-bleu", "Lunettes anti-lumière bleue", "CRIXALIS", "mode", 4.19, ["elle", "lui", "tech", "petits"],
      "Des lunettes à verres neutres qui filtrent une partie de la lumière bleue des écrans, pour les longues journées sur l'ordinateur.",
      ["Verres neutres filtrants", "Monture légère", "Unisexe", "Étui fourni selon modèle"]),
    A("1005007064775739", "lunettes-photochromiques", "Lunettes photochromiques monture métal", S, "mode", 3.59, ["lui", "elle", "petits"],
      "Des verres qui foncent au soleil et s'éclaircissent à l'intérieur, sur une monture fine en métal.",
      ["Verres photochromiques", "Filtre anti-lumière bleue", "Monture métal", "Unisexe"]),
    A("1005007010289305", "sac-bandouliere", "Sac bandoulière grande capacité", S, "mode", 10.04, ["elle"],
      "Un sac souple et léger qui accueille tout ce qu'il faut pour la journée, avec une bandoulière réglable.",
      ["Grande capacité", "Bandoulière réglable", "Tissu souple", "Plusieurs coloris"]),
    A("1005008084476796", "sac-vintage", "Sac fourre-tout vintage", "HOMEFISH", "mode", 6.98, ["elle", "petits"],
      "Un sac au style rétro, assez grand pour un ordinateur fin ou des courses de dernière minute.",
      ["Style vintage", "Anses d'épaule", "Grande ouverture", "Cuir synthétique"]),
    A("1005007213212142", "chouchous-soie", "Chouchous en soie de mûrier (lot de 6)", S, "mode", 10.63, ["elle"],
      "La soie glisse sur les cheveux sans les casser ni les marquer. Un petit cadeau raffiné pour celles qui attachent leurs cheveux tous les jours.",
      ["100 % soie de mûrier", "Lot de 6", "Ne marque pas les cheveux", "Coloris assortis"]),
    A("1005007455895795", "echarpe-douce", "Écharpe épaisse effet cachemire", S, "mode", 5.99, ["elle", "cocooning", "petits"],
      "Une grande écharpe douce et chaude, qui se porte aussi en châle. Plus de soixante coloris pour trouver le bon.",
      ["Toucher doux effet cachemire", "Grand format", "Se porte en châle", "Nombreux coloris"]),

    /* ---------- Bureau & papeterie ---------- */
    A("1005006861766443", "carnet-cuir", "Carnet A5 couverture cuir souple", S, "bureau", 6.09, ["elle", "lui", "petits"],
      "Un carnet à couverture souple et étanche, agréable à prendre en main, pour les notes, le journal ou les listes de Noël.",
      ["Format A5", "Couverture souple", "Papier épais", "Fermeture élastique"]),
    A("1005007884908936", "carnet-vintage", "Carnet vintage en cuir A5", S, "bureau", 7.49, ["elle"],
      "Un carnet au charme ancien, à la couverture vieillie, pour écrire un journal de voyage ou un recueil de recettes.",
      ["Format A5", "Couverture effet vieilli", "Papier épais", "Lien de fermeture"]),
    A("1005006996803288", "carnet-croquis", "Carnet de croquis papier 160 g", S, "bureau", 6.09, ["elle", "enfants", "petits"],
      "Un carnet de dessin au papier épais qui supporte crayon, feutre et un peu d'aquarelle.",
      ["Papier 160 g/m²", "Plusieurs formats", "Reliure solide", "Pages blanches"]),
    A("1005013071785129", "organiseur-bureau", "Organiseur de bureau 3 niveaux", S, "bureau", 12.49, ["elle"],
      "Des tiroirs et des cases pour ranger stylos, post-it et petites fournitures, et retrouver enfin un bureau dégagé.",
      ["3 niveaux", "Tiroirs", "Compartiments", "Design épuré"]),
    A("1005013255557217", "pot-stylos-rotatif", "Pot à stylos rotatif", S, "bureau", 7.19, ["petits"],
      "Il tourne sur lui-même pour atteindre le bon feutre sans renverser les autres. Pratique au bureau comme pour les enfants qui dessinent.",
      ["Rotation à 360°", "Plusieurs compartiments", "Grande capacité", "Stable"]),
    A("1005006086188422", "tapis-souris-feutre", "Grand tapis de bureau en feutre", S, "bureau", 1.99, ["lui", "petits"],
      "Un grand sous-main en feutre de laine, doux sous les poignets, qui protège le bureau et accueille clavier et souris.",
      ["Feutre de laine", "Grand format", "Antidérapant", "Plusieurs coloris"]),
    A("1005007876823800", "tapis-souris-cerisier", "Tapis de bureau XXL cerisier japonais", S, "bureau", 7.99, ["elle"],
      "Un sous-main géant décoré de fleurs de cerisier, pour un coin bureau plus doux et plus joli.",
      ["Format XXL", "Motif cerisier", "Base caoutchouc", "Bords cousus"]),
    A("1005007038534218", "trousse-cuir", "Trousse en cuir vintage", S, "bureau", 2.66, ["lui", "petits"],
      "Une trousse simple au style rétro, pour quelques stylos dans un sac de travail.",
      ["Cuir synthétique", "Style vintage", "Fermeture éclair", "Format compact"]),
    A("1005009674973587", "trousse-xxl", "Trousse grande capacité", S, "bureau", 4.69, ["enfants", "petits"],
      "Plusieurs compartiments pour ranger toute la papeterie de l'année : stylos, règle, gomme et surligneurs.",
      ["Grande capacité", "Plusieurs compartiments", "Tissu résistant", "Fermeture éclair"]),
    A("1005007186093521", "notes-transparentes", "Notes adhésives transparentes", S, "bureau", 1.51, ["elle", "petits"],
      "Des post-it transparents qu'on colle sur une page de livre ou de cours sans cacher le texte.",
      ["Transparents", "Couleurs variées", "Repositionnables", "Pour livres et cours"]),
    A("1005010119154890", "notes-retro", "Notes adhésives ordinateur rétro", S, "bureau", 2.26, ["petits"],
      "Un bloc de post-it en forme de vieil écran d'ordinateur, qui amuse tous ceux qui passent devant le bureau.",
      ["50 feuilles", "Motif rétro", "Repositionnables", "Petit cadeau de bureau"]),
    A("1005012099720320", "tapis-chargeur", "Tapis de bureau avec chargeur sans fil", S, "bureau", 47.19, ["lui", "tech", "premium"],
      "Un grand sous-main qui recharge le téléphone posé dessus, sans câble qui traîne sur le bureau.",
      ["Chargeur sans fil intégré", "Grand format", "Surface lisse", "Câble USB fourni"]),

    /* ---------- Gaming ---------- */
    A("1005007805497968", "manette-nova-lite", "Manette Nova Lite à effet Hall", "GameSir", "gaming", 23.23, ["enfants", "lui", "tech"],
      "Une manette sans fil pour Switch, PC et téléphone, dont les joysticks à effet Hall ne dérivent pas avec le temps.",
      ["Joysticks à effet Hall", "Switch, PC, Android et iPhone", "Sans fil", "Gyroscope"]),
    A("1005005470604431", "manette-8bitdo", "Manette sans fil Ultimate 2C", "8BitDo", "gaming", 25.19, ["lui", "tech"],
      "Une manette réputée, précise et bien finie, pour jouer sur PC ou téléphone avec son récepteur sans fil.",
      ["Sans fil 2,4 GHz", "PC et Android", "Gâchettes analogiques", "Rechargeable"]),
    A("1005007096916662", "manette-p48", "Manette sans fil P48 avec gyroscope", "GAMINJA", "gaming", 20.03, ["enfants", "lui"],
      "Une manette polyvalente qui fonctionne sur plusieurs consoles et sur PC, avec détection de mouvement.",
      ["Gyroscope 6 axes", "Sans fil", "Vibrations", "Multiplateforme"]),
    A("1005007857182319", "casque-binnune", "Casque gaming sans fil avec micro", "BINNUNE", "gaming", 32.39, ["lui", "enfants", "tech"],
      "Un casque confortable avec micro pour discuter en partie, sur PS5, PC ou Mac, sans fil qui gêne.",
      ["Sans fil 2,4 GHz", "Micro intégré", "PS5, PS4, PC, Mac", "Longue autonomie"]),
    A("1005009120888793", "casque-l80", "Casque gaming L80 trois modes", "SMAILWOLF", "gaming", 30.06, ["lui", "tech"],
      "Bluetooth, sans fil 2,4 GHz ou câble : un casque qui passe de la console au téléphone sans changer d'accessoire.",
      ["3 modes de connexion", "Micro intégré", "Éclairage", "Confortable"]),
    A("1005007805708183", "clavier-ak820", "Clavier mécanique sans fil AK820", "AJAZZ", "gaming", 52.39, ["lui", "tech", "premium"],
      "Un clavier compact au toucher feutré très apprécié, avec molette de volume et trois modes de connexion.",
      ["Format 75 %", "Bluetooth, 2,4 GHz et câble", "Touches remplaçables à chaud", "Molette multimédia"]),
    A("1005009916209766", "clavier-nk61", "Clavier mécanique compact NK61", "AJAZZ", "gaming", 16.59, ["lui", "enfants", "tech"],
      "Un clavier 60 % pour débuter dans le monde des claviers mécaniques, avec rétroéclairage et commutateurs remplaçables.",
      ["Format 60 %", "Filaire USB-C", "Commutateurs remplaçables", "Rétroéclairage"]),
    A("1005009916144912", "souris-rs7", "Souris gaming sans fil RS7", "SMAILWOLF", "gaming", 17.39, ["lui", "tech"],
      "Une souris légère au capteur précis, utilisable en Bluetooth ou avec son récepteur, et programmable.",
      ["Capteur PAW3311", "Bluetooth et 2,4 GHz", "Boutons programmables", "Rechargeable"]),
    A("1005006966123998", "console-r36s", "Console rétro portable R36S", S, "gaming", 44.18, ["enfants", "lui", "premium"],
      "Une console de poche à écran 3,5 pouces pour rejouer aux jeux de son enfance. Livrée sans jeu : on y installe les jeux que l'on possède.",
      ["Écran IPS 3,5 pouces", "Système ArkOS", "Deux joysticks", "Batterie rechargeable"]),
    A("1005009841198950", "console-rg40xx", "Console portable RG40XX H", "Anbernic", "gaming", 55.79, ["lui", "premium"],
      "Une console rétro bien construite, à grand écran de 4 pouces, appréciée pour sa finition. Livrée sans jeu.",
      ["Écran 4 pouces", "Wi-Fi et Bluetooth", "Sortie HDMI", "Batterie rechargeable"]),
    A("1005007712455258", "tapis-rgb", "Grand tapis de souris lumineux RGB", S, "gaming", 18.89, ["lui", "enfants", "tech"],
      "Un tapis de souris étanche, bordé de LED colorées, qui donne au bureau une allure de poste de joueur.",
      ["Bordure LED RGB", "Grand format", "Étanche", "Base antidérapante"]),
    A("1005006782917496", "souris-rgb", "Souris filaire rétroéclairée", S, "gaming", 4.99, ["enfants", "petits"],
      "Une souris simple et lumineuse pour débuter sur PC, avec un rétroéclairage qui change de couleur.",
      ["Filaire USB", "Rétroéclairage RGB", "3 boutons", "Prise en main confortable"])
  );

  // Nombre de photos détourées de chaque nouveauté (les fichiers sont <clé>-1.webp, <clé>-2.webp…).
  const PHOTOS = {"boule-galaxie": 1, "camera-motorisee": 2, "camera-animaux": 2, "casque-hd200": 3, "brosse-visage-5en1": 2, "brosse-visage-silicone": 2, "brosse-soufflante": 3, "brosse-dents-fw507": 1, "brosse-dents-seago": 2, "balance-cuisine": 2, "balance-cafe-minuteur": 2, "aiguiseur-couteaux": 2, "bouilloire-col-cygne": 2, "bento-enfant": 3, "blocs-magnetiques": 3, "blocs-magnetiques-boite": 1, "camion-cascade": 3, "cabane-arbre": 3, "cadenas-tsa": 1, "cagoule-rockbros": 2, "cagoule-tricot": 3, "bouteille-pliable": 2, "chouchous-soie": 1, "carnet-cuir": 2, "carnet-vintage": 2, "carnet-croquis": 2, "casque-binnune": 2, "casque-l80": 3, "clavier-ak820": 1, "horloge-lumineuse": 3, "guirlande-noel": 2, "enceinte-x8": 2, "enceinte-zealot": 3, "ecouteurs-xt80": 2, "ecouteurs-lp40": 2, "coussin-massage-cou": 1, "coussin-chauffant": 1, "hachoir-350": 1, "cube-3x3": 2, "cube-gan": 1, "grue-telecommandee": 2, "cubes-rangement": 3, "cubes-valise-10": 3, "collier-coeur": 2, "echarpe-douce": 3, "clavier-nk61": 1, "console-rg40xx": 2, "hub-usbc": 2, "masseur-cou-f2": 1, "lampe-ongles": 2, "machine-sous-vide": 2, "lunch-box-isotherme": 2, "lunch-box-inox": 1, "lunettes-anti-bleu": 2, "lunettes-photochromiques": 1, "manette-nova-lite": 3, "manette-8bitdo": 1, "manette-p48": 1, "mini-humidificateur": 2, "mini-enceinte-sommeil": 1, "montre-btalk3": 1, "montre-realme5": 3, "montre-p91": 1, "masseur-cou-pulse": 1, "masseur-pieds-ems": 1, "masseur-cuir-chevelu": 2, "peigne-lumiere-rouge": 2, "mini-hachoir": 2, "mini-scelleuse": 1, "monster-truck": 2, "orchidee-briques": 2, "montre-quartz": 3, "montre-nibosi": 2, "notes-transparentes": 2, "notes-retro": 2, "rideau-lumineux": 1, "projecteur-aurore": 3, "reveil-bois": 2, "reveil-chargeur": 1, "prise-connectee": 2, "perche-selfie": 1, "rouleau-pieds": 2, "pompe-sous-vide": 1, "puzzle-spirale": 2, "plante-briques": 2, "peluche-vache": 3, "pochette-etanche": 2, "portefeuille-baellerry": 2, "portefeuille-mince": 2, "pot-stylos-rotatif": 3, "veilleuse-tactile": 1, "station-charge-3en1": 2, "station-pliable": 2, "trepied-lumiere": 2, "tapis-acupression": 1, "vapeur-visage": 1, "tableau-lcd-16": 2, "tableau-lcd": 2, "talkie-walkie": 2, "sac-banane": 3, "sacs-voyage-6": 3, "support-voiture": 2, "sac-bandouliere": 3, "sac-vintage": 2, "tapis-souris-feutre": 1, "trousse-cuir": 2, "trousse-xxl": 3, "tapis-chargeur": 1, "souris-rs7": 2, "souris-rgb": 2};
  // Une nouveauté n'apparaît que lorsque ses photos détourées sont installées.
  for (let i = P.length - 1; i >= 0; i--) if (!P[i].images && !PHOTOS[P[i].id]) P.splice(i, 1);
  P.forEach((p) => { if (!p.images) p.images = IMG(p.id, PHOTOS[p.id]); });

  /* ---------------- COFFRETS & BIJOUX (AliExpress, 11 décembre 2026) ----------------
     Photos mises en scène du vendeur, gardées telles quelles : fichiers <clé>-scene-<n>.webp
     (le CSS les affiche en plein cadre au lieu du détourage sur fond lin). */
  const SC = (cle, n) => Array.from({ length: n }, (_, i) => `assets/images/products/${cle}-scene-${i + 1}.webp`);
  const C = (id, cle, nom, marque, prixFournisseur, n, pour, description, caracteristiques, plus) =>
    A(id, cle, nom, marque, "coffrets", prixFournisseur, pour, description, caracteristiques, Object.assign({ images: SC(cle, n) }, plus || {}));
  const COFFRETS = [
    C("1005008684070048", "coffret-homme-5pieces", "Coffret homme 5 pièces : montre, portefeuille, ceinture, lunettes et porte-clés", S, 11.19, 4, ["lui"],
      "Le coffret cadeau complet pour un homme : une montre à quartz, un portefeuille, une ceinture, des lunettes de soleil et un porte-clés, rangés dans une boîte noire à motifs prête à offrir.",
      ["5 pièces dans une boîte cadeau", "Montre à quartz bracelet cuir synthétique", "Portefeuille et ceinture assortis", "Lunettes de soleil et porte-clés", "Coloris brun ou noir selon le stock"],
      { badge: "Idée cadeau", selection: true }),
    C("1005007550052721", "coffret-tomi-3pieces", "Coffret TOMI montre, portefeuille et stylo", "TOMI", 18.43, 4, ["lui", "premium"],
      "Une montre au cadran bicolore, un portefeuille en cuir synthétique et un stylo, présentés dans un écrin noir TOMI. Le cadeau élégant pour un homme qui travaille au bureau.",
      ["Montre à quartz, cadran bicolore", "Portefeuille en cuir synthétique", "Stylo assorti", "Écrin cadeau TOMI"], { selection: true }),
    C("1005008248129386", "coffret-tomi-montre", "Montre TOMI à engrenages apparents, en écrin", "TOMI", 17.9, 4, ["lui"],
      "Une montre au cadran travaillé, avec des engrenages décoratifs et un bracelet en cuir, livrée dans son écrin TOMI.",
      ["Cadran à engrenages décoratifs", "Mouvement à quartz", "Bracelet en cuir synthétique", "Écrin cadeau inclus"]),
    C("1005008660390175", "coffret-tomi-minimal", "Montre TOMI Face Gear, en écrin", "TOMI", 16.43, 4, ["lui"],
      "Une montre au design moderne, cadran sombre et bracelet beige, présentée dans un écrin TOMI : simple, sobre et facile à offrir.",
      ["Cadran asymétrique", "Mouvement à quartz", "Bracelet en tissu et cuir synthétique", "Écrin cadeau inclus"]),
    C("1005011734987133", "duo-ceinture-portefeuille", "Coffret ceinture automatique et portefeuille", S, 6.09, 4, ["lui", "petits"],
      "Une ceinture à boucle automatique, sans trous, et un portefeuille assorti, réunis dans un coffret noir. Un cadeau utile qui fait de l'effet.",
      ["Ceinture à boucle automatique, taille réglable", "Portefeuille avec porte-cartes", "Coffret cadeau noir"]),
    C("1005013233392409", "coffret-montre-4pieces", "Ensemble homme : montre, collier, bracelet et bague", S, 5.32, 3, ["lui", "petits"],
      "Une montre noire au bracelet milanais, avec un collier pendentif, un bracelet maille et une bague assortis. Livré sans boîte : il se glisse parfaitement dans le coffret offert de la boutique.",
      ["Montre à quartz, bracelet maille milanaise", "Collier, bracelet et bague assortis", "Livré sans boîte d'origine"]),
    C("1005011942976222", "coffret-femme-6pieces", "Parure femme 6 pièces : montre et bijoux", S, 4.25, 4, ["elle", "petits"],
      "Une montre dorée ou argentée accompagnée d'un collier, d'un bracelet, d'une bague et de boucles d'oreilles assortis. Livrée sans boîte : choisissez le coffret offert au moment de commander.",
      ["Montre à quartz", "Collier, bracelet, bague et boucles d'oreilles", "Doré ou argenté selon le stock", "Livré sans boîte d'origine"], { selection: true }),
    C("1005006904656240", "parure-montre-doree", "Montre strass et parure cœur dorée", S, 4.19, 4, ["elle", "petits"],
      "Une montre dorée sertie de strass, avec un collier cœur, un jonc, une bague et des boucles d'oreilles assortis. Le cadeau qui brille sous le sapin.",
      ["Montre à quartz sertie de strass", "Collier, jonc, bague et boucles d'oreilles cœur", "Finition dorée"]),
    C("1005006995789811", "coffret-montres-cuir", "Parure montre et bijoux papillon", S, 3.99, 3, ["elle", "enfants", "petits"],
      "Une montre au bracelet en cuir rose, blanc ou noir, accompagnée d'un collier, d'un bracelet et de boucles d'oreilles assortis. Livrée sans boîte d'origine.",
      ["Montre à quartz, bracelet cuir synthétique", "Collier, bracelet et boucles d'oreilles", "Coloris selon le stock", "Livré sans boîte d'origine"]),
    C("1005012372250463", "parfum-ambre-vanille", "Eau de parfum Charming vanille 50 ml", "Roxelis", 8.44, 2, ["elle"],
      "Un parfum doux et gourmand aux notes de vanille et d'ambre, dans un flacon de 50 ml à l'étiquette rétro. Il tient toute la journée sans être entêtant.",
      ["Flacon vaporisateur 50 ml", "Notes de vanille et d'ambre", "Longue tenue"]),
    C("1005009602508025", "parfum-whisky-homme", "Parfum homme Rich and Whisky 50 ml", "Roxelis", 10.02, 3, ["lui"],
      "Un parfum masculin boisé, aux accents de whisky, de vanille et de bois de santal, dans un flacon carré de 50 ml au bouchon doré.",
      ["Flacon vaporisateur 50 ml", "Notes boisées, whisky et santal", "Longue tenue"]),
    C("1005013592146000", "parfum-homme-frais", "Eau de Cologne Amber Noir 15 ml", "Bosnow", 3.79, 3, ["lui", "petits"],
      "Un flacon slim de 15 ml, noir et or, à glisser dans une poche : notes d'ambre, de poivre noir et de bois de santal.",
      ["Flacon vaporisateur 15 ml", "Notes d'ambre, poivre noir et santal", "Format de poche"]),
    C("1005007791400018", "parure-goutte-cristal", "Parure collier et boucles d'oreilles gouttes de cristal", S, 2.8, 4, ["elle", "petits"],
      "Un collier et des boucles d'oreilles en strass, avec une grande goutte de cristal bleue, verte, rouge, noire ou transparente. Pour les fêtes et les grandes occasions.",
      ["Collier et paire de boucles d'oreilles", "Strass et goutte en cristal", "Plusieurs coloris au choix selon le stock"], { badge: "Coup de cœur" }),
    C("1005012977925776", "collier-coeur-cristal", "Collier cœur en cristal irisé", S, 2.36, 4, ["elle", "petits"],
      "Un pendentif cœur en cristal aux reflets irisés, monté sur une fine chaîne dorée. Un petit bijou qui fait toujours plaisir.",
      ["Pendentif cœur en cristal", "Chaîne dorée", "Fermoir mousqueton"]),
    C("1005007039316762", "collier-opale", "Collier pierre ovale effet opale", S, 2.65, 4, ["elle", "petits"],
      "Une pierre ovale aux reflets laiteux, sertie de doré, sur une chaîne fine. Un bijou discret à porter tous les jours.",
      ["Pendentif ovale effet opale", "Chaîne fine dorée", "Plusieurs teintes de pierre"]),
    C("1005007170563912", "bracelets-cuir-homme", "Lot de 4 bracelets en cuir tressé", S, 2.4, 4, ["lui", "petits"],
      "Quatre bracelets à superposer, en cuir tressé, perles de bois et breloque en métal. Le style bohème, ajustable à tous les poignets.",
      ["4 bracelets à porter ensemble", "Cuir synthétique tressé et perles", "Taille ajustable"]),
    C("1005006174887371", "bracelet-oeil-tigre", "Bracelet en perles d'œil de tigre", S, 3.54, 4, ["lui", "elle", "petits"],
      "Un bracelet élastique en perles d'œil de tigre, aux reflets dorés et bruns. Une pierre réputée porte-bonheur, pour lui comme pour elle.",
      ["Perles d'œil de tigre", "Monté sur élastique", "Mixte"]),
    C("1005005970587158", "bracelet-cubain", "Bracelet maille cubaine en acier inoxydable", S, 2.16, 4, ["lui", "petits"],
      "Une maille cubaine en acier inoxydable, argentée, dorée ou noire, qui ne ternit pas. Le bijou homme indémodable.",
      ["Acier inoxydable", "Argenté, doré ou noir", "Fermoir sécurisé"]),
    C("1005007170150369", "chaine-acier-homme", "Chaîne en acier inoxydable", S, 1.72, 3, ["lui", "petits"],
      "Une chaîne fine en acier inoxydable, argentée, dorée ou noire, à porter seule ou avec un pendentif.",
      ["Acier inoxydable", "Plusieurs longueurs et coloris", "Résiste à l'eau"]),

    /* Ajout du 11 décembre 2026 (20 articles). Parfums Lattafa et Caravan : vendeurs européens sur AliExpress. */
    C("1005007974722627", "parfum-khamrah", "Eau de parfum Khamrah 100 ml", "Lattafa", 38.95, 2, ["elle", "lui", "premium"],
      "Le parfum oriental star de Lattafa : cannelle, dattes, praliné et vanille, chaud et enveloppant. Un flacon ambré de 100 ml dans son coffret, pour elle comme pour lui.",
      ["Eau de parfum 100 ml", "Notes de cannelle, datte, praliné et vanille", "Mixte", "Coffret d'origine"], { badge: "Coup de cœur", selection: true }),
    C("1005007543788090", "parfum-hayaati-gold", "Eau de parfum Hayaati Gold Elixir 100 ml", "Lattafa", 19.99, 2, ["elle", "lui"],
      "Un parfum doré, fruité et boisé, dans un flacon blanc et or de 100 ml. Une belle signature à petit prix.",
      ["Eau de parfum 100 ml", "Notes fruitées et boisées", "Mixte", "Coffret d'origine"]),
    C("1005010543919608", "parfum-ameerat-al-arab", "Eau de parfum Ameerat Al Arab 100 ml", "Asdaaf", 24.9, 3, ["elle"],
      "Un parfum féminin floral et gourmand, dans un flacon carré au bouchon doré. Plusieurs versions selon le stock : rose, rouge ou bleu.",
      ["Eau de parfum 100 ml", "Notes florales et gourmandes", "Coffret d'origine"]),
    C("1005008455922895", "parfum-caravan-homme", "Parfum homme Caravan n° 66 150 ml et 10 échantillons", "Caravan", 14.95, 2, ["lui"],
      "Un grand flacon de 150 ml au parfum boisé (pamplemousse, jasmin, bois de gaïac) et dix fioles d'autres fragrances Caravan pour varier les plaisirs.",
      ["Eau de parfum 150 ml", "10 fioles d'autres fragrances", "Notes boisées et agrumes"]),
    C("1005008456020516", "parfum-caravan-femme", "Parfum femme Caravan n° 45 150 ml et 10 échantillons", "Caravan", 29.95, 2, ["elle"],
      "Un flacon de 150 ml au parfum oriental (mandarine, gingembre, ambre) accompagné de dix fioles d'autres fragrances Caravan : de quoi trouver son parfum préféré.",
      ["Eau de parfum 150 ml", "10 fioles d'autres fragrances", "Notes orientales"]),
    C("1005010155320388", "parfums-solides-4", "Coffret de 4 parfums solides", S, 3.89, 3, ["elle", "petits"],
      "Quatre parfums solides en baume, floraux et fruités, dans de jolis boîtiers orange à glisser dans un sac. Pratiques en voyage, sans risque de fuite.",
      ["4 baumes parfumés", "Notes florales et fruitées", "Format de poche"]),
    C("1005007399395983", "coffret-tomi-bleu", "Coffret TOMI montre acier cadran bleu et accessoires", "TOMI", 23.03, 4, ["lui", "premium"],
      "Une montre en acier au cadran bleu, livrée dans un écrin TOMI avec ses accessoires. Le cadeau chic pour un homme qui aime les belles montres.",
      ["Montre à quartz, boîtier et bracelet acier", "Cadran bleu avec dateur", "Écrin cadeau TOMI et accessoires"]),
    C("1005006727703382", "montre-gousset", "Montre de gousset dorée à chaîne", S, 3.23, 4, ["lui", "petits"],
      "Une montre de poche dorée au couvercle ciselé, avec sa chaîne. Un cadeau original au charme rétro.",
      ["Mouvement à quartz", "Couvercle ciselé", "Chaîne fournie"]),
    C("1005011743211112", "porte-cartes-rfid-luxe", "Porte-cartes anti-RFID avec mousqueton", S, 5.39, 3, ["lui", "petits"],
      "Un porte-cartes fin et zippé, qui bloque la lecture sans contact des cartes bancaires, avec un mousqueton pour l'accrocher à ses clés.",
      ["Protection anti-RFID", "Fermeture zippée", "Mousqueton"]),
    C("1005007168852238", "bracelets-pierre-volcanique", "Lot de 4 bracelets en pierre de lave", S, 2.38, 3, ["lui", "petits"],
      "Quatre bracelets élastiques en perles de pierre de lave et d'onyx, à superposer pour un style sobre et masculin.",
      ["4 bracelets", "Pierre de lave et perles noires", "Élastiques"]),
    C("1005009717691395", "duo-montres-homme", "Lot de 2 montres homme acier", S, 7.44, 3, ["lui"],
      "Deux montres à bracelet acier, une argentée et une noire, au cadran chiffres romains. De quoi changer selon la tenue. Livrées sans boîte.",
      ["2 montres à quartz", "Bracelets en acier", "Compteurs décoratifs", "Livré sans boîte d'origine"]),
    C("1005006967283818", "boite-bijoux-double", "Boîte à bijoux à deux étages", S, 11.89, 4, ["elle"],
      "Une boîte à bijoux en simili cuir, à deux étages, avec des compartiments pour bagues, boucles d'oreilles et colliers. Le cadeau qui accompagne parfaitement un bijou.",
      ["2 étages de rangement", "Simili cuir et velours", "Plusieurs coloris"]),
    C("1005007792754109", "boite-bijoux-woodten", "Écrin à bijoux en velours", "WoodTen", 4.69, 3, ["elle", "petits"],
      "Un écrin en velours crème pour présenter une bague, un collier ou des boucles d'oreilles, comme en bijouterie.",
      ["Velours doux", "Format bague, collier ou boucles d'oreilles", "Fermeture aimantée"]),
    C("1005007097065447", "boite-bijoux-voyage", "Boîte à bijoux de voyage", S, 6.89, 3, ["elle", "petits"],
      "Une petite boîte à bijoux zippée, à emporter partout : ses compartiments gardent bagues, boucles et colliers bien rangés.",
      ["Format voyage", "Simili cuir et intérieur velours", "Plusieurs coloris"]),
    C("1005007505020101", "coffret-montre-coeur", "Parure 6 pièces : montre fleur et bracelets", S, 4.83, 3, ["elle", "enfants", "petits"],
      "Une montre au cadran étoilé et cinq bracelets assortis (cœur, feuille, infini). Livrée sans boîte : choisissez le coffret offert à la commande.",
      ["Montre à quartz", "5 bracelets assortis", "Plusieurs coloris", "Livré sans boîte d'origine"]),
    C("1005007822533405", "collier-coeur-gemmes", "Collier cœur et pierre scintillante", S, 4.24, 4, ["elle", "petits"],
      "Un cœur ajouré, serti de petits strass, avec une pierre centrale qui bouge et scintille à chaque mouvement.",
      ["Pendentif cœur serti", "Pierre centrale mobile", "Doré ou argenté"]),
    C("1005006574647654", "parure-pampilles", "Parure de soirée strass : collier, bracelet et boucles d'oreilles", S, 6.5, 3, ["elle"],
      "Une parure de soirée tout en strass : collier en V, bracelet et boucles d'oreilles à pampilles. Pour briller au réveillon.",
      ["Collier, bracelet et boucles d'oreilles", "Strass argentés", "Idéal pour les fêtes"]),
    C("1005007468466772", "collier-papillon", "Collier papillon à pampille de zircons", S, 2.51, 2, ["elle", "petits"],
      "Un petit papillon doré serti de zircons, prolongé d'une pampille. Délicat et lumineux.",
      ["Pendentif papillon serti", "Chaîne dorée", "Fermoir mousqueton"]),
    C("1005006728800392", "collier-etoile", "Collier planète et lune", S, 3.43, 3, ["elle", "enfants", "petits"],
      "Une planète bleue émaillée entourée d'un croissant de lune et d'étoiles serties. Pour les rêveuses et les passionnées d'astronomie.",
      ["Pendentif planète émaillée", "Acier titane doré", "Chaîne réglable"]),
    C("1005008332840728", "parure-perles", "Parure perles : collier et boucles d'oreilles", S, 2.66, 4, ["elle", "petits"],
      "Une perle nacrée sur une chaîne fine, et ses boucles d'oreilles assorties. Le classique élégant qui va avec tout.",
      ["Collier et boucles d'oreilles", "Perles d'imitation", "Doré ou argenté"])
  ];
  P.unshift(...COFFRETS);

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

  /* Packs cadeaux : plusieurs articles du catalogue réunis, moins chers qu'achetés séparément.
     Prix = somme des prix actuels des articles, moins la remise de js/config.js (rubrique `packs`),
     arrondi à ,90 € en dessous. Le prix barré est la somme de leurs prix habituels. */
  const REMISE_PACK = (CFG.packs && CFG.packs.remise) || 0.05;
  const parId = new Map(P.map((p) => [p.id, p]));
  const PACKS = [
    { id: "pack-elle-eclat", nom: "Pack Elle Éclat : parure cristal, collier cœur et parfum vanille", pour: ["elle"],
      contenu: ["parure-goutte-cristal", "collier-coeur-cristal", "parfum-ambre-vanille"],
      description: "Tout pour la faire briller le soir du réveillon : la parure collier et boucles d'oreilles gouttes de cristal, le collier cœur irisé et l'eau de parfum à la vanille." },
    { id: "pack-elle-precieuse", nom: "Pack Elle Précieuse : montre strass, collier opale et parfum", pour: ["elle"],
      contenu: ["parure-montre-doree", "collier-opale", "parfum-ambre-vanille"],
      description: "La montre dorée sertie de strass et sa parure cœur, un collier opale pour tous les jours et une eau de parfum vanillée : un vrai coffret de fête." },
    { id: "pack-lui-gentleman", nom: "Pack Lui Gentleman : coffret 5 pièces, parfum et bracelets cuir", pour: ["lui", "premium"],
      contenu: ["coffret-homme-5pieces", "parfum-whisky-homme", "bracelets-cuir-homme"],
      description: "Le coffret homme complet (montre, portefeuille, ceinture, lunettes, porte-clés), le parfum boisé Rich and Whisky et quatre bracelets en cuir tressé." },
    { id: "pack-lui-essentiel", nom: "Pack Lui Essentiel : ceinture et portefeuille, cologne et bracelet", pour: ["lui"],
      contenu: ["duo-ceinture-portefeuille", "parfum-homme-frais", "bracelet-oeil-tigre"],
      description: "La ceinture automatique et son portefeuille, une eau de Cologne de poche et un bracelet en œil de tigre : l'essentiel, à petit prix." },
    { id: "pack-duo-noel", nom: "Pack Duo : une montre pour lui, une parure pour elle", pour: ["lui", "elle"],
      contenu: ["coffret-tomi-minimal", "coffret-femme-6pieces"],
      description: "Un cadeau pour deux : la montre TOMI en écrin pour lui, la parure montre et bijoux pour elle." }
  ];
  const auNeufCentimes = (v) => { const e = Math.floor(v); return Math.round((v - e >= 0.9 ? e + 0.9 : e - 0.1) * 100) / 100; };
  const packs = [];
  PACKS.forEach((k) => {
    const articles = k.contenu.map((id) => parId.get(id));
    if (articles.some((a) => !a)) return;
    const somme = (f) => Math.round(articles.reduce((s, a) => s + f(a), 0) * 100) / 100;
    const ref = somme((a) => a.prixAvantPromo || a.prix);
    const prix = auNeufCentimes(somme((a) => a.prix) * (1 - REMISE_PACK));
    packs.push({
      id: k.id, nom: k.nom, marque: "Pack Givre", categorie: "coffrets", pack: k.contenu,
      prixFournisseur: somme((a) => a.prixFournisseur), prix, prixReference: ref, prixAvantPromo: ref, enPromo: true,
      remise: 1 - prix / ref,
      images: [`assets/images/products/${k.id}-1.webp`].concat(articles.map((a) => a.images[0])),
      coloris: null, variantes: null, statut: "disponible", stock: Math.min(...articles.map((a) => a.stock)),
      badge: null, sortie: articles.map((a) => a.sortie).sort().pop(), pour: k.pour, selection: true, coupDeCoeur: false,
      description: k.description + " Vous payez moins cher qu'en achetant chaque article séparément.",
      caracteristiques: articles.map((a) => "1 × " + a.nom),
      dateVerification: DATE, source: null
    });
  });
  P.unshift(...packs);
  P.forEach((p, i) => { p.ordre = i; });

  window.GIVRE_DATA = { categories: CATEGORIES, statuts: STATUTS, produits: P, promo: promoActive ? PROMO : null };
})();
