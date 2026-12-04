/* =========================================================
   Maison Givre · Page panier (panier.html) et formulaire de commande (checkout.html)
   Paiement SIMULÉ : les champs carte sont validés côté navigateur (Luhn, date, CVC), puis
   seuls la marque et les 4 derniers chiffres sont gardés avec la commande (localStorage).
   Rien n'est envoyé à un serveur ni débité. À remplacer par Stripe/PayPal avant une mise en ligne.
   ========================================================= */
(function () {
  const CFG = window.GIVRE_CONFIG;
  const Panier = window.Panier;
  const relaisActif = !!(CFG.livraison.relais && CFG.livraison.relais.actif);
  let modeLivraison = "domicile"; // "domicile" ou "relais"

  /* ---------- Récapitulatif (colonne de droite) ---------- */
  function recapHtml(G, avecBouton) {
    const t = Panier.totaux(modeLivraison);
    const lignes = Panier.lignes();
    return (
      "<h2>Récapitulatif</h2>" +
      '<div class="recap__lignes">' +
      lignes.map((l) => '<div class="recap__ligne"><span class="vignette"><img src="' + G.esc(l.produit.images[0]) + '" alt=""><b>' + l.qte + "</b></span>" +
        "<span>" + G.esc(l.produit.nom) + "<small>" + (l.variante ? G.esc(l.variante) + " · " : "") + l.qte + " × " + G.euro(l.produit.prix) + "</small></span>" +
        "<strong>" + G.euro(l.produit.prix * l.qte) + "</strong></div>").join("") +
      "</div>" +
      G.jaugeHtml(t) + G.totauxHtml(t) +
      (avecBouton ? '<a class="btn btn--plein" href="checkout.html">Passer la commande ' + G.icone("fleche") + "</a>" : "")
    );
  }

  /* ---------- panier.html ---------- */
  function pagePanier(G) {
    const liste = G.$("[data-panier-liste]");
    const recap = G.$("[data-panier-recap]");
    const rendre = () => {
      const lignes = Panier.lignes();
      if (!lignes.length) {
        liste.innerHTML = G.videHtml();
        recap.hidden = true;
        G.$("[data-panier-vider]").hidden = true;
        return;
      }
      recap.hidden = false;
      G.$("[data-panier-vider]").hidden = false;
      liste.innerHTML = lignes.map(G.ligneHtml).join("");
      recap.innerHTML = recapHtml(G, true);
    };
    G.actionsLignes(liste);
    G.$("[data-panier-vider]").addEventListener("click", () => {
      if (window.confirm("Vider le panier ? Tous les articles seront retirés.")) {
        Panier.vider();
        G.message("Panier vidé.");
      }
    });
    document.addEventListener("panier:change", rendre);
    rendre();
  }

  /* ---------- checkout.html ---------- */
  const REGLES = {
    prenom: { requis: true, test: (v) => v.length >= 2, msg: "Indiquez votre prénom." },
    nom: { requis: true, test: (v) => v.length >= 2, msg: "Indiquez votre nom." },
    email: { requis: true, test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), msg: "Adresse e-mail invalide (ex. prenom@exemple.fr)." },
    telephone: { requis: true, test: (v) => { const d = v.replace(/[\s.\-()]/g, ""); return /^\+?\d{9,15}$/.test(d); }, msg: "Numéro invalide : 9 à 15 chiffres, indicatif « + » accepté." },
    adresse: { requis: true, test: (v) => v.length >= 5, msg: "Indiquez votre adresse (numéro et rue)." },
    codePostal: { requis: true, test: (v, f) => (f.pays.value === "France" || f.pays.value === "Monaco" ? /^\d{5}$/.test(v) : /^[A-Za-z0-9 \-]{3,10}$/.test(v)), msg: "Code postal invalide (5 chiffres pour la France)." },
    ville: { requis: true, test: (v) => v.length >= 2, msg: "Indiquez votre ville." },
    pays: { requis: true, test: (v) => CFG.pays.includes(v), msg: "Choisissez un pays." },
    infos: { requis: false, test: (v) => v.length <= 500, msg: "500 caractères maximum." },
    relaisNom: { requis: () => modeLivraison === "relais", test: (v) => v.length >= 3, msg: "Indiquez le nom du point relais choisi." },
    relaisAdresse: { requis: () => modeLivraison === "relais", test: (v) => v.length >= 8, msg: "Indiquez l'adresse complète du point relais." },
    titulaire: { requis: true, test: (v) => v.length >= 3, msg: "Indiquez le nom inscrit sur la carte." },
    numeroCarte: { requis: true, test: (v) => carteValide(v), msg: (v) => erreurCarte(v) },
    expiration: { requis: true, test: (v) => expirationValide(v), msg: "Date invalide ou carte expirée (format MM/AA)." },
    cvc: { requis: true, test: (v, f) => new RegExp("^\\d{" + (marqueCarte(f.numeroCarte.value) === "American Express" ? 4 : 3) + "}$").test(v), msg: "Cryptogramme invalide (3 chiffres au dos, 4 sur American Express)." }
  };

  /* ---------- Carte bancaire (simulation) ---------- */
  const chiffres = (v) => String(v).replace(/\D/g, "");

  function marqueCarte(v) {
    const n = chiffres(v);
    if (/^4/.test(n)) return "Visa";
    if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(n)) return "Mastercard";
    if (/^3[47]/.test(n)) return "American Express";
    return "";
  }

  function luhn(n) {
    let somme = 0;
    for (let i = 0; i < n.length; i++) {
      let d = Number(n[n.length - 1 - i]);
      if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
      somme += d;
    }
    return somme % 10 === 0;
  }

  function carteValide(v) {
    const n = chiffres(v);
    const marque = marqueCarte(n);
    const longueurOk = marque === "American Express" ? n.length === 15 : n.length >= 13 && n.length <= 19;
    return marque !== "" && longueurOk && luhn(n);
  }

  /* Message précis selon la raison du refus. */
  function erreurCarte(v) {
    const n = chiffres(v);
    const marque = marqueCarte(n);
    if (!marque) return "Carte non reconnue : nous acceptons CB, Visa (commence par 4), Mastercard (par 5 ou 2) et American Express (par 34 ou 37).";
    const attendu = marque === "American Express" ? "15" : "16";
    if (marque === "American Express" ? n.length !== 15 : n.length < 13 || n.length > 19) return "Numéro incomplet : une carte " + marque + " compte " + attendu + " chiffres (" + n.length + " saisis).";
    return "Ce numéro de carte n'existe pas (clé de contrôle incorrecte). Vérifiez les chiffres saisis.";
  }

  function expirationValide(v) {
    const m = /^(\d{2})\/(\d{2})$/.exec(v);
    if (!m) return false;
    const mois = Number(m[1]), annee = 2000 + Number(m[2]);
    if (mois < 1 || mois > 12) return false;
    const finDeMois = new Date(annee, mois, 1); // premier jour du mois suivant
    return finDeMois > new Date() && annee <= new Date().getFullYear() + 20;
  }

  function formaterCarte(f) {
    const champ = f.numeroCarte;
    // Mémorise combien de chiffres précèdent le curseur, pour le replacer au même endroit après la mise en forme.
    const curseur = champ.selectionStart == null ? champ.value.length : champ.selectionStart;
    const chiffresAvant = chiffres(champ.value.slice(0, curseur)).length;
    const n = chiffres(champ.value).slice(0, 19);
    const amex = marqueCarte(n) === "American Express";
    const groupes = amex ? [n.slice(0, 4), n.slice(4, 10), n.slice(10, 15)] : n.match(/.{1,4}/g) || [];
    champ.value = groupes.filter(Boolean).join(" ");
    if (document.activeElement === champ) {
      let pos = 0, vus = 0;
      while (pos < champ.value.length && vus < chiffresAvant) { if (/\d/.test(champ.value[pos])) vus++; pos++; }
      champ.setSelectionRange(pos, pos);
    }
    const marque = marqueCarte(n);
    f.querySelector("[data-marque]").textContent = marque;
    f.querySelectorAll("[data-logo]").forEach((l) => l.classList.toggle("is-actif", l.dataset.logo === marque));
    f.cvc.maxLength = amex ? 4 : 3;
  }

  function formaterExpiration(f, e) {
    const champ = f.expiration;
    let n = chiffres(champ.value).slice(0, 4);
    if (n.length === 1 && Number(n) > 1) n = "0" + n;
    const efface = e && e.inputType && e.inputType.startsWith("delete");
    champ.value = n.length > 2 || (n.length === 2 && !efface) ? n.slice(0, 2) + "/" + n.slice(2) : n;
  }

  function valider(f, nom) {
    const r = REGLES[nom];
    const el = f.elements[nom];
    const requis = typeof r.requis === "function" ? r.requis(f) : r.requis;
    const v = el.type === "checkbox" ? "" : el.value.trim();
    const ok = el.type === "checkbox" ? r.test(v, f) : (!requis && v === "") || (v !== "" && r.test(v, f));
    const champ = el.closest(".champ");
    const err = champ.querySelector(".champ__erreur");
    champ.classList.toggle("is-invalide", !ok);
    el.setAttribute("aria-invalid", String(!ok));
    el.required = !!requis;
    err.textContent = ok ? "" : (v === "" && requis && el.type !== "checkbox" ? "Ce champ est obligatoire." : (typeof r.msg === "function" ? r.msg(v, f) : r.msg));
    return ok;
  }

  function pageCommande(G) {
    const f = G.$("[data-commande-form]");
    const recap = G.$("[data-commande-recap]");
    const zoneForm = G.$("[data-commande-zone]");

    G.$("#pays").innerHTML = CFG.pays.map((p) => '<option value="' + G.esc(p) + '">' + G.esc(p) + "</option>").join("");

    const rendreRecap = () => {
      if (!Panier.nombre()) {
        zoneForm.innerHTML = G.videHtml("Retourner à la boutique");
        recap.hidden = true;
        return false;
      }
      recap.innerHTML = recapHtml(G, false);
      return true;
    };
    if (!rendreRecap()) return;
    document.addEventListener("panier:change", rendreRecap);

    // Validation au fil de la saisie (après la première sortie du champ)
    Object.keys(REGLES).forEach((nom) => {
      const el = f.elements[nom];
      el.addEventListener("blur", () => { el.dataset.touche = "1"; valider(f, nom); });
      el.addEventListener("input", () => { if (el.dataset.touche) valider(f, nom); });
      el.addEventListener("change", () => { if (el.dataset.touche || el.type === "checkbox") valider(f, nom); });
    });
    f.pays.addEventListener("change", () => { if (f.codePostal.dataset.touche) valider(f, "codePostal"); });

    // Mise en forme de la carte pendant la saisie
    f.numeroCarte.addEventListener("input", () => {
      formaterCarte(f);
      if (f.cvc.dataset.touche) valider(f, "cvc");
    });
    f.expiration.addEventListener("input", (e) => formaterExpiration(f, e));
    f.cvc.addEventListener("input", () => { f.cvc.value = chiffres(f.cvc.value).slice(0, f.cvc.maxLength); });
    const total = () => G.euro(Panier.totaux(modeLivraison).total);
    const boutonPayer = G.$("[data-payer]", f);
    const libellePayer = () => { boutonPayer.textContent = "Payer " + total() + " et valider la commande"; };
    libellePayer();
    document.addEventListener("panier:change", libellePayer);

    // Mode de livraison : domicile ou point relais
    const zoneModes = G.$("[data-modes]");
    const blocRelais = G.$("[data-relais]");
    const titreAdresse = G.$("[data-titre-adresse]");
    const rendreModes = () => {
      const modes = ["domicile"].concat(relaisActif ? ["relais"] : []);
      zoneModes.innerHTML = modes.map((m) => {
        const t = Panier.totaux(m);
        const tarif = Panier.tarif(m);
        const prix = t.livraisonOfferte ? "Offerte" : G.euro(tarif.prix);
        const offre = tarif.seuil != null && !t.livraisonOfferte ? " · offerte dès " + G.euro(tarif.seuil) : "";
        return '<label class="mode' + (m === modeLivraison ? " is-actif" : "") + '"><input type="radio" name="modeLivraison" value="' + m + '"' + (m === modeLivraison ? " checked" : "") + ">" +
          '<span class="mode__icone" aria-hidden="true">' + G.icone(m === "relais" ? "magasin" : "camion") + "</span>" +
          '<span class="mode__texte"><strong>' + G.esc(tarif.nom) + "</strong><small>" + G.esc(tarif.delai) + G.esc(offre) + "</small></span>" +
          '<span class="mode__prix' + (t.livraisonOfferte ? " offert" : "") + '">' + prix + "</span></label>";
      }).join("");
    };
    const changerMode = (m) => {
      modeLivraison = m;
      blocRelais.hidden = m !== "relais";
      titreAdresse.textContent = m === "relais" ? "Votre adresse (facturation)" : "Adresse de livraison";
      if (m !== "relais") ["relaisNom", "relaisAdresse"].forEach((n) => { if (f.elements[n].dataset.touche) valider(f, n); });
      rendreModes();
      rendreRecap();
      libellePayer();
    };
    if (relaisActif) {
      const lien = G.$("[data-relais-lien]");
      lien.href = CFG.livraison.relais.rechercheUrl;
      lien.textContent = CFG.livraison.relais.reseau;
    }
    zoneModes.addEventListener("change", (e) => { if (e.target.name === "modeLivraison") changerMode(e.target.value); });
    document.addEventListener("panier:change", rendreModes);
    rendreModes();

    // Coffret personnalisé offert : choix du style, destinataire, message
    const coffrets = CFG.coffrets || [];
    const zoneCoffrets = G.$("[data-coffrets]");
    if (!coffrets.length) {
      G.$("[data-coffret-bloc]").hidden = true;
    } else {
      zoneCoffrets.innerHTML = coffrets.map((c, i) =>
        '<label class="coffret-choix' + (i === 0 ? " is-actif" : "") + '"><input type="radio" name="coffret" value="' + G.esc(c.id) + '"' + (i === 0 ? " checked" : "") + ">" +
        '<span class="coffret-choix__photo"><img src="' + G.esc(c.image) + '" alt="" loading="lazy" width="1000" height="666"></span>' +
        '<span class="coffret-choix__texte"><strong>' + G.esc(c.nom) + "</strong><small>" + G.esc(c.texte) + "</small></span>" +
        '<span class="coffret-choix__prix">Offert</span></label>').join("");
      zoneCoffrets.addEventListener("change", (e) => {
        if (e.target.name !== "coffret") return;
        G.$$(".coffret-choix", zoneCoffrets).forEach((l) => l.classList.toggle("is-actif", l.contains(e.target)));
      });
      const reste = G.$("[data-coffret-reste]");
      f.coffretMessage.addEventListener("input", () => { reste.textContent = String(180 - f.coffretMessage.value.length); });
    }

    
f.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Empêcher les doubles soumissions
  if (f.dataset.envoiEnCours === "true") return;

  const invalides = Object.keys(REGLES).filter(
    (nom) => !valider(f, nom)
  );

  const bandeau = G.$(".form-erreur", f);

  if (invalides.length) {
    bandeau.textContent =
      invalides.length === 1
        ? "Un champ est à corriger avant de valider."
        : invalides.length + " champs sont à corriger avant de valider.";

    bandeau.classList.add("is-visible");
    f.elements[invalides[0]].focus();
    return;
  }

  bandeau.classList.remove("is-visible");

  const lignes = Panier.lignes();

  if (!lignes.length) {
    rendreRecap();
    return;
  }

  const t = Panier.totaux(modeLivraison);
  const val = (n) => f.elements[n].value.trim();

  const commande = {
    numero: window.Commandes.nouveauNumero(),
    date: new Date().toISOString(),
    statut: "Paiement simulé",
    paiement: {
      moyen: "Carte bancaire",
      marque: marqueCarte(f.numeroCarte.value),
      derniers4: chiffres(f.numeroCarte.value).slice(-4)
    },
    client: {
      prenom: val("prenom"),
      nom: val("nom"),
      email: val("email"),
      telephone: val("telephone"),
      adresse: val("adresse"),
      codePostal: val("codePostal"),
      ville: val("ville"),
      pays: val("pays"),
      infos: val("infos")
    },
    lignes: lignes.map((l) => ({
      id: l.id,
      nom: l.produit.nom,
      marque: l.produit.marque,
      variante: l.variante,
      qte: l.qte,
      prixUnitaire: l.produit.prix,
      total: Math.round(l.produit.prix * l.qte * 100) / 100
    })),
    modeLivraison: t.mode,
    modeLivraisonNom: t.modeNom,
    relais: t.mode === "relais"
      ? {
          reseau: CFG.livraison.relais.reseau,
          nom: val("relaisNom"),
          adresse: val("relaisAdresse")
        }
      : null,
    coffret: (() => {
      const choisi = (CFG.coffrets || []).find((c) => f.coffret && c.id === f.coffret.value);
      return choisi ? { id: choisi.id, nom: choisi.nom, pour: val("coffretPour"), de: val("coffretDe"), message: val("coffretMessage") } : null;
    })(),
    sousTotal: t.sousTotal,
    livraison: t.livraison,
    total: t.total,
    devise: CFG.devise
  };

  f.dataset.envoiEnCours = "true";
  boutonPayer.disabled = true;
  boutonPayer.textContent = "Envoi de votre commande...";

  try {
    // Préparer les données destinées à Netlify
    const donnees = new URLSearchParams(new FormData(f));
    
    donnees.set("form-name", "commande");
    donnees.set("numero_commande", commande.numero);
    donnees.set("montant_total", String(commande.total));
    donnees.set("statut", commande.statut);

    // Détails complets de la commande
    donnees.set(
      "details_commande",
      JSON.stringify({
        numero: commande.numero,
        date: commande.date,
        client: commande.client,
        produits: commande.lignes,
        livraison: {
          mode: commande.modeLivraisonNom,
          relais: commande.relais,
          frais: commande.livraison
        },
        coffret: commande.coffret,
        sousTotal: commande.sousTotal,
        total: commande.total,
        devise: commande.devise
      })
    );

    // Envoi réel vers Netlify Forms
    const reponse = await fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: donnees.toString()
    });

    if (!reponse.ok) {
      throw new Error("Échec de l'envoi vers Netlify.");
    }

    // Enregistrer également la commande localement
    if (!window.Commandes.enregistrer(commande)) {
      throw new Error(
        "Commande reçue par Netlify, mais erreur d'enregistrement local."
      );
    }
    // Vider le panier
    Panier.vider();

    // Redirection uniquement après réussite
    location.href =
      "confirmation.html?commande=" +
      encodeURIComponent(commande.numero);

  } catch (erreur) {
    console.error("Erreur commande :", erreur);

    bandeau.textContent =
      erreur.message === "Commande reçue par Netlify, mais erreur d'enregistrement local."
        ? erreur.message
        : "Impossible d'envoyer votre commande. Vérifiez votre connexion et réessayez.";

    bandeau.classList.add("is-visible");

    f.dataset.envoiEnCours = "false";
    boutonPayer.disabled = false;
    libellePayer();
  }
});

  }

  function init() {
    const G = window.Givre;
    const page = document.body.dataset.page;
    if (page === "panier") pagePanier(G);
    if (page === "checkout") pageCommande(G);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
