/* =========================================================
   Maison Givre · Catalogue : recherche, filtres, tri
   L'état est reflété dans l'URL (partageable, bouton retour).
   ========================================================= */
(function () {
  const { $, $$, esc, euro, carte, reveler, normaliser, chercher, achetable, categorie } = window.Givre;
  const DATA = window.GIVRE_DATA;
  const P = DATA.produits;

  const GUIDES = {
    elle: "Pour elle", lui: "Pour lui", enfants: "Pour les enfants", tech: "Passionnés de tech",
    gaming: "Gaming", petits: "Petits cadeaux", premium: "Cadeaux premium"
  };
  const RACCOURCIS = [
    { label: "Moins de 50 €", min: "", max: 50 },
    { label: "50 à 150 €", min: 50, max: 150 },
    { label: "150 à 400 €", min: 150, max: 400 },
    { label: "Plus de 400 €", min: 400, max: "" }
  ];

  let etat = lireUrl();

  function lireUrl() {
    const u = new URLSearchParams(location.search);
    const cats = (u.get("cat") || "").split(",").filter((c) => DATA.categories.some((x) => x.id === c));
    let min = u.get("min") || "", max = u.get("max") || "";
    if (u.get("filtre") === "petits-prix") max = "50";
    return {
      q: u.get("q") || "",
      cats,
      min, max,
      dispo: ["achetable", "stock"].includes(u.get("dispo")) ? u.get("dispo") : "tout",
      coeurs: u.get("selection") === "coups-de-coeur" || u.get("coeurs") === "1",
      tendance: u.get("tendance") === "1",
      promo: u.get("promo") === "1",
      pour: GUIDES[u.get("pour")] ? u.get("pour") : "",
      tri: ["pertinence", "nouveautes", "prix-asc", "prix-desc", "nom"].includes(u.get("tri")) ? u.get("tri") : "pertinence"
    };
  }

  function ecrireUrl() {
    const u = new URLSearchParams();
    if (etat.q) u.set("q", etat.q);
    if (etat.cats.length) u.set("cat", etat.cats.join(","));
    if (etat.min !== "") u.set("min", etat.min);
    if (etat.max !== "") u.set("max", etat.max);
    if (etat.dispo !== "tout") u.set("dispo", etat.dispo);
    if (etat.coeurs) u.set("selection", "coups-de-coeur");
    if (etat.tendance) u.set("tendance", "1");
    if (etat.promo) u.set("promo", "1");
    if (etat.pour) u.set("pour", etat.pour);
    if (etat.tri !== "pertinence") u.set("tri", etat.tri);
    const s = u.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
  }

  function filtrer() {
    let liste = etat.q ? chercher(etat.q) : P.slice();
    const min = etat.min === "" ? null : Number(etat.min);
    const max = etat.max === "" ? null : Number(etat.max);
    liste = liste.filter((p) => {
      if (etat.cats.length && !etat.cats.includes(p.categorie)) return false;
      if (min != null && p.prix < min) return false;
      if (max != null && p.prix > max) return false;
      if (etat.dispo === "achetable" && !achetable(p)) return false;
      if (etat.dispo === "stock" && !(achetable(p) && p.statut !== "differe")) return false;
      if (etat.coeurs && !p.coupDeCoeur) return false;
      if (etat.tendance && p.badge !== "Tendance 2026") return false;
      if (etat.promo && !(p.prixReference && p.prixReference > p.prix)) return false;
      if (etat.pour) {
        if (etat.pour === "petits" && p.prix >= 50) return false;
        if (etat.pour === "premium" && p.prix < 300) return false;
        if (!["petits", "premium"].includes(etat.pour) && !p.pour.includes(etat.pour)) return false;
      }
      return true;
    });
    const trieurs = {
      pertinence: etat.q ? null : (a, b) => Number(achetable(b)) - Number(achetable(a)) || Number(b.selection) - Number(a.selection) || a.ordre - b.ordre,
      nouveautes: (a, b) => b.sortie.localeCompare(a.sortie) || a.ordre - b.ordre,
      "prix-asc": (a, b) => a.prix - b.prix,
      "prix-desc": (a, b) => b.prix - a.prix,
      nom: (a, b) => a.nom.localeCompare(b.nom, "fr")
    };
    const f = trieurs[etat.tri];
    if (f) liste.sort(f);
    return liste;
  }

  function synchroniserForm() {
    const f = $("[data-filtres-form]");
    f.q.value = etat.q;
    f.min.value = etat.min;
    f.max.value = etat.max;
    $$("input[name=cat]", f).forEach((c) => (c.checked = etat.cats.includes(c.value)));
    $$("input[name=dispo]", f).forEach((r) => (r.checked = r.value === etat.dispo));
    f.coeurs.checked = etat.coeurs;
    f.tendance.checked = etat.tendance;
    f.promo.checked = etat.promo;
    $("[data-tri]").value = etat.tri;
    $$("[data-raccourci]").forEach((b) => {
      const r = RACCOURCIS[Number(b.dataset.raccourci)];
      b.classList.toggle("is-active", String(r.min) === String(etat.min) && String(r.max) === String(etat.max));
    });
  }

  function titre() {
    const t = $("[data-titre]"), c = $("[data-chapo]"), s = $("[data-surtitre]"), fil = $("[data-fil]");
    let h = "Toute la <em>boutique</em>", chapo = "Toutes nos idées cadeaux pour Noël 2026.", sur = "Noël 2026", nomFil = "Boutique";
    if (etat.cats.length === 1) {
      const cat = categorie(etat.cats[0]);
      h = esc(cat.nom) + " <em>· Noël 2026</em>";
      chapo = cat.accroche + ".";
      sur = "Catégorie";
      nomFil = cat.nom;
    } else if (etat.coeurs) {
      h = "Nos coups <em>de cœur</em>"; sur = "Sélection"; nomFil = "Coups de cœur";
      chapo = "Les produits que nous offririons nous-mêmes cette année.";
    } else if (etat.pour) {
      h = esc(GUIDES[etat.pour]); sur = "Idées cadeaux"; nomFil = GUIDES[etat.pour];
    }
    t.innerHTML = h;
    c.textContent = chapo;
    s.textContent = sur;
    fil.textContent = nomFil;
    document.title = nomFil + " · Maison Givre";
  }

  function puce(label, action) {
    return '<button class="puce is-active" type="button" data-retirer-filtre="' + action + '" aria-label="Retirer le filtre ' + esc(label) + '">' + esc(label) + "</button>";
  }

  function rendre() {
    const liste = filtrer();
    const grille = $("[data-grille]");
    $("[data-compte]").innerHTML = "<strong>" + liste.length + "</strong> produit" + (liste.length > 1 ? "s" : "") + (etat.q ? " pour « " + esc(etat.q) + " »" : "");
    grille.innerHTML = liste.length
      ? liste.map(carte).join("")
      : '<div class="aucun" style="grid-column:1/-1"><h3>Aucun produit ne correspond</h3><p>Élargissez votre budget ou retirez un filtre.</p><button class="btn btn--ligne" type="button" data-reinitialiser>Réinitialiser les filtres</button></div>';

    const actifs = [];
    if (etat.q) actifs.push(puce("« " + etat.q + " »", "q"));
    etat.cats.forEach((c) => actifs.push(puce(categorie(c).nom, "cat:" + c)));
    if (etat.min !== "" || etat.max !== "") actifs.push(puce((etat.min !== "" ? euro(etat.min) : "0 €") + " à " + (etat.max !== "" ? euro(etat.max) : "∞"), "prix"));
    if (etat.dispo !== "tout") actifs.push(puce(etat.dispo === "stock" ? "En stock" : "Disponibles", "dispo"));
    if (etat.coeurs) actifs.push(puce("Coups de cœur", "coeurs"));
    if (etat.tendance) actifs.push(puce("Tendance 2026", "tendance"));
    if (etat.promo) actifs.push(puce("Sous le prix de référence", "promo"));
    if (etat.pour) actifs.push(puce(GUIDES[etat.pour], "pour"));
    $("[data-actifs]").innerHTML = actifs.join("");

    titre();
    ecrireUrl();
    reveler(grille);
  }

  function reinitialiser() {
    etat = { q: "", cats: [], min: "", max: "", dispo: "tout", coeurs: false, tendance: false, promo: false, pour: "", tri: etat.tri };
    synchroniserForm();
    rendre();
  }

  function init() {
    // Catégories avec compteurs
    $("[data-filtre-cats]").innerHTML = DATA.categories
      .map((c) => '<label class="case"><input type="checkbox" name="cat" value="' + c.id + '"> ' + esc(c.nom) + "<small>" + P.filter((p) => p.categorie === c.id).length + "</small></label>")
      .join("");
    $("[data-raccourcis]").innerHTML = RACCOURCIS.map((r, i) => '<button class="puce" type="button" data-raccourci="' + i + '">' + r.label + "</button>").join("");

    const f = $("[data-filtres-form]");
    synchroniserForm();
    rendre();

    let tempo;
    f.addEventListener("input", (e) => {
      const n = e.target.name;
      if (n === "q") { clearTimeout(tempo); tempo = setTimeout(() => { etat.q = f.q.value.trim(); rendre(); }, 160); return; }
      if (n === "min" || n === "max") {
        clearTimeout(tempo);
        tempo = setTimeout(() => {
          etat.min = f.min.value === "" ? "" : String(Math.max(0, Number(f.min.value)));
          etat.max = f.max.value === "" ? "" : String(Math.max(0, Number(f.max.value)));
          synchroniserForm();
          rendre();
        }, 350);
      }
    });
    f.addEventListener("change", (e) => {
      const n = e.target.name;
      if (n === "cat") etat.cats = $$("input[name=cat]:checked", f).map((c) => c.value);
      else if (n === "dispo") etat.dispo = e.target.value;
      else if (["coeurs", "tendance", "promo"].includes(n)) etat[n] = e.target.checked;
      else return;
      rendre();
    });
    f.addEventListener("submit", (e) => e.preventDefault());

    $("[data-raccourcis]").addEventListener("click", (e) => {
      const b = e.target.closest("[data-raccourci]");
      if (!b) return;
      const r = RACCOURCIS[Number(b.dataset.raccourci)];
      const deja = b.classList.contains("is-active");
      etat.min = deja ? "" : String(r.min);
      etat.max = deja ? "" : String(r.max);
      synchroniserForm();
      rendre();
    });

    $("[data-tri]").addEventListener("change", (e) => { etat.tri = e.target.value; rendre(); });

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-reinitialiser]")) { reinitialiser(); return; }
      const r = e.target.closest("[data-retirer-filtre]");
      if (!r) return;
      const a = r.dataset.retirerFiltre;
      if (a === "q") etat.q = "";
      else if (a.startsWith("cat:")) etat.cats = etat.cats.filter((c) => c !== a.slice(4));
      else if (a === "prix") { etat.min = ""; etat.max = ""; }
      else if (a === "dispo") etat.dispo = "tout";
      else if (a === "pour") etat.pour = "";
      else etat[a] = false;
      synchroniserForm();
      rendre();
    });

    // Panneau de filtres mobile
    const panneau = $("#filtres");
    const voile = $(".filtres__voile");
    const bouton = $("[data-filtres-ouvrir]");
    const setPanneau = (o) => {
      panneau.classList.toggle("is-open", o);
      voile.classList.toggle("is-open", o);
      bouton.setAttribute("aria-expanded", String(o));
      document.body.classList.toggle("no-scroll", o);
      // Focus sur « Fermer » plutôt que sur la recherche : on évite d'ouvrir le clavier sans que l'utilisateur le demande.
      if (o) setTimeout(() => $(".filtres__tete .fermer", panneau).focus(), 80);
      else bouton.focus();
    };
    bouton.addEventListener("click", () => setPanneau(true));
    // Le panneau arrive par la droite (côté du bouton « Filtres ») et se referme en le poussant vers la droite.
    window.Givre.glisserPourFermer(panneau, { sens: 1, voile, estOuvert: () => panneau.classList.contains("is-open"), fermer: () => setPanneau(false) });
    $$("[data-filtres-fermer]").forEach((b) => b.addEventListener("click", () => setPanneau(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panneau.classList.contains("is-open")) setPanneau(false); });

    // La recherche de l'en-tête soumet vers cette page : synchroniser si on y est déjà
    const rech = $("#recherche form");
    if (rech) rech.addEventListener("submit", (e) => {
      e.preventDefault();
      etat.q = $("#q-global").value.trim();
      synchroniserForm();
      rendre();
      $("[data-recherche-fermer]").click();
      $("[data-grille]").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
