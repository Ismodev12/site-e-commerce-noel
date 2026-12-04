/* =========================================================
   Maison Givre · Commandes de démonstration (localStorage)
   - window.Commandes : stockage et message WhatsApp
   - Rendu des pages confirmation.html et commandes.html
   IMPORTANT : localStorage reste dans CE navigateur. Aucune commande
   n'est transmise à un commerçant ni visible depuis un autre appareil.
   ========================================================= */
(function () {
  const CLE = "givre-commandes-v1";
  const CFG = window.GIVRE_CONFIG;
  const stockage = window.Panier.stockage;

  const Commandes = {
    toutes() {
      const l = stockage.lire(CLE, []);
      return Array.isArray(l) ? l : [];
    },
    trouver(numero) {
      return this.toutes().find((c) => c.numero === numero) || null;
    },
    enregistrer(commande) {
      const liste = this.toutes();
      liste.unshift(commande);
      return stockage.ecrire(CLE, liste);
    },
    supprimerTout() {
      return stockage.ecrire(CLE, []);
    },
    nouveauNumero() {
      const d = new Date();
      const date = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
      const existants = new Set(this.toutes().map((c) => c.numero));
      let n;
      do {
        const alea = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] : Math.floor(Math.random() * 4294967295);
        n = "MG-" + date + "-" + alea.toString(36).toUpperCase().padStart(6, "0").slice(-6);
      } while (existants.has(n));
      return n;
    },
    whatsappActif() {
      return /^\d{8,15}$/.test(String(CFG.whatsapp || ""));
    },
    messageWhatsapp(c) {
      const e = (n) => new Intl.NumberFormat(CFG.locale, { style: "currency", currency: CFG.devise }).format(n);
      const lignes = c.lignes.map((l) => "• " + l.qte + " × " + l.nom + (l.variante ? " (" + l.variante + ")" : "") + " : " + e(l.total));
      return [
        "Bonjour " + CFG.boutique.nom + ",",
        "Je souhaite confirmer ma commande " + c.numero + " du " + new Date(c.date).toLocaleDateString(CFG.locale) + ".",
        "",
        ...lignes,
        "",
        "Sous-total : " + e(c.sousTotal),
        (c.modeLivraisonNom || "Livraison") + " : " + (c.livraison === 0 ? "offerte" : e(c.livraison)),
        "Total : " + e(c.total),
        "",
        "Client : " + c.client.prenom + " " + c.client.nom,
        "Tél. : " + c.client.telephone + " · E-mail : " + c.client.email,
        c.relais ? "Point relais " + c.relais.reseau + " : " + c.relais.nom + ", " + c.relais.adresse : "Livraison : " + c.client.adresse + ", " + c.client.codePostal + " " + c.client.ville + ", " + c.client.pays,
        c.coffret ? "Coffret offert : " + c.coffret.nom + (c.coffret.pour ? ", pour " + c.coffret.pour : "") + (c.coffret.message ? ", message : « " + c.coffret.message + " »" : "") : "",
        c.client.infos ? "Remarque : " + c.client.infos : ""
      ].filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n").trim();
    },
    lienWhatsapp(c) {
      return "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(this.messageWhatsapp(c));
    }
  };
  window.Commandes = Commandes;

  /* ---------- Rendu commun ---------- */
  function tableau(c, G) {
    return (
      '<table class="tableau"><thead><tr><th scope="col">Produit</th><th scope="col">Prix unitaire</th><th scope="col">Qté</th><th scope="col">Total</th></tr></thead><tbody>' +
      c.lignes.map((l) => "<tr><td>" + G.esc(l.nom) + (l.variante ? " <small>(" + G.esc(l.variante) + ")</small>" : "") + "<br><small style=\"color:var(--taupe)\">" + G.esc(l.marque) + "</small></td><td>" + G.euro(l.prixUnitaire) + "</td><td>" + l.qte + "</td><td>" + G.euro(l.total) + "</td></tr>").join("") +
      "</tbody></table>" +
      '<div class="totaux" style="max-width:340px;margin-left:auto">' +
      "<div><span>Sous-total</span><span>" + G.euro(c.sousTotal) + "</span></div>" +
      "<div><span>" + G.esc(c.modeLivraisonNom || "Livraison") + "</span><span" + (c.livraison === 0 ? ' class="offert">Offerte' : ">" + G.euro(c.livraison)) + "</span></div>" +
      '<div class="total"><span>Total TTC</span><span>' + G.euro(c.total) + "</span></div></div>"
    );
  }

  function adresse(c, G) {
    const k = c.client;
    const relais = c.relais
      ? '<p class="adresse"><strong>' + G.esc("Point relais " + c.relais.reseau) + "</strong><br>" + G.esc(c.relais.nom) + "<br>" + G.esc(c.relais.adresse) +
        '</p><p class="adresse" style="margin-top:8px;color:var(--taupe)">Adresse du client :</p>'
      : (c.modeLivraisonNom ? '<p class="adresse"><strong>' + G.esc(c.modeLivraisonNom) + "</strong></p>" : "");
    return relais + '<p class="adresse">' + G.esc(k.prenom + " " + k.nom) + "<br>" + G.esc(k.adresse) + "<br>" + G.esc(k.codePostal + " " + k.ville) + "<br>" + G.esc(k.pays) +
      "</p><p class=\"adresse\" style=\"margin-top:8px\">" + G.esc(k.email) + "<br>" + G.esc(k.telephone) + "</p>" +
      (k.infos ? '<p class="adresse" style="margin-top:8px"><strong>Remarque :</strong> ' + G.esc(k.infos) + "</p>" : "");
  }

  /* Moyen de paiement : seuls la marque et les 4 derniers chiffres sont conservés. */
  /* Coffret cadeau offert choisi par le client. */
  function coffretHtml(c, G) {
    const k = c.coffret;
    if (!k) return "";
    const conf = (CFG.coffrets || []).find((x) => x.id === k.id);
    return '<div class="coffret-recap">' + (conf ? '<img src="' + G.esc(conf.image) + '" alt="" loading="lazy">' : "") +
      '<div><p class="adresse"><strong>' + G.esc(k.nom) + "</strong> · offert</p>" +
      (k.pour ? '<p class="adresse">Pour : ' + G.esc(k.pour) + "</p>" : "") +
      (k.de ? '<p class="adresse">De la part de : ' + G.esc(k.de) + "</p>" : "") +
      (k.message ? '<p class="coffret-recap__message">« ' + G.esc(k.message) + " »</p>" : "") + "</div></div>";
  }

  function paiement(c, G) {
    const p = c.paiement;
    if (!p) return "";
    return '<p class="adresse"><strong>' + G.esc(p.marque) + "</strong> se terminant par " + G.esc(p.derniers4) +
      "<br>" + G.esc(p.titulaire) + "<br>Expire fin " + G.esc(p.expiration) + "</p>";
  }

  function blocWhatsapp(c, G) {
    // Sans numéro configuré dans js/config.js, rien n'est affiché au client.
    if (!Commandes.whatsappActif()) return "";
    return '<div class="whatsapp"><strong>Transmettre la commande à la boutique</strong><p style="font-size:14px">Un message pré-rempli avec le récapitulatif s\'ouvrira dans WhatsApp. Rien n\'est envoyé tant que vous n\'appuyez pas sur « Envoyer » dans l\'application.</p>' +
      '<a class="btn" href="' + G.esc(Commandes.lienWhatsapp(c)) + '" target="_blank" rel="noopener">' + G.icone("whatsapp") + "Envoyer via WhatsApp</a></div>";
  }

  /* ---------- confirmation.html ---------- */
  /* Message de remerciement affiché après le paiement (paiement simulé : aucune banque ni e-mail n'est réellement contacté). */
  function messageMerci(c, G) {
    const p = c.paiement;
    const carte = p ? " par carte " + G.esc(p.marque) + " se terminant par " + G.esc(p.derniers4) : "";
    return '<div class="merci" role="status">' +
      '<span class="merci__icone" aria-hidden="true">' + G.icone("cadeau") + "</span>" +
      "<div><h2>Merci pour votre commande !</h2>" +
      "<p>Votre paiement de <strong>" + G.euro(c.total) + "</strong>" + carte + " est <strong>en cours de traitement</strong>. " +
      "Merci de patienter : pour le finaliser, confirmez l'opération depuis l'e-mail de votre banque, envoyé à <strong>" + G.esc(c.client.email) + "</strong>.</p>" +
      "<p>Dès la confirmation reçue, votre commande sera préparée et expédiée. " +
      "Toute l'équipe de " + G.esc(CFG.boutique.nom) + " vous souhaite de très belles fêtes de fin d'année.</p></div></div>";
  }

  function pageConfirmation(G) {
    const zone = G.$("[data-confirmation]");
    const num = new URLSearchParams(location.search).get("commande");
    const c = num ? Commandes.trouver(num) : null;
    if (!c) {
      zone.innerHTML = '<div class="aucun"><h1 class="titre-section">Commande introuvable</h1><p>Aucune commande ne correspond à ce numéro.</p><a class="btn" href="commandes.html">Voir mes commandes</a></div>';
      return;
    }
    const dateTxt = new Date(c.date).toLocaleString(CFG.locale, { dateStyle: "long", timeStyle: "short" });
    zone.innerHTML =
      '<div class="confirmation__tete"><div class="sceau">' + G.icone("check") + "</div>" +
      '<span class="surtitre">Commande enregistrée</span>' +
      '<h1 class="titre-section">Merci ' + G.esc(c.client.prenom) + ", <em>c'est noté.</em></h1>" +
      '<p class="numero-commande">N° ' + G.esc(c.numero) + "</p>" +
      '<p class="chapo" style="margin:0 auto">Commande passée le ' + dateTxt + ". Un récapitulatif est disponible dans « Mes commandes ».</p></div>" +
      messageMerci(c, G) +
      blocWhatsapp(c, G) +
      '<div class="carte-info"><h2>Récapitulatif</h2>' + tableau(c, G) + "</div>" +
      '<div class="grille-2"><div class="carte-info"><h2>Livraison</h2>' + adresse(c, G) + "</div>" +
      (c.paiement ? '<div class="carte-info"><h2>Paiement</h2>' + paiement(c, G) + "</div>" : "") + "</div>" +
      (c.coffret ? '<div class="carte-info"><h2>Votre coffret cadeau offert</h2>' + coffretHtml(c, G) + "</div>" : "") +
      '<div class="carte-info"><h2>Et maintenant ?</h2><p style="font-size:14px;color:var(--taupe)">Délai de livraison indicatif : ' + G.esc(CFG.livraison.delai) + ".</p>" +
      '<a class="btn btn--ligne" href="commandes.html">Mes commandes</a><a class="lien-fleche" href="boutique.html">Continuer mes achats ' + G.icone("fleche") + "</a></div>";
  }

  /* ---------- commandes.html ---------- */
  function pageCommandes(G) {
    const zone = G.$("[data-commandes]");
    const rendre = () => {
      const liste = Commandes.toutes();
      if (!liste.length) {
        zone.innerHTML = '<div class="vide">' + G.icone("cadeau") + "<h3>Aucune commande enregistrée</h3><p>Vos commandes apparaîtront ici dès votre premier achat.</p><a class=\"btn\" href=\"boutique.html\">Découvrir la boutique</a></div>";
        G.$("[data-commandes-actions]").hidden = true;
        return;
      }
      G.$("[data-commandes-actions]").hidden = false;
      G.$("[data-commandes-nb]").textContent = liste.length + " commande" + (liste.length > 1 ? "s" : "");
      const demandee = location.hash.slice(1);
      zone.innerHTML = liste
        .map((c, i) => {
          const nb = c.lignes.reduce((s, l) => s + l.qte, 0);
          return '<details class="commande-item" id="' + G.esc(c.numero) + '"' + (c.numero === demandee || (i === 0 && !demandee) ? " open" : "") + ">" +
            "<summary><div><strong>" + G.esc(c.numero) + '</strong><br><span>' + new Date(c.date).toLocaleString(CFG.locale, { dateStyle: "medium", timeStyle: "short" }) + "</span></div>" +
            "<span>" + G.esc(c.client.prenom + " " + c.client.nom) + "<br>" + nb + " article" + (nb > 1 ? "s" : "") + "</span>" +
            '<span><span class="etiquette">' + G.esc(c.statut) + '</span></span><span class="montant">' + G.euro(c.total) + "</span></summary>" +
            '<div class="detail">' + tableau(c, G) +
            '<div class="grille-2"><div><h3 class="surtitre" style="margin-bottom:10px">Livraison</h3>' + adresse(c, G) + "</div><div>" +
            (c.paiement ? '<h3 class="surtitre" style="margin-bottom:10px">Paiement</h3>' + paiement(c, G) : "") +
            (c.coffret ? '<h3 class="surtitre" style="margin:16px 0 10px">Coffret offert</h3>' + coffretHtml(c, G) : "") + blocWhatsapp(c, G) + "</div></div></div></details>";
        })
        .join("");
    };
    rendre();
    const btn = G.$("[data-commandes-vider]");
    btn.addEventListener("click", () => {
      if (!window.confirm("Effacer définitivement l'historique de vos commandes ? Cette action est irréversible.")) return;
      Commandes.supprimerTout();
      rendre();
      G.message("Historique supprimé.");
    });
  }

  function init() {
    const G = window.Givre;
    const page = document.body.dataset.page;
    if (page === "confirmation") pageConfirmation(G);
    if (page === "commandes") pageCommandes(G);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
