/* =========================================================
   Maison Givre · Page produit (produit.html?id=…)
   ========================================================= */
(function () {
  const { $, esc, carte, fiche, activerFiche, reveler, categorie, achetable, parId } = window.Givre;
  const DATA = window.GIVRE_DATA;

  function init() {
    const id = new URLSearchParams(location.search).get("id");
    const p = parId.get(id);
    const zone = $("[data-fiche]");

    if (!p) {
      $("[data-fil]").innerHTML = '<a href="index.html">Accueil</a><span aria-hidden="true">/</span><span>Produit introuvable</span>';
      zone.style.display = "block";
      zone.innerHTML = '<div class="aucun"><h1 class="titre-section">Produit introuvable</h1><p>Ce lien ne correspond à aucun produit de la sélection.</p><a class="btn" href="boutique.html">Voir la boutique</a></div>';
      $("[data-similaires-section]").hidden = true;
      return;
    }

    const cat = categorie(p.categorie);
    document.title = p.nom + " · " + p.marque + " · Maison Givre";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = p.description.slice(0, 155);

    $("[data-fil]").innerHTML =
      '<a href="index.html">Accueil</a><span aria-hidden="true">/</span><a href="boutique.html">Boutique</a><span aria-hidden="true">/</span>' +
      '<a href="boutique.html?cat=' + esc(cat.id) + '">' + esc(cat.nom) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(p.nom) + "</span>";

    zone.innerHTML = fiche(p, "page");
    activerFiche(zone, p);

    // Produits similaires : même catégorie d'abord, puis mêmes destinataires
    const autres = DATA.produits.filter((x) => x.id !== p.id && achetable(x));
    const memeCat = autres.filter((x) => x.categorie === p.categorie);
    const proches = autres.filter((x) => x.categorie !== p.categorie && x.pour.some((t) => p.pour.includes(t)));
    $("[data-similaires]").innerHTML = memeCat.concat(proches).slice(0, 4).map(carte).join("");
    reveler(document);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
