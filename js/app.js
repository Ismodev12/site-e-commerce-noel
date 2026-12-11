/* =========================================================
   Maison Givre · Socle commun à toutes les pages
   En-tête, pied de page, tiroir panier, recherche, aperçu produit,
   notifications, animations. Expose window.Givre.
   ========================================================= */
(function () {
  const CFG = window.GIVRE_CONFIG;
  const DATA = window.GIVRE_DATA;
  const Panier = window.Panier;
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Utilitaires ---------- */
  const fmt = new Intl.NumberFormat(CFG.locale, { style: "currency", currency: CFG.devise });
  const euro = (n) => fmt.format(n);
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const dateFr = (iso, opts) => new Date(iso).toLocaleDateString(CFG.locale, opts || { day: "numeric", month: "long", year: "numeric" });
  const normaliser = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const ICONES = {
    recherche: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    compte: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    sac: '<path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    menu: '<path d="M3 7h18M3 12h18M3 17h12"/>',
    fermer: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    moins: '<path d="M5 12h14"/>',
    fleche: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    gauche: '<path d="M15 6l-6 6 6 6"/>',
    droite: '<path d="M9 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    magasin: '<path d="M4 10v10h16V10M3 6l2-3h14l2 3v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M10 20v-5h4v5"/>',
    camion: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
    cadeau: '<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14"/><path d="M12 7c-1.5-3-5-3.5-5-1.2C7 7 9.5 7 12 7zM12 7c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7z"/>',
    bouclier: '<path d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    calendrier: '<rect x="4" y="5" width="16" height="16" rx="1"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    etoile: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="0.6"/>',
    pinterest: '<circle cx="12" cy="12" r="9"/><path d="M10.5 20l1.8-8.2M11 14.5c.6.7 1.4 1 2.3 1 2.3 0 3.7-2 3.7-4.4C17 8.4 15 6.5 12.3 6.5 9.2 6.5 7.3 8.7 7.3 11c0 1 .4 2 1.1 2.5"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.3 5 4.5"/>',
    facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.7c0-1 .3-1.7 1.8-1.7h1.8V3.2A24 24 0 0 0 15 3c-2.6 0-4.3 1.6-4.3 4.4v2.1H8V13h2.7v8"/>',
    poubelle: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8.5 19L4 20z"/><path d="M9 9.5c.3 2 2.3 4.2 4.5 4.8l1.2-1.1 1.8.8c-.2 1-1 1.8-2 1.8C11 15.8 8 12.8 8 9.3c0-1 .8-1.8 1.8-2l.8 1.8-1.1 1.2"/>'
  };
  const ICONE_PAUSE = '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';
  const ICONE_LECTURE = '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  const icone = (nom, classe) =>
    '<svg class="icone ' + (classe || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONES[nom] || "") + "</svg>";

  /* Logo officiel « Givre, Maison des Cadeaux » (image détourée). grand = version haute définition. */
  const logo = (grand) =>
    '<img class="logo__image' + (grand ? " logo__image--grand" : "") + '" src="assets/images/branding/' + (grand ? "logo-givre.webp" : "logo-givre-sm.webp") +
    '" alt="" width="' + (grand ? 900 : 420) + '" height="' + (grand ? 427 : 199) + '" decoding="async">';

  /* Logos des moyens de paiement (assets/images/paiement/). */
  const logosPaiement = (classe) =>
    '<ul class="logos-paiement ' + (classe || "") + '" aria-label="Moyens de paiement acceptés">' +
    CFG.paiementsEnvisages.map((m) => '<li><img src="assets/images/paiement/' + esc(m.logo) + '.svg" alt="' + esc(m.nom) + '" width="48" height="32" loading="lazy"></li>').join("") +
    "</ul>";

  const parId = new Map(DATA.produits.map((p) => [p.id, p]));
  const categorie = (id) => DATA.categories.find((c) => c.id === id);
  const statut = (p) => DATA.statuts[p.statut];
  const achetable = (p) => statut(p).achetable && p.stock > 0;

  function badgeHtml(p) {
    if (!achetable(p)) return '<span class="badge badge--indispo">Indisponible</span>';
    if (!p.badge) return "";
    const cls = { "Tendance 2026": "badge--tendance", "Dernières pièces": "badge--alerte", "Coup de cœur": "badge--coeur" }[p.badge] || "";
    return '<span class="badge ' + cls + '">' + esc(p.badge) + "</span>";
  }

  /* Pastille de remise, coin haut droit de la photo. */
  function promoHtml(p) {
    if (!p.enPromo || !achetable(p)) return "";
    // Les packs ont leur propre remise ; les autres produits suivent la promo de la boutique.
    const taux = Math.round((p.remise != null ? p.remise : DATA.promo ? DATA.promo.taux : 0) * 100);
    if (!taux) return "";
    return '<span class="badge-promo" aria-label="Remise de ' + taux + ' %">-' + taux + " %</span>";
  }

  function prixHtml(p) {
    const ref = p.prixReference && p.prixReference > p.prix
      ? '<s class="prix__ref" title="Prix de référence">' + euro(p.prixReference) + "</s>"
      : "";
    return '<div class="prix"><span class="prix__actuel">' + euro(p.prix) + "</span>" + ref + "</div>";
  }

  function statutHtml(p) {
    return '<span class="statut statut--' + p.statut + '">' + esc(statut(p).label) + "</span>";
  }

  /* ---------- Carte produit ---------- */
  function carte(p) {
    const alt = p.images[1];
    const url = "produit.html?id=" + encodeURIComponent(p.id);
    const bouton = achetable(p)
      ? '<button class="carte__ajout" type="button" data-ajout="' + esc(p.id) + '">' + icone("sac") + "<span>" + (p.variantes ? "Choisir" : "Ajouter au panier") + "</span></button>"
      : '<button class="carte__ajout" type="button" disabled>Indisponible</button>';
    return (
      '<article class="carte' + (alt ? " has-alt" : "") + '">' +
      '<a class="carte__media" href="' + url + '" aria-label="' + esc(p.marque + " " + p.nom) + '">' +
      badgeHtml(p) + promoHtml(p) +
      '<img class="carte__principale" src="' + esc(p.images[0]) + '" alt="' + esc(p.marque + " " + p.nom) + '" loading="lazy" decoding="async" width="800" height="1000">' +
      (alt ? '<img class="carte__alt" src="' + esc(alt) + '" alt="" loading="lazy" decoding="async" width="800" height="1000">' : "") +
      "</a>" +
      '<button class="carte__apercu" type="button" data-apercu="' + esc(p.id) + '">Aperçu rapide</button>' +
      '<div class="carte__corps">' +
      '<span class="carte__marque">' + esc(p.marque) + "</span>" +
      '<h3 class="carte__nom"><a href="' + url + '">' + esc(p.nom) + "</a></h3>" +
      '<div class="carte__pied">' + prixHtml(p) + statutHtml(p) + "</div>" +
      bouton +
      "</div></article>"
    );
  }

  /* ---------- Fiche (page produit et aperçu) ---------- */
  function fiche(p, mode) {
    const enPage = mode === "page";
    const imgs = p.images;
    const vignettes = imgs
      .map((src, i) => '<button class="galerie__vignette" type="button" data-index="' + i + '" aria-label="Voir la photo ' + (i + 1) + '" aria-current="' + (i === 0) + '"><img src="' + esc(src) + '" alt="" loading="lazy"></button>')
      .join("");
    const variantes = p.variantes
      ? '<div class="fiche__option"><span class="libelle" id="lbl-var-' + esc(p.id) + '">' + esc(p.variantes.label) + '</span><div class="tailles" role="group" aria-labelledby="lbl-var-' + esc(p.id) + '">' +
        p.variantes.options.map((o) => '<button type="button" data-variante="' + esc(o) + '" aria-pressed="false">' + esc(o) + "</button>").join("") +
        "</div></div>"
      : "";
    const coloris = p.coloris ? '<p class="fiche__meta"><span><strong>Coloris / version :</strong> ' + esc(p.coloris) + "</span></p>" : "";
    let alerte = "";
    if (!achetable(p)) alerte = '<p class="fiche__alerte fiche__alerte--indispo">' + esc(p.messageClient || "Ce produit n'est pas disponible à la commande pour le moment.") + "</p>";
    else if (p.statut === "differe") alerte = '<p class="fiche__alerte">' + esc(p.messageClient || "Expédition différée.") + "</p>";
    else if (p.stock <= 2) alerte = '<p class="fiche__alerte">Plus que ' + p.stock + " exemplaire" + (p.stock > 1 ? "s" : "") + " en stock dans notre sélection.</p>";

    const achat = achetable(p)
      ? '<div class="fiche__achat">' +
        '<div class="quantite" data-qte-fiche><button type="button" data-qte="-1" aria-label="Diminuer la quantité">' + icone("moins") + '</button>' +
        '<input type="number" inputmode="numeric" min="1" max="' + p.stock + '" value="1" aria-label="Quantité">' +
        '<button type="button" data-qte="1" aria-label="Augmenter la quantité">' + icone("plus") + "</button></div>" +
        '<button class="btn" type="button" data-ajout-fiche="' + esc(p.id) + '">' + icone("sac") + "Ajouter au panier</button></div>" +
        '<p class="fiche__erreur" role="alert" aria-live="polite"></p>'
      : '<div class="fiche__achat"><a class="btn btn--ligne" href="boutique.html?cat=' + esc(p.categorie) + '">Voir d\'autres idées ' + esc(categorie(p.categorie).nom) + "</a></div>";

    const livraison = CFG.livraison;
    const info =
      '<div class="accordeon">' +
      '<details' + (enPage ? " open" : "") + "><summary>Caractéristiques</summary><div class=\"contenu\"><ul class=\"liste-points\">" +
      p.caracteristiques.map((c) => "<li>" + esc(c) + "</li>").join("") + "</ul></div></details>" +
      "<details><summary>Livraison</summary><div class=\"contenu\"><p>Livraison standard " + euro(livraison.standard) +
      (livraison.seuilGratuit != null ? ", offerte dès " + euro(livraison.seuilGratuit) + " d'achat" : "") + ". Délai indicatif : " + esc(livraison.delai) +
      ".</p></div></details>" +
"</div>";

    return (
      '<div class="galerie' + (imgs.length < 2 ? " galerie--seule" : "") + '" data-galerie>' +
      '<div class="galerie__vignettes">' + vignettes + "</div>" +
      '<div class="galerie__principale">' + badgeHtml(p) + promoHtml(p) +
      '<img src="' + esc(imgs[0]) + '" alt="' + esc(p.marque + " " + p.nom) + '" data-galerie-img width="1000" height="1000">' +
      '<button class="galerie__nav galerie__nav--prec" type="button" data-galerie-pas="-1" aria-label="Photo précédente">' + icone("gauche") + "</button>" +
      '<button class="galerie__nav galerie__nav--suiv" type="button" data-galerie-pas="1" aria-label="Photo suivante">' + icone("droite") + "</button>" +
      "</div></div>" +
      '<div class="fiche__infos">' +
      '<span class="fiche__marque">' + esc(p.marque) + " · " + esc(categorie(p.categorie).nom) + "</span>" +
      (enPage ? '<h1 class="fiche__nom">' : '<h2 class="fiche__nom" id="apercu-titre">') + esc(p.nom) + (enPage ? "</h1>" : "</h2>") +
      '<div class="fiche__prix">' + prixHtml(p) + "<small>TTC</small>" + statutHtml(p) + "</div>" +
      '<p class="fiche__desc">' + esc(p.description) + "</p>" +
      coloris + variantes + alerte + achat + info +
      (enPage ? "" : '<a class="lien-fleche" href="produit.html?id=' + esc(p.id) + '">Voir la fiche complète ' + icone("fleche") + "</a>") +
      "</div>"
    );
  }

  function activerFiche(racine, p) {
    // Galerie
    const img = $("[data-galerie-img]", racine);
    let index = 0;
    // Changement immédiat : la nouvelle photo s'affiche tout de suite, avec un fondu court qui démarre sans attente.
    const aller = (i) => {
      if (!img) return;
      index = (i + p.images.length) % p.images.length;
      img.src = p.images[index];
      if (!reduit && img.animate) img.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
      $$(".galerie__vignette", racine).forEach((v, k) => v.setAttribute("aria-current", String(k === index)));
    };
    $$(".galerie__vignette", racine).forEach((v) => v.addEventListener("click", () => aller(Number(v.dataset.index))));
    $$("[data-galerie-pas]", racine).forEach((b) => b.addEventListener("click", () => aller(index + Number(b.dataset.galeriePas))));

    // Glisser la photo au doigt : elle suit 1:1, puis passe à la suivante si le geste (projeté) va assez loin.
    const principale = $(".galerie__principale", racine);
    if (img && principale && p.images.length > 1) {
      img.draggable = false;
      let dep = null, actif = false, hist = [], pid = null;
      principale.addEventListener("pointerdown", (e) => {
        if (e.button > 0 || e.target.closest("button")) return;
        dep = { x: e.clientX, y: e.clientY }; actif = false; pid = e.pointerId; hist = [{ t: e.timeStamp, d: 0 }];
      });
      principale.addEventListener("pointermove", (e) => {
        if (!dep || e.pointerId !== pid) return;
        const dx = e.clientX - dep.x, dy = e.clientY - dep.y;
        if (!actif) {
          if (Math.abs(dx) < 10) return;
          if (Math.abs(dx) < Math.abs(dy)) { dep = null; return; }
          actif = true;
          try { principale.setPointerCapture(e.pointerId); } catch (_) { /* pointeur déjà relâché */ }
          img.style.transition = "none";
        }
        img.style.transform = "translateX(" + dx + "px)";
        hist.push({ t: e.timeStamp, d: dx });
        if (hist.length > 6) hist.shift();
      });
      const finGalerie = (e) => {
        if (!dep || e.pointerId !== pid) return;
        const etait = actif; dep = null; actif = false;
        if (!etait) return;
        const a = hist[0], b = hist[hist.length - 1];
        const v = b.t > a.t ? ((b.d - a.d) / (b.t - a.t)) * 1000 : 0;
        const projete = b.d + projeter(v, 0.99);
        img.style.transition = "transform 0.3s cubic-bezier(0.22, 0.61, 0.36, 1)";
        img.style.transform = "";
        if (Math.abs(projete) > principale.offsetWidth * 0.25) aller(index + (projete < 0 ? 1 : -1));
        bloquerClicSuivant(principale);
      };
      principale.addEventListener("pointerup", finGalerie);
      principale.addEventListener("pointercancel", finGalerie);
    }

    // Variantes
    let variante = null;
    $$("[data-variante]", racine).forEach((b) =>
      b.addEventListener("click", () => {
        variante = b.dataset.variante;
        $$("[data-variante]", racine).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const err = $(".fiche__erreur", racine);
        if (err) err.textContent = "";
      })
    );

    // Quantité
    const zone = $("[data-qte-fiche]", racine);
    const champ = zone ? $("input", zone) : null;
    const bornes = () => Math.max(1, Panier.restant(p.id));
    const majBoutons = () => {
      if (!zone) return;
      const v = Number(champ.value);
      $('[data-qte="-1"]', zone).disabled = v <= 1;
      $('[data-qte="1"]', zone).disabled = v >= bornes();
    };
    if (zone) {
      $$("[data-qte]", zone).forEach((b) =>
        b.addEventListener("click", () => {
          champ.value = Math.min(bornes(), Math.max(1, Number(champ.value) + Number(b.dataset.qte)));
          majBoutons();
        })
      );
      champ.addEventListener("change", () => {
        champ.value = Math.min(bornes(), Math.max(1, Math.floor(Number(champ.value) || 1)));
        majBoutons();
      });
      majBoutons();
    }

    // Ajout
    const bouton = $("[data-ajout-fiche]", racine);
    if (bouton) {
      bouton.addEventListener("click", () => {
        const err = $(".fiche__erreur", racine);
        const res = Panier.ajouter(p.id, champ ? champ.value : 1, variante);
        if (!res.ok) {
          if (err) err.textContent = res.message;
          return;
        }
        if (err) err.textContent = res.message || "";
        envol(img || bouton, p.images[0]);
        notifier(p, res.ajoute, variante);
        bouton.innerHTML = icone("check") + "Ajouté";
        setTimeout(() => (bouton.innerHTML = icone("sac") + "Ajouter au panier"), 1800);
        if (champ) {
          champ.value = 1;
          majBoutons();
        }
      });
    }
  }

  /* ---------- En-tête, menu, pied de page ---------- */
  function annonce() {
    const l = CFG.livraison;
    const msgs = [
      ...(DATA.promo ? [DATA.promo.libelle] : []),
      ...(CFG.coffrets && CFG.coffrets.length ? ["Coffret cadeau personnalisé offert avec chaque commande"] : []),
      "La magie de Noël commence ici",
      l.seuilGratuit != null ? "Livraison offerte dès " + euro(l.seuilGratuit) + " d'achat" : "Livraison standard " + euro(l.standard),
      ...(l.relais && l.relais.actif ? ["Point relais " + l.relais.reseau + " à " + euro(l.relais.prix) + (l.relais.seuilGratuit != null ? ", offert dès " + euro(l.relais.seuilGratuit) : "")] : []),
      "Des idées cadeaux pour tous les budgets"
    ];
    return '<div class="annonce" role="region" aria-label="Annonces"><div class="annonce__piste">' +
      msgs.map((m, i) => '<p class="annonce__msg' + (i === 0 ? " is-active" : "") + '">' + esc(m) + "</p>").join("") + "</div>" +
      '<button class="annonce__pause" type="button" data-annonce-pause aria-pressed="false" aria-label="Mettre en pause le défilement des annonces">' + ICONE_PAUSE + "</button></div>";
  }

  function lienNav(href, texte, page) {
    const actif = document.body.dataset.page === page ? ' aria-current="page"' : "";
    return '<li class="nav__item"><a class="nav__lien" href="' + href + '"' + actif + ">" + texte + "</a></li>";
  }

  function compteParCat(id) {
    return DATA.produits.filter((p) => p.categorie === id).length;
  }

  function entete() {
    const cats = DATA.categories
      .map((c) => '<li><a href="boutique.html?cat=' + c.id + '">' + esc(c.nom) + "<small>" + esc(c.accroche) + "</small></a></li>")
      .join("");
    return (
      annonce() +
      '<header class="header" id="haut">' +
      '<div class="conteneur header__inner">' +
      '<button class="action burger" type="button" aria-label="Ouvrir le menu" aria-controls="menu-mobile" aria-expanded="false" data-menu-ouvrir>' + icone("menu") + "</button>" +
      '<a class="logo" href="index.html" aria-label="' + esc(CFG.boutique.nom) + ', accueil">' + logo() + "</a>" +
      '<nav class="nav" aria-label="Navigation principale"><ul class="nav__liste">' +
      lienNav("index.html", "Accueil", "accueil") +
      lienNav("boutique.html", "Boutique", "boutique") +
      '<li class="nav__item" data-mega><button class="nav__lien" type="button" aria-expanded="false" aria-controls="mega-cats">Nos catégories' + icone("chevron") + "</button>" +
      '<div class="mega" id="mega-cats"><ul class="mega__liste">' + cats + "</ul>" +
      '<a class="mega__visuel" href="boutique.html"><img src="assets/images/banners/lumieres.webp" alt="" loading="lazy"><span>Toute la sélection, ' + DATA.produits.length + " idées</span></a></div></li>" +
      lienNav("index.html#idees-cadeaux", "Idées cadeaux", "idees") +
      lienNav("boutique.html?selection=coups-de-coeur", "Coups de cœur", "coeurs") +
      "</ul></nav>" +
      '<div class="actions">' +
      '<button class="action" type="button" aria-label="Rechercher" aria-expanded="false" aria-controls="recherche" data-recherche-ouvrir>' + icone("recherche") + "</button>" +
      '<span class="action action--compte" role="img" aria-label="Espace client" title="Espace client">' + icone("compte") + "</span>" +
      '<button class="action" type="button" aria-label="Ouvrir le panier" data-panier-ouvrir>' + icone("sac") + '<span class="compteur" data-compteur aria-hidden="true">0</span></button>' +
      "</div></div>" +
      '<div class="recherche" id="recherche" role="search">' +
      '<div class="conteneur"><form class="recherche__form" action="boutique.html" method="get">' + icone("recherche") +
      '<label class="sr-only" for="q-global">Rechercher un produit</label>' +
      '<input id="q-global" name="q" type="search" placeholder="Un cadeau, une marque, une envie…" autocomplete="off">' +
      '<button class="fermer" type="button" aria-label="Fermer la recherche" data-recherche-fermer>' + icone("fermer") + "</button></form>" +
      '<div data-recherche-resultats></div></div></div>' +
      "</header>"
    );
  }

  function menuMobile() {
    const cats = DATA.categories.map((c) => '<a href="boutique.html?cat=' + c.id + '">' + esc(c.nom) + "</a>").join("");
    return (
      '<div class="menu-mobile" id="menu-mobile" aria-hidden="true">' +
      '<div class="menu-mobile__voile" data-menu-fermer></div>' +
      '<div class="menu-mobile__panneau" role="dialog" aria-modal="true" aria-label="Menu">' +
      '<div class="menu-mobile__tete"><span class="logo" role="img" aria-label="' + esc(CFG.boutique.nom) + '">' + logo() + "</span>" +
      '<button class="fermer" type="button" aria-label="Fermer le menu" data-menu-fermer>' + icone("fermer") + "</button></div>" +
      "<nav aria-label=\"Navigation mobile\">" +
      '<a class="menu-mobile__lien" href="index.html">Accueil ' + icone("fleche") + "</a>" +
      '<a class="menu-mobile__lien" href="boutique.html">Boutique ' + icone("fleche") + "</a>" +
      '<span class="menu-mobile__lien">Nos catégories</span><div class="menu-mobile__sous">' + cats + "</div>" +
      '<a class="menu-mobile__lien" href="index.html#idees-cadeaux">Idées cadeaux ' + icone("fleche") + "</a>" +
      '<a class="menu-mobile__lien" href="boutique.html?selection=coups-de-coeur">Coups de cœur ' + icone("fleche") + "</a>" +
      '<a class="menu-mobile__lien" href="panier.html">Mon panier ' + icone("fleche") + "</a>" +
      '<a class="menu-mobile__lien" href="commandes.html">Mes commandes' + icone("fleche") + "</a>" +
      "</nav>" +
      '<div class="menu-mobile__pied">' + (CFG.livraison.seuilGratuit != null ? "Livraison offerte dès " + euro(CFG.livraison.seuilGratuit) + " d'achat." : "") +
      (CFG.boutique.email ? " " + esc(CFG.boutique.email) : "") + "</div>" +
      "</div></div>"
    );
  }

  function pied() {
    // Seuls les réseaux et coordonnées renseignés dans js/config.js sont affichés.
    const r = CFG.boutique.reseaux || {};
    const res = [["instagram", "Instagram"], ["pinterest", "Pinterest"], ["tiktok", "TikTok"], ["facebook", "Facebook"]]
      .filter(([k]) => r[k] && r[k] !== "#")
      .map(([k, n]) => '<a href="' + esc(r[k]) + '" aria-label="' + n + '" target="_blank" rel="noopener">' + icone(k) + "</a>")
      .join("");
    const b = CFG.boutique;
    const tel = b.telephone ? '<p><a href="tel:' + esc(b.telephone.replace(/[^\d+]/g, "")) + '">' + esc(b.telephone) + "</a></p>" : "";
    const contact = (b.email ? '<p><a href="mailto:' + esc(b.email) + '">' + esc(b.email) + "</a></p>" : "") + tel + (b.adresse ? "<p>" + esc(b.adresse) + "</p>" : "");
    const cats = DATA.categories.slice(0, 9).map((c) => '<li><a href="boutique.html?cat=' + c.id + '">' + esc(c.nom) + "</a></li>").join("");
    return (
      '<footer class="footer"><div class="conteneur">' +
      '<div class="footer__grille">' +
      '<div class="footer__marque"><a class="logo" href="index.html" aria-label="' + esc(CFG.boutique.nom) + ', accueil">' + logo(true) + "</a>" +
      "<p>Une sélection resserrée de " + DATA.produits.length + " cadeaux utiles et malins pour Noël 2026, à petits prix.</p>" +
      (res ? '<div class="reseaux">' + res + "</div>" : "") + "</div>" +
      '<div><h3>Navigation</h3><ul><li><a href="index.html">Accueil</a></li><li><a href="boutique.html">Boutique</a></li><li><a href="index.html#idees-cadeaux">Idées cadeaux</a></li><li><a href="boutique.html?selection=coups-de-coeur">Coups de cœur</a></li><li><a href="panier.html">Panier</a></li><li><a href="commandes.html">Mes commandes</a></li></ul></div>' +
      "<div><h3>Catégories</h3><ul>" + cats + "</ul></div>" +
      '<div><h3>Informations</h3><ul><li><a href="boutique.html?filtre=petits-prix">Petits prix</a></li><li><a href="boutique.html?pour=premium">Cadeaux plaisir</a></li><li><a href="index.html#livraison">Livraison</a></li><li><a href="commandes.html">Suivi de commande</a></li></ul></div>' +
      '<div class="footer__contact">' + (contact ? "<h3>Contact</h3>" + contact : "") +
      "<h3" + (contact ? ' style="margin-top:22px"' : "") + ">Paiements acceptés</h3>" + logosPaiement() + "</div>" +
      "</div>" +
      '<div class="footer__bas"><span>© 2026 ' + esc(CFG.boutique.nom) + ". Tous droits réservés.</span></div>" +
      "</div></footer>"
    );
  }

  function tiroir() {
    return (
      '<div class="tiroir" id="tiroir" aria-hidden="true">' +
      '<div class="tiroir__voile" data-panier-fermer></div>' +
      '<aside class="tiroir__panneau" role="dialog" aria-modal="true" aria-labelledby="tiroir-titre">' +
      '<div class="tiroir__tete"><h2 id="tiroir-titre">Votre panier <span data-tiroir-nb></span></h2>' +
      '<button class="fermer" type="button" aria-label="Fermer le panier" data-panier-fermer>' + icone("fermer") + "</button></div>" +
      '<div class="tiroir__corps" data-tiroir-corps></div>' +
      '<div class="tiroir__pied" data-tiroir-pied></div>' +
      "</aside></div>" +
      '<div class="modale" id="apercu" aria-hidden="true"><div class="modale__voile" data-apercu-fermer></div>' +
      '<div class="modale__boite" role="dialog" aria-modal="true" aria-labelledby="apercu-titre"><div class="modale__poignee" aria-hidden="true"><span></span></div><button class="fermer modale__fermer" type="button" aria-label="Fermer l\'aperçu" data-apercu-fermer>' + icone("fermer") + '</button><div class="apercu" data-apercu-contenu></div></div></div>' +
      '<div class="toasts" aria-live="polite" aria-atomic="false"></div>'
    );
  }

  /* ---------- Lignes du panier (partagé tiroir / page panier) ---------- */
  function ligneHtml(l) {
    const p = l.produit;
    const url = "produit.html?id=" + encodeURIComponent(p.id);
    const max = !Panier.peutAugmenter(l.cle);
    return (
      '<div class="ligne" data-cle="' + esc(l.cle) + '">' +
      '<a class="ligne__media" href="' + url + '"><img src="' + esc(p.images[0]) + '" alt="' + esc(p.nom) + '" loading="lazy"></a>' +
      '<div class="ligne__infos"><div class="ligne__haut"><a class="ligne__nom" href="' + url + '">' + esc(p.nom) + '</a><strong>' + euro(p.prix * l.qte) + "</strong></div>" +
      '<span class="ligne__meta">' + esc(p.marque) + (l.variante ? " · " + esc(p.variantes.label.replace(/ \(.*\)/, "")) + " " + esc(l.variante) : "") + " · " + euro(p.prix) + " l'unité</span>" +
      (max ? '<span class="ligne__alerte">Quantité maximale disponible atteinte (' + p.stock + ")</span>" : "") +
      '<div class="ligne__bas"><div class="quantite">' +
      '<button type="button" data-moins aria-label="Diminuer la quantité de ' + esc(p.nom) + '">' + icone("moins") + "</button>" +
      '<output aria-live="polite">' + l.qte + "</output>" +
      '<button type="button" data-plus aria-label="Augmenter la quantité de ' + esc(p.nom) + '"' + (max ? " disabled" : "") + ">" + icone("plus") + "</button></div>" +
      '<button class="ligne__retirer" type="button" data-retirer>Retirer</button></div></div></div>'
    );
  }

  function jaugeHtml(t) {
    if (t.seuil == null) return "";
    const pct = Math.min(100, Math.round((t.sousTotal / t.seuil) * 100));
    const texte = t.livraisonOfferte
      ? "<strong>La livraison vous est offerte.</strong>"
      : "Plus que <strong>" + euro(t.resteAvantGratuit) + "</strong> pour profiter de la livraison offerte.";
    return '<div class="livraison-jauge">' + texte + '<div class="jauge"><span style="width:' + pct + '%"></span></div></div>';
  }

  function totauxHtml(t) {
    return (
      '<div class="totaux"><div><span>Sous-total</span><span>' + euro(t.sousTotal) + "</span></div>" +
      "<div><span>" + (t.mode === "relais" ? "Point relais" : "Livraison") + "</span><span" + (t.livraisonOfferte ? ' class="offert">Offerte' : ">" + euro(t.livraison)) + "</span></div>" +
      '<div class="total"><span>Total TTC</span><span>' + euro(t.total) + "</span></div></div>"
    );
  }

  function videHtml(texteBouton) {
    return '<div class="vide">' + icone("cadeau") + "<h3>Votre panier est vide</h3><p>Parcourez la sélection : il reste de très belles idées à glisser sous le sapin.</p>" +
      '<a class="btn" href="boutique.html">' + (texteBouton || "Découvrir la boutique") + "</a></div>";
  }

  function actionsLignes(racine) {
    racine.addEventListener("click", (e) => {
      const ligne = e.target.closest("[data-cle]");
      if (!ligne) return;
      const cle = ligne.dataset.cle;
      if (e.target.closest("[data-plus]")) Panier.plus(cle);
      else if (e.target.closest("[data-moins]")) Panier.moins(cle);
      else if (e.target.closest("[data-retirer]")) Panier.retirer(cle);
    });
  }

  function rendreTiroir() {
    const corps = $("[data-tiroir-corps]");
    const piedT = $("[data-tiroir-pied]");
    if (!corps) return;
    const lignes = Panier.lignes();
    const nb = Panier.nombre();
    $("[data-tiroir-nb]").textContent = nb ? "(" + nb + ")" : "";
    if (!lignes.length) {
      corps.innerHTML = videHtml();
      piedT.innerHTML = "";
      piedT.hidden = true;
      return;
    }
    const t = Panier.totaux();
    corps.innerHTML = jaugeHtml(t) + lignes.map(ligneHtml).join("");
    piedT.hidden = false;
    piedT.innerHTML = totauxHtml(t) +
      '<a class="btn btn--plein" href="checkout.html">Passer la commande ' + icone("fleche") + "</a>" +
      '<a class="btn btn--ligne btn--plein" href="panier.html">Voir le panier</a>';
  }

  function majCompteur(bump) {
    const nb = Panier.nombre();
    $$("[data-compteur]").forEach((c) => {
      c.textContent = nb > 99 ? "99+" : nb;
      c.classList.toggle("is-visible", nb > 0);
      if (bump && !reduit) {
        c.classList.remove("is-bump");
        void c.offsetWidth;
        c.classList.add("is-bump");
      }
    });
    const b = $("[data-panier-ouvrir]");
    if (b) b.setAttribute("aria-label", "Ouvrir le panier, " + nb + " article" + (nb > 1 ? "s" : ""));
  }

  /* ---------- Gestes (principes Apple : suivi 1:1, élan projeté, résistance aux bords) ---------- */
  // Fonction de projection d'Apple (Designing Fluid Interfaces) : où l'élan mènerait l'élément.
  function projeter(vitesse, deceleration) {
    const d = deceleration || 0.998;
    return ((vitesse / 1000) * d) / (1 - d);
  }
  // Résistance progressive quand on tire dans le mauvais sens.
  function elastique(depassement, dimension, c) {
    c = c || 0.55;
    return (depassement * dimension * c) / (dimension + c * Math.abs(depassement));
  }
  // Empêche le « click » déclenché par la fin d'un glisser.
  function bloquerClicSuivant(el) {
    const stop = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
    el.addEventListener("click", stop, true);
    setTimeout(() => el.removeEventListener("click", stop, true), 0);
  }

  /* Glisser pour fermer un panneau. sens : 1 = ferme vers la droite, -1 = vers la gauche, "bas" = vers le bas.
     Le panneau suit le doigt, le voile s'éclaircit en même temps, puis on ferme si la position
     projetée dépasse 40 % de sa taille ; sinon il revient en place depuis sa position actuelle. */
  function glisserPourFermer(panneau, o) {
    const axeY = o.sens === "bas";
    const signe = axeY ? 1 : o.sens;
    let dep = null, actif = false, hist = [], taille = 0, pid = null;
    panneau.addEventListener("pointerdown", (e) => {
      if (!o.estOuvert() || e.button > 0) return;
      if (e.target.closest("input, select, textarea, .galerie__principale")) return;
      if (o.zone && !e.target.closest(o.zone)) return;
      dep = { x: e.clientX, y: e.clientY }; actif = false; pid = e.pointerId;
      hist = [{ t: e.timeStamp, d: 0 }];
      taille = axeY ? panneau.offsetHeight : panneau.offsetWidth;
    });
    panneau.addEventListener("pointermove", (e) => {
      if (!dep || e.pointerId !== pid) return;
      const dx = e.clientX - dep.x, dy = e.clientY - dep.y;
      const principal = axeY ? dy : dx, autre = axeY ? dx : dy;
      if (!actif) {
        if (Math.abs(principal) < 10) return;
        if (Math.abs(principal) < Math.abs(autre)) { dep = null; return; }
        actif = true;
        try { panneau.setPointerCapture(e.pointerId); } catch (_) { /* pointeur déjà relâché */ }
        panneau.style.transition = "none";
        if (o.voile) o.voile.style.transition = "none";
      }
      const d = principal * signe;
      const affiche = d >= 0 ? d : elastique(d, taille);
      panneau.style.transform = axeY ? "translateY(" + affiche + "px)" : "translateX(" + affiche * signe + "px)";
      if (o.voile) o.voile.style.opacity = String(Math.max(0, 1 - Math.max(0, d) / taille));
      hist.push({ t: e.timeStamp, d });
      if (hist.length > 6) hist.shift();
    });
    const fin = (e) => {
      if (!dep || e.pointerId !== pid) return;
      const etait = actif; dep = null; actif = false;
      if (!etait) return;
      const a = hist[0], b = hist[hist.length - 1];
      const v = b.t > a.t ? ((b.d - a.d) / (b.t - a.t)) * 1000 : 0;
      const projete = b.d + projeter(v);
      // On rend la main au CSS : la transition repart de la position actuelle du panneau.
      panneau.style.transition = "";
      panneau.style.transform = "";
      if (o.voile) { o.voile.style.transition = ""; o.voile.style.opacity = ""; }
      if (projete > taille * 0.4) o.fermer();
      bloquerClicSuivant(panneau);
    };
    panneau.addEventListener("pointerup", fin);
    panneau.addEventListener("pointercancel", fin);
  }

  /* ---------- Panneaux (ouverture, fermeture, focus) ---------- */
  let dernierFocus = null;
  function ouvrir(el, focusSel) {
    dernierFocus = document.activeElement;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    const cible = focusSel ? $(focusSel, el) : $("button, a, input", el);
    if (cible) setTimeout(() => cible.focus(), 60);
  }
  function fermer(el) {
    if (!el || !el.classList.contains("is-open")) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    if (!$(".tiroir.is-open, .modale.is-open, .menu-mobile.is-open, .filtres.is-open")) document.body.classList.remove("no-scroll");
    if (dernierFocus && dernierFocus.focus) dernierFocus.focus();
  }
  function pieger(e, el) {
    if (e.key !== "Tab" || !el.classList.contains("is-open")) return;
    const f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', el).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const premier = f[0], dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  }

  const ouvrirPanier = () => { rendreTiroir(); ouvrir($("#tiroir"), ".fermer"); };

  /* L'aperçu naît de la carte cliquée (ordinateur) ou monte depuis le bas de l'écran (mobile). */
  function ouvrirApercu(id, declencheur) {
    const p = parId.get(id);
    if (!p) return;
    const zone = $("[data-apercu-contenu]");
    const boite = $(".modale__boite");
    zone.innerHTML = fiche(p, "apercu");
    activerFiche(zone, p);
    boite.scrollTop = 0;
    if (declencheur && window.matchMedia("(min-width: 601px)").matches) {
      const r = (declencheur.closest(".carte") || declencheur).getBoundingClientRect();
      const largeur = Math.min(1040, window.innerWidth - 32);
      const hauteur = Math.min(boite.scrollHeight, window.innerHeight - 32);
      const gauche = (window.innerWidth - largeur) / 2;
      const haut = (window.innerHeight - hauteur) / 2;
      boite.style.transformOrigin = Math.round(r.left + r.width / 2 - gauche) + "px " + Math.round(r.top + r.height / 2 - haut) + "px";
    } else {
      boite.style.transformOrigin = "";
    }
    ouvrir($("#apercu"), ".modale__fermer");
  }

  /* ---------- Notifications ---------- */
  function toast(html, classe, duree) {
    const zone = $(".toasts");
    if (!zone) return;
    const t = document.createElement("div");
    t.className = "toast " + (classe || "");
    t.innerHTML = html;
    zone.appendChild(t);
    // Au-delà de 3, la plus ancienne sort avec son animation habituelle au lieu de disparaître d'un coup.
    const vivants = Array.from(zone.children).filter((c) => !c.classList.contains("is-out"));
    if (vivants.length > 3) {
      const ancien = vivants[0];
      ancien.classList.add("is-out");
      setTimeout(() => ancien.remove(), 400);
    }
    setTimeout(() => {
      t.classList.add("is-out");
      setTimeout(() => t.remove(), 400);
    }, duree || 3600);
  }

  function notifier(p, qte, variante) {
    toast(
      '<img src="' + esc(p.images[0]) + '" alt="">' +
      "<div><strong>Ajouté au panier</strong><span>" + (qte > 1 ? qte + " × " : "") + esc(p.nom) + (variante ? " · " + esc(variante) : "") + "</span></div>" +
      '<a href="#" data-toast-panier>Voir</a>'
    );
  }

  function message(texte, erreur) {
    toast("<div><strong>" + esc(texte) + "</strong></div>", "toast--simple" + (erreur ? " toast--erreur" : ""));
  }

  /* Petite vignette qui vole jusqu'au panier */
  function envol(depart, src) {
    const cible = $("[data-panier-ouvrir]");
    if (reduit || !depart || !cible || !depart.getBoundingClientRect) return;
    const a = depart.getBoundingClientRect();
    const b = cible.getBoundingClientRect();
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.className = "vol";
    img.style.left = a.left + a.width / 2 - 30 + "px";
    img.style.top = a.top + a.height / 2 - 30 + "px";
    document.body.appendChild(img);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = img.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: "translate(" + dx * 0.5 + "px," + (dy * 0.5 - 60) + "px) scale(0.8)", opacity: 1, offset: 0.55 },
        { transform: "translate(" + dx + "px," + dy + "px) scale(0.2)", opacity: 0.2 }
      ],
      { duration: 750, easing: "cubic-bezier(.5,0,.3,1)" }
    );
    anim.onfinish = () => img.remove();
  }

  /* ---------- Recherche ---------- */
  function chercher(q, limite) {
    const n = normaliser(q).trim();
    if (!n) return [];
    const mots = n.split(/\s+/);
    return DATA.produits
      .map((p) => {
        const texte = normaliser([p.nom, p.marque, categorie(p.categorie).nom, p.coloris, p.description].join(" "));
        const nom = normaliser(p.nom + " " + p.marque);
        if (!mots.every((m) => texte.includes(m))) return null;
        const score = mots.reduce((s, m) => s + (nom.includes(m) ? 3 : 1), 0) - p.ordre / 1000;
        return { p, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, limite || 999)
      .map((x) => x.p);
  }

  function rendreRecherche(q) {
    const zone = $("[data-recherche-resultats]");
    if (!zone) return;
    if (!q.trim()) {
      const sugg = ["Lampe", "Projecteur", "Massage", "Café", "Briques", "Chauffe-mains", "Écouteurs", "Voyage"];
      zone.innerHTML = '<div class="recherche__suggestions"><span class="sr-only">Suggestions</span>' +
        sugg.map((s) => '<a class="puce" href="boutique.html?q=' + encodeURIComponent(s) + '">' + esc(s) + "</a>").join("") + "</div>";
      return;
    }
    const res = chercher(q, 6);
    if (!res.length) {
      zone.innerHTML = '<p class="recherche__vide">Aucun produit ne correspond à « ' + esc(q) + " ». Essayez un type d'objet ou une catégorie.</p>";
      return;
    }
    zone.innerHTML = '<div class="recherche__resultats">' +
      res.map((p) => '<a class="recherche__item" href="produit.html?id=' + esc(p.id) + '"><img src="' + esc(p.images[0]) + '" alt=""><div><strong>' + esc(p.nom) + "</strong><span>" + esc(p.marque) + " · " + euro(p.prix) + "</span></div></a>").join("") +
      '</div><p style="padding-bottom:20px"><a class="lien-fleche" href="boutique.html?q=' + encodeURIComponent(q) + '">Voir tous les résultats ' + icone("fleche") + "</a></p>";
  }

  /* ---------- Neige discrète (hero uniquement) ---------- */
  function neige(canvas) {
    if (reduit || !canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    let w, h, flocons, rafId, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const taille = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, w / 22));
      flocons = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + 0.6, v: Math.random() * 0.35 + 0.15, d: Math.random() * Math.PI * 2, o: Math.random() * 0.45 + 0.15 }));
    };
    const boucle = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flocons) {
        f.y += f.v;
        f.d += 0.006;
        f.x += Math.sin(f.d) * 0.25;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.beginPath();
        ctx.fillStyle = "rgba(247,242,232," + f.o + ")";
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible) rafId = requestAnimationFrame(boucle);
    };
    taille();
    window.addEventListener("resize", taille, { passive: true });
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(rafId);
      if (visible) boucle();
    }).observe(canvas);
  }

  /* ---------- Révélations au défilement ---------- */
  function reveler(racine) {
    const els = $$(".reveal:not(.is-visible)", racine);
    if (reduit || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    // Démarre un peu avant l'entrée à l'écran pour que le contenu ne soit jamais vide quand on arrive dessus.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px 12% 0px", threshold: 0 }
    );
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        // Déjà visible au chargement : affiché immédiatement, sans animation.
        el.style.transition = "none";
        el.classList.add("is-visible");
        requestAnimationFrame(() => requestAnimationFrame(() => (el.style.transition = "")));
      } else {
        io.observe(el);
      }
    });
  }

  /* ---------- Initialisation ---------- */
  function init() {
    const slotTete = $("[data-site-header]");
    const slotPied = $("[data-site-footer]");
    if (slotTete) slotTete.outerHTML = entete();
    if (slotPied) slotPied.outerHTML = pied();
    document.body.insertAdjacentHTML("beforeend", menuMobile() + tiroir());

    majCompteur(false);
    rendreTiroir();
    actionsLignes($("#tiroir"));

    // Annonce rotative
    // Annonce : 6 s par message, pause au survol, au focus, onglet masqué, ou via le bouton pause.
    const msgs = $$(".annonce__msg");
    const barre = $(".annonce");
    const pause = $("[data-annonce-pause]");
    if (msgs.length > 1 && !reduit) {
      let i = 0, survol = false, enPause = false;
      setInterval(() => {
        if (survol || enPause || document.hidden) return;
        msgs[i].classList.remove("is-active");
        i = (i + 1) % msgs.length;
        msgs[i].classList.add("is-active");
      }, 6000);
      barre.addEventListener("mouseenter", () => (survol = true));
      barre.addEventListener("mouseleave", () => (survol = false));
      barre.addEventListener("focusin", () => (survol = true));
      barre.addEventListener("focusout", () => (survol = false));
      pause.addEventListener("click", () => {
        enPause = !enPause;
        pause.setAttribute("aria-pressed", String(enPause));
        pause.setAttribute("aria-label", enPause ? "Relancer le défilement des annonces" : "Mettre en pause le défilement des annonces");
        pause.innerHTML = enPause ? ICONE_LECTURE : ICONE_PAUSE;
      });
    } else if (pause) {
      pause.hidden = true;
    }

    // Header ombré au défilement
    const header = $(".header");
    const surScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 10);
    window.addEventListener("scroll", surScroll, { passive: true });
    surScroll();

    // Méga-menu catégories
    const mega = $("[data-mega]");
    if (mega) {
      const bouton = $("button", mega);
      let timer;
      const set = (ouvert) => { mega.classList.toggle("is-open", ouvert); bouton.setAttribute("aria-expanded", String(ouvert)); };
      bouton.addEventListener("click", () => set(!mega.classList.contains("is-open")));
      mega.addEventListener("mouseenter", () => { clearTimeout(timer); set(true); });
      mega.addEventListener("mouseleave", () => { timer = setTimeout(() => set(false), 160); });
      document.addEventListener("click", (e) => { if (!mega.contains(e.target)) set(false); });
      mega.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); bouton.focus(); } });
    }

    // Recherche globale
    const rech = $("#recherche");
    const champ = $("#q-global");
    const boutonRech = $("[data-recherche-ouvrir]");
    const setRech = (ouvert) => {
      rech.classList.toggle("is-open", ouvert);
      boutonRech.setAttribute("aria-expanded", String(ouvert));
      if (ouvert) { rendreRecherche(champ.value); setTimeout(() => champ.focus(), 50); }
    };
    boutonRech.addEventListener("click", () => setRech(!rech.classList.contains("is-open")));
    $("[data-recherche-fermer]").addEventListener("click", () => { setRech(false); boutonRech.focus(); });
    let tempo;
    champ.addEventListener("input", () => { clearTimeout(tempo); tempo = setTimeout(() => rendreRecherche(champ.value), 120); });
    document.addEventListener("click", (e) => { if (rech.classList.contains("is-open") && !rech.contains(e.target) && !boutonRech.contains(e.target)) setRech(false); });

    // Menu mobile
    const menu = $("#menu-mobile");
    const burger = $("[data-menu-ouvrir]");
    burger.addEventListener("click", () => { ouvrir(menu, ".fermer"); burger.setAttribute("aria-expanded", "true"); });
    $$("[data-menu-fermer]", menu).forEach((b) => b.addEventListener("click", () => { fermer(menu); burger.setAttribute("aria-expanded", "false"); }));
    $$("nav a", menu).forEach((a) => a.addEventListener("click", () => fermer(menu)));

    // Panier
    $("[data-panier-ouvrir]").addEventListener("click", ouvrirPanier);
    $$("[data-panier-fermer]").forEach((b) => b.addEventListener("click", () => fermer($("#tiroir"))));
    $$("[data-apercu-fermer]").forEach((b) => b.addEventListener("click", () => fermer($("#apercu"))));

    // Glisser pour fermer : panier vers la droite, menu vers la gauche, aperçu mobile vers le bas (par sa poignée).
    const tiroirEl = $("#tiroir");
    glisserPourFermer($(".tiroir__panneau"), { sens: 1, voile: $(".tiroir__voile"), estOuvert: () => tiroirEl.classList.contains("is-open"), fermer: () => fermer(tiroirEl) });
    glisserPourFermer($(".menu-mobile__panneau"), { sens: -1, voile: $(".menu-mobile__voile"), estOuvert: () => menu.classList.contains("is-open"), fermer: () => { fermer(menu); burger.setAttribute("aria-expanded", "false"); } });
    const apercuEl = $("#apercu");
    glisserPourFermer($(".modale__boite"), { sens: "bas", zone: ".modale__poignee", voile: $(".modale__voile"), estOuvert: () => apercuEl.classList.contains("is-open") && window.matchMedia("(max-width: 600px)").matches, fermer: () => fermer(apercuEl) });

    // Clavier : Échap et piège de focus
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (rech.classList.contains("is-open")) setRech(false);
        fermer($("#apercu"));
        fermer($("#tiroir"));
        fermer(menu);
      }
      [$("#apercu"), $("#tiroir"), menu].forEach((el) => pieger(e, el));
    });

    // Délégation : ajout depuis une carte, aperçu, lien du toast
    document.addEventListener("click", (e) => {
      const ajout = e.target.closest("[data-ajout]");
      if (ajout) {
        const p = parId.get(ajout.dataset.ajout);
        if (!p) return;
        if (p.variantes) { ouvrirApercu(p.id, ajout); return; }
        const res = Panier.ajouter(p.id, 1);
        if (!res.ok) { message(res.message, true); return; }
        envol(ajout.closest(".carte") ? $(".carte__media img", ajout.closest(".carte")) : ajout, p.images[0]);
        notifier(p, res.ajoute);
        const span = $("span", ajout);
        ajout.classList.add("is-done");
        if (span) span.textContent = "Ajouté";
        setTimeout(() => { ajout.classList.remove("is-done"); if (span) span.textContent = "Ajouter au panier"; }, 1600);
        return;
      }
      const ap = e.target.closest("[data-apercu]");
      if (ap) { ouvrirApercu(ap.dataset.apercu, ap); return; }
      if (e.target.closest("[data-toast-panier]")) { e.preventDefault(); ouvrirPanier(); }
    });

    document.addEventListener("panier:change", (e) => {
      majCompteur(e.detail && e.detail.raison === "ajout");
      rendreTiroir();
    });

    // Neige et révélations
    $$("[data-neige]").forEach(neige);
    reveler(document);

    // Newsletter : pas de serveur, l'adresse n'est envoyée nulle part (à brancher sur un outil d'e-mailing)
    $$("[data-newsletter]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = $("input[type=email]", form);
        const retour = $(".newsletter__retour", form.parentElement);
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
        retour.classList.add("is-visible");
        retour.classList.toggle("is-erreur", !ok);
        retour.textContent = ok
          ? "Merci ! Votre inscription est bien prise en compte."
          : "Saisissez une adresse e-mail valide, par exemple prenom@exemple.fr.";
        if (ok) form.reset();
      });
    });
  }

  window.Givre = {
    euro, esc, icone, $, $$, dateFr, normaliser, carte, fiche, activerFiche, chercher, reveler,
    categorie, achetable, ligneHtml, totauxHtml, jaugeHtml, videHtml, actionsLignes, message, parId, ouvrirPanier, glisserPourFermer, logosPaiement
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
