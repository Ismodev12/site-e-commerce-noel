/* =========================================================
   Maison Givre · Page d'accueil
   ========================================================= */
(function () {
  const { $, $$, esc, euro, icone, carte, reveler, categorie, achetable } = window.Givre;
  const DATA = window.GIVRE_DATA;
  const CFG = window.GIVRE_CONFIG;
  const P = DATA.produits;

  /* Alterne les catégories (un produit par univers, puis on recommence) pour une sélection plus variée. */
  function varier(liste) {
    const groupes = new Map();
    liste.forEach((p) => {
      if (!groupes.has(p.categorie)) groupes.set(p.categorie, []);
      groupes.get(p.categorie).push(p);
    });
    const out = [];
    const files = Array.from(groupes.values());
    while (files.some((f) => f.length)) files.forEach((f) => f.length && out.push(f.shift()));
    return out;
  }

  /* Section promo : compte à rebours jusqu'à la fin de l'offre (js/config.js > promo.fin).
     Se met à jour chaque seconde, se cache tout seul quand l'offre est terminée. */
  function compteARebours(promo) {
    const section = $("[data-promo-section]");
    if (!section) return;
    if (!promo) { section.hidden = true; return; }

    const fin = new Date(promo.fin).getTime();
    const taux = Math.round(promo.taux * 100);
    $("[data-promo-taux]", section).textContent = "-" + taux + " %";
    const date = $("[data-promo-date]", section);
    if (date) {
      const d = new Date(promo.fin);
      date.textContent = "Fin le " + d.toLocaleDateString(CFG.locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" }) +
        " à " + d.toLocaleTimeString(CFG.locale, { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" }).replace(":", " h ");
    }

    const cases = {};
    $$("[data-unite]", section).forEach((el) => (cases[el.dataset.unite] = el));
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const deux = (n) => String(n).padStart(2, "0");
    let precedent = {};
    let minuteur = null;

    const tic = () => {
      const reste = Math.max(0, fin - Date.now());
      if (reste <= 0) { section.hidden = true; clearInterval(minuteur); return; }
      const s = Math.floor(reste / 1000);
      const valeurs = { jours: Math.floor(s / 86400), heures: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), secondes: s % 60 };
      Object.keys(valeurs).forEach((u) => {
        const v = deux(valeurs[u]);
        if (precedent[u] === v || !cases[u]) return;
        cases[u].textContent = v;
        // Petite bascule du chiffre qui change (désactivée si l'utilisateur réduit les animations)
        if (!reduit && precedent[u] !== undefined && cases[u].animate) {
          cases[u].animate([{ transform: "translateY(-18%)", opacity: 0.45 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" });
        }
      });
      precedent = Object.fromEntries(Object.keys(valeurs).map((u) => [u, deux(valeurs[u])]));
      // Texte lisible pour les lecteurs d'écran, sans annoncer chaque seconde
      $("[data-compte]", section).setAttribute("aria-label", "Temps restant avant la fin de l'offre : " + valeurs.jours + " jours, " + valeurs.heures + " heures et " + valeurs.minutes + " minutes");
    };
    tic();
    if (!section.hidden) minuteur = setInterval(tic, 1000);
  }

  function init() {
    $$("[data-nb-produits]").forEach((el) => (el.textContent = P.length));

    // Promotion en cours : bandeau dans le hero, avec le nombre de jours restants
    const promo = DATA.promo;
    const zonePromo = $("[data-promo]");
    if (promo && zonePromo) {
      const jours = Math.max(0, Math.ceil((new Date(promo.fin).getTime() - Date.now()) / 86400000));
      zonePromo.innerHTML = "<strong>-" + Math.round(promo.taux * 100) + " %</strong> sur toute la boutique jusqu'au 24 décembre" +
        (jours > 1 ? " · <span>plus que " + jours + " jours</span>" : jours === 1 ? " · <span>dernier jour</span>" : "");
      zonePromo.hidden = false;
    }
    compteARebours(promo);

    // Coffrets offerts : mosaïque de photos
    const coffrets = CFG.coffrets || [];
    const zoneCoffrets = $("[data-coffret-photos]");
    if (!coffrets.length) { const s = $("[data-coffret-section]"); if (s) s.hidden = true; }
    else if (zoneCoffrets) {
      zoneCoffrets.innerHTML = coffrets.slice(0, 4).map((c) =>
        '<figure class="coffret-offert__photo"><img src="' + esc(c.image) + '" alt="Coffret ' + esc(c.nom) + '" loading="lazy" width="1000" height="666"><figcaption>' + esc(c.nom) + "</figcaption></figure>").join("");
    }
    $$("[data-seuil-livraison]").forEach((el) => {
      if (CFG.livraison.seuilGratuit != null) el.textContent = euro(CFG.livraison.seuilGratuit).replace(",00", "");
      else el.parentElement.hidden = true;
    });

    // Réassurance (informations réellement paramétrées dans le projet)
    const l = CFG.livraison;
    const items = [
      ["camion", l.seuilGratuit != null ? "Livraison offerte dès " + euro(l.seuilGratuit) : "Livraison " + euro(l.standard), "Sinon " + euro(l.standard) + ", " + l.delai + "."],
      ...(l.relais && l.relais.actif ? [["magasin", "Point relais dès " + euro(l.relais.prix), l.relais.seuilGratuit != null ? "Offert dès " + euro(l.relais.seuilGratuit) + " d'achat." : l.relais.reseau + "."]] : []),
      (CFG.coffrets && CFG.coffrets.length ? ["cadeau", "Coffret personnalisé offert", "Avec une carte écrite à la main, pour chaque commande."] : ["cadeau", "Sélection resserrée", P.length + " références choisies, pas un catalogue infini."]),
      ["bouclier", "Stocks affichés honnêtement", "Un produit en rupture n'est jamais proposé à l'achat."]
    ];
    $("[data-reassurance]").innerHTML = items
      .map(([ic, t, s]) => '<div class="reassurance__item">' + icone(ic) + "<div><strong>" + esc(t) + "</strong><span>" + esc(s) + "</span></div></div>")
      .join("");

    // Catégories
    $("[data-categories]").innerHTML = DATA.categories
      .map((c) => {
        const n = P.filter((p) => p.categorie === c.id).length;
        return '<a class="cat" href="boutique.html?cat=' + c.id + '">' +
          '<img src="' + esc(c.image) + '" alt="" loading="lazy" width="1000" height="667">' +
          '<div class="cat__texte"><div><div class="cat__nom">' + esc(c.nom) + '</div><div class="cat__accroche">' + esc(c.accroche) + "</div></div>" +
          '<span class="cat__nombre">' + n + " idées</span></div></a>";
      })
      .join("");

    // Sélection de la saison
    $("[data-selection]").innerHTML = P.filter((p) => p.selection).slice(0, 8).map(carte).join("");

    // Idées cadeaux
    const guides = [
      { id: "elle", nom: "Pour elle", titre: "Pour <em>elle</em>", texte: "Des objets beaux et utiles : un multistyler d'exception, une liseuse couleur, un bijou qui commence une collection.", filtre: (p) => p.pour.includes("elle") },
      { id: "lui", nom: "Pour lui", titre: "Pour <em>lui</em>", texte: "Du son, de la technologie et des classiques bien faits, du casque Sony à la G-Shock octogonale.", filtre: (p) => p.pour.includes("lui") },
      { id: "enfants", nom: "Enfants", titre: "Pour les <em>enfants</em>", texte: "LEGO, Pokémon, peluches et jeux à partager : des cadeaux qui occupent bien au-delà du 25 décembre.", filtre: (p) => p.pour.includes("enfants") },
      { id: "tech", nom: "Passionnés de tech", titre: "Pour les <em>technophiles</em>", texte: "Smartphones, montres, audio et maison connectée : le meilleur de 2026, prix vérifiés.", filtre: (p) => p.pour.includes("tech") },
      { id: "gaming", nom: "Gaming", titre: "Pour les <em>joueurs</em>", texte: "GTA VI, Switch 2, manettes et casques : de quoi passer les vacances manette en main.", filtre: (p) => p.pour.includes("gaming") },
      { id: "petits", nom: "Petits cadeaux", titre: "Moins de <em>50 €</em>", texte: "Pour les chaussettes, le Secret Santa du bureau ou l'attention qui fait plaisir.", filtre: (p) => p.prix < 50 },
      { id: "premium", nom: "Cadeaux premium", titre: "Les cadeaux <em>d'exception</em>", texte: "Plus de 300 € : des pièces que l'on garde longtemps et qui marquent un Noël.", filtre: (p) => p.prix >= 300 }
    ];
    const onglets = $("[data-onglets]");
    onglets.innerHTML = guides
      .map((g, i) => '<button class="onglet" type="button" role="tab" id="onglet-' + g.id + '" aria-selected="' + (i === 0) + '" aria-controls="idees-panneau" tabindex="' + (i === 0 ? 0 : -1) + '" data-guide="' + g.id + '">' + esc(g.nom) + "</button>")
      .join("");
    const grille = $("[data-idees-grille]");
    grille.id = "idees-panneau";
    const intro = $("[data-idees-intro]");

    function afficher(id) {
      const g = guides.find((x) => x.id === id);
      const liste = P.filter((p) => g.filtre(p)).sort((a, b) => Number(achetable(b)) - Number(achetable(a)) || a.ordre - b.ordre);
      $$(".onglet", onglets).forEach((o) => {
        const actif = o.dataset.guide === id;
        o.setAttribute("aria-selected", String(actif));
        o.tabIndex = actif ? 0 : -1;
      });
      grille.setAttribute("aria-labelledby", "onglet-" + id);
      intro.innerHTML = "<h3>" + g.titre + "</h3><p>" + esc(g.texte) + "</p>" +
        '<a class="btn btn--ligne-clair" href="boutique.html?pour=' + g.id + '">Voir les ' + liste.length + " idées</a>";
      grille.classList.remove("panneau-onglet");
      void grille.offsetWidth;
      grille.classList.add("panneau-onglet");
      grille.innerHTML = varier(liste.filter(achetable)).slice(0, 6).map(carte).join("");
    }
    onglets.addEventListener("click", (e) => {
      const b = e.target.closest("[data-guide]");
      if (b) afficher(b.dataset.guide);
    });
    onglets.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
      const tabs = $$(".onglet", onglets);
      const i = tabs.indexOf(document.activeElement);
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      n.focus();
      afficher(n.dataset.guide);
    });
    afficher("elle");

    // Coups de cœur : une vedette + quatre vignettes
    const coeurs = P.filter((p) => p.coupDeCoeur);
    const vedette = coeurs.find((p) => p.id === "gta-vi-ps5") || coeurs[0];
    const autres = coeurs.filter((p) => p !== vedette && achetable(p)).slice(0, 4);
    $("[data-coeurs]").innerHTML =
      '<article class="vedette"><a class="vedette__media" href="produit.html?id=' + esc(vedette.id) + '" aria-label="' + esc(vedette.nom) + '">' +
      '<img src="' + esc(vedette.images[0]) + '" alt="' + esc(vedette.marque + " " + vedette.nom) + '" loading="lazy"></a>' +
      '<div class="vedette__texte"><span class="numero">N° 01 · ' + esc(categorie(vedette.categorie).nom) + "</span>" +
      "<h3>" + esc(vedette.nom) + "</h3><p>" + esc(vedette.description) + "</p>" +
      '<div class="vedette__actions"><strong>' + euro(vedette.prix) + "</strong>" +
      (achetable(vedette) ? '<button class="btn" type="button" data-ajout="' + esc(vedette.id) + '">' + icone("sac") + "<span>Ajouter au panier</span></button>" : "") +
      '<a class="lien-fleche" href="produit.html?id=' + esc(vedette.id) + '">La fiche ' + icone("fleche") + "</a></div></div></article>" +
      '<div class="coeurs__liste">' +
      autres
        .map((p, i) => '<a class="mini" href="produit.html?id=' + esc(p.id) + '"><div class="mini__media"><img src="' + esc(p.images[0]) + '" alt="' + esc(p.marque + " " + p.nom) + '" loading="lazy"></div>' +
          '<div class="mini__texte"><span class="numero">N° 0' + (i + 2) + "</span><strong>" + esc(p.nom) + "</strong><span>" + euro(p.prix) + "</span></div></a>")
        .join("") +
      "</div>";

    reveler(document);

    // Le contenu est injecté après le chargement : rejouer l'ancre éventuelle (#idees-cadeaux…)
    if (location.hash) {
      const cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (cible) requestAnimationFrame(() => cible.scrollIntoView({ block: "start" }));
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
