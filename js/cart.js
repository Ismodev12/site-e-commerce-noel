/* =========================================================
   Maison Givre · Panier (logique + persistance localStorage)
   Expose window.Panier. Émet l'événement « panier:change » sur document.
   ========================================================= */
(function () {
  const CLE = "givre-panier-v1";
  const CFG = window.GIVRE_CONFIG;
  const DATA = window.GIVRE_DATA;
  const parId = new Map(DATA.produits.map((p) => [p.id, p]));

  const stockage = {
    lire(cle, defaut) {
      try {
        const brut = window.localStorage.getItem(cle);
        return brut ? JSON.parse(brut) : defaut;
      } catch (e) {
        return defaut;
      }
    },
    ecrire(cle, valeur) {
      try {
        window.localStorage.setItem(cle, JSON.stringify(valeur));
        return true;
      } catch (e) {
        return false;
      }
    }
  };

  let lignes = nettoyer(stockage.lire(CLE, []));

  /* Retire les lignes corrompues ou dont le produit n'existe plus, borne les quantités au stock. */
  function nettoyer(liste) {
    if (!Array.isArray(liste)) return [];
    return liste
      .filter((l) => l && parId.has(l.id) && Number.isFinite(l.qte) && l.qte > 0)
      .map((l) => {
        const p = parId.get(l.id);
        return { cle: cleDe(l.id, l.variante), id: l.id, variante: l.variante || null, qte: Math.min(Math.floor(l.qte), p.stock) };
      })
      .filter((l) => l.qte > 0 && DATA.statuts[parId.get(l.id).statut].achetable);
  }

  function cleDe(id, variante) {
    return id + "|" + (variante || "");
  }

  function sauver(raison, detail) {
    stockage.ecrire(CLE, lignes);
    document.dispatchEvent(new CustomEvent("panier:change", { detail: Object.assign({ raison }, detail || {}) }));
  }

  /* Quantité déjà présente pour un produit, toutes variantes confondues (le stock est commun). */
  function qteProduit(id) {
    return lignes.filter((l) => l.id === id).reduce((s, l) => s + l.qte, 0);
  }

  const Panier = {
    produit: (id) => parId.get(id),

    lignes() {
      return lignes.map((l) => Object.assign({}, l, { produit: parId.get(l.id) }));
    },

    nombre() {
      return lignes.reduce((s, l) => s + l.qte, 0);
    },

    restant(id) {
      const p = parId.get(id);
      return p ? Math.max(0, p.stock - qteProduit(id)) : 0;
    },

    /* Retourne { ok, ajoute, message } */
    ajouter(id, qte, variante) {
      const p = parId.get(id);
      qte = Math.max(1, Math.floor(Number(qte) || 1));
      if (!p) return { ok: false, ajoute: 0, message: "Produit introuvable." };
      if (!DATA.statuts[p.statut].achetable || p.stock <= 0) {
        return { ok: false, ajoute: 0, message: "Ce produit n'est pas disponible à la commande pour le moment." };
      }
      if (p.variantes && !variante) {
        return { ok: false, ajoute: 0, message: "Choisissez votre " + p.variantes.label.replace(/\s*\(.*\)/, "").toLowerCase() + "." };
      }
      const restant = this.restant(id);
      if (restant <= 0) {
        return { ok: false, ajoute: 0, message: "Vous avez déjà ajouté tout le stock disponible (" + p.stock + ")." };
      }
      const ajout = Math.min(qte, restant);
      const cle = cleDe(id, variante);
      const existante = lignes.find((l) => l.cle === cle);
      if (existante) existante.qte += ajout;
      else lignes.push({ cle, id, variante: variante || null, qte: ajout });
      sauver("ajout", { id, qte: ajout });
      const message = ajout < qte ? "Stock limité : " + ajout + " exemplaire(s) ajouté(s) sur " + qte + " demandé(s)." : null;
      return { ok: true, ajoute: ajout, message };
    },

    definir(cle, qte) {
      const l = lignes.find((x) => x.cle === cle);
      if (!l) return;
      qte = Math.floor(Number(qte) || 0);
      if (qte <= 0) return this.retirer(cle);
      const p = parId.get(l.id);
      const autres = qteProduit(l.id) - l.qte;
      l.qte = Math.min(qte, p.stock - autres);
      sauver("quantite", { cle });
    },

    plus(cle) {
      const l = lignes.find((x) => x.cle === cle);
      if (l) this.definir(cle, l.qte + 1);
    },

    moins(cle) {
      const l = lignes.find((x) => x.cle === cle);
      if (l) this.definir(cle, l.qte - 1);
    },

    peutAugmenter(cle) {
      const l = lignes.find((x) => x.cle === cle);
      return !!l && this.restant(l.id) > 0;
    },

    retirer(cle) {
      lignes = lignes.filter((l) => l.cle !== cle);
      sauver("retrait", { cle });
    },

    vider() {
      lignes = [];
      sauver("vidage");
    },

    /* mode : "domicile" (par défaut) ou "relais". */
    tarif(mode) {
      const l = CFG.livraison;
      if (mode === "relais" && l.relais && l.relais.actif) return { prix: l.relais.prix, seuil: l.relais.seuilGratuit, delai: l.relais.delai, nom: "Point relais " + l.relais.reseau };
      return { prix: l.standard, seuil: l.seuilGratuit, delai: l.delai, nom: "Livraison à domicile" };
    },

    totaux(mode) {
      const sousTotal = arrondir(lignes.reduce((s, l) => s + parId.get(l.id).prix * l.qte, 0));
      const tarif = this.tarif(mode);
      const seuil = tarif.seuil;
      const gratuit = seuil != null && sousTotal >= seuil;
      const livraison = lignes.length === 0 ? 0 : gratuit ? 0 : tarif.prix;
      return {
        mode: mode === "relais" ? "relais" : "domicile",
        modeNom: tarif.nom,
        sousTotal,
        livraison,
        livraisonOfferte: lignes.length > 0 && gratuit,
        total: arrondir(sousTotal + livraison),
        resteAvantGratuit: seuil != null ? Math.max(0, arrondir(seuil - sousTotal)) : null,
        seuil
      };
    },

    stockage
  };

  function arrondir(n) {
    return Math.round(n * 100) / 100;
  }

  /* Synchronise les onglets ouverts en parallèle. */
  window.addEventListener("storage", (e) => {
    if (e.key === CLE) {
      lignes = nettoyer(stockage.lire(CLE, []));
      document.dispatchEvent(new CustomEvent("panier:change", { detail: { raison: "synchro" } }));
    }
  });

  window.Panier = Panier;
})();
