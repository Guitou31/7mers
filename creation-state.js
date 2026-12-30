/**
 * Module partagé pour la création de personnage.
 * Permet de lire/écrire l'état de la création depuis n'importe quelle page
 * du site (Métiers, Écoles, Entraînements, Compétences, etc.).
 *
 * État stocké dans localStorage sous la clé 'creation_perso_state_v1'.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "creation_perso_state_v1";
  const PP_BUDGET = 60;

  // Forme par défaut (utilisée pour les pages qui n'ont pas encore d'état)
  const DEFAULT_STATE = {
    // Drapeau : true dès que la page Création de personnage a été ouverte
    // au moins une fois depuis le dernier reset. Sert à n'afficher la
    // barre PP globale que si une création est effectivement en cours.
    _started: false,
    // Étape 1
    nation: null,
    trait_bonus_nation: null,
    trait_libre: null,
    // Étape 2
    arcane: null,
    // Étape 3
    age_plage: null,
    sorcellerie: null,
    // Nouvelle shape avec noms persistés
    ecoles_choisies: [],          // [{nom, type, hors_nation}]
    metiers_choisis: [],          // [{nom}]
    entrainements_choisis: [],    // [{nom}]
    langues_choisies: [],         // [{nom}]
    societe_secrete: null,        // null | {nom}
    avantages_choisis: [],        // [{nom, pp}]
    competences_choisies: [],     // [{nom, rang, type_cout}]
    // Saisies manuelles libres (fallback)
    pp_avantages: 0,
    pp_competences: 0,
  };

  // Copie PROFONDE des valeurs par défaut : les listes ([]) ne doivent jamais
  // être partagées entre deux états, sinon un push() dans l'une modifierait
  // DEFAULT_STATE lui-même (choix « fantômes » après une réinitialisation).
  function defaults() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  // Nations renommées depuis la mise en ligne : la Nation est enregistrée par
  // son nom, une création en cours la perdrait. Conversion faite au chargement
  // du module, donc avant toute lecture de l'état par les pages.
  const NATIONS_RENOMMEES = { "Vestenmannavnjar": "Vestenmennavenjar" };
  (function convertirNation() {
    try {
      const obj = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const nouveau = obj && NATIONS_RENOMMEES[obj.nation];
      if (!nouveau) return;
      obj.nation = nouveau;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (e) { /* pas de sauvegarde lisible : rien à convertir */ }
  })();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults();
      const obj = JSON.parse(raw);
      return Object.assign(defaults(), obj);
    } catch (e) {
      console.warn("CreationState.load : impossible de lire le state", e);
      return defaults();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      // Dispatch un event personnalisé pour que la page courante puisse réagir
      window.dispatchEvent(new CustomEvent("creation-state-changed", { detail: state }));
    } catch (e) { /* quota/private mode : ignore */ }
  }

  // ===== Helpers d'ajout / retrait d'éléments par catégorie =====
  // Chaque fonction renvoie true si l'item est désormais présent, false sinon.

  function _ensureList(state, key) {
    if (!Array.isArray(state[key])) state[key] = [];
    return state[key];
  }

  function toggleMetier(nom) {
    const state = load();
    const list = _ensureList(state, "metiers_choisis");
    const idx = list.findIndex(m => m.nom === nom);
    if (idx >= 0) {
      list.splice(idx, 1);
      save(state);
      return false;
    } else {
      list.push({ nom });
      save(state);
      return true;
    }
  }

  function toggleEntrainement(nom) {
    const state = load();
    const list = _ensureList(state, "entrainements_choisis");
    const idx = list.findIndex(m => m.nom === nom);
    if (idx >= 0) {
      list.splice(idx, 1);
      save(state);
      return false;
    } else {
      list.push({ nom });
      save(state);
      return true;
    }
  }

  /**
   * Toggle une école.
   * @param {string} nom Nom de l'école
   * @param {string} type 'Spadassin' | 'Combat' | 'Courtisan' | 'Pro'
   * @param {string[]} ecoleNations Liste des nations natives de l'école (pour
   *                                déterminer auto si hors-Nation)
   */
  // Mapping Nation officielle (étape 1) → noms équivalents utilisés dans
  // les écoles. Vestenmennavenjar abrégé en 'Vesten', petits États groupés
  // par étiquette de continent dans les données d'écoles.
  const NATION_ALIASES_ECOLES = {
    "Vestenmennavenjar":     ["Vesten"],
    "Aragosta":             ["Nations Pirates"],
    "Jaragua":              ["Nations Pirates"],
    "La Bucca":             ["Nations Pirates"],
    "Numa":                 ["Nations Pirates"],
    "Rahuri":               ["Nations Pirates"],
    "Agnivarsie":           ["Cathay"],
    "Fuso":                 ["Cathay"],
    "Han":                  ["Cathay"],
    "Khazari":              ["Cathay"],
    "Nagaja":               ["Cathay"],
    "Shenzhou":             ["Cathay"],
    "Empire Aksoumite":     ["Ifri"],
    "Khémet":               ["Ifri"],
    "Maghreb":              ["Ifri"],
    "Kurufaba mandéniane":  ["Ifri"],
    "Royaume de Mbey":      ["Ifri"],
    "Anatol Ayh":           ["Empire du Croissant"],
    "Ashur":                ["Empire du Croissant"],
    "Persis":               ["Empire du Croissant"],
    "Sarmion":              ["Empire du Croissant"],
    "Huitième Mer":         ["Empire du Croissant"],
  };
  function nationsCandidatesEcoles(nationOff) {
    if (!nationOff) return [];
    const alias = NATION_ALIASES_ECOLES[nationOff] || [];
    return [nationOff].concat(alias);
  }
  function ecoleAppartientNation(ecoleNations, nationOff) {
    if (!Array.isArray(ecoleNations) || !ecoleNations.length) return false;
    const cand = nationsCandidatesEcoles(nationOff);
    return ecoleNations.some(n => cand.includes(n));
  }

  function toggleEcole(nom, type, ecoleNations) {
    const state = load();
    const list = _ensureList(state, "ecoles_choisies");
    const idx = list.findIndex(e => e.nom === nom);
    if (idx >= 0) {
      list.splice(idx, 1);
      save(state);
      return false;
    } else {
      // Détection auto hors-Nation : si la Nation choisie n'est pas dans
      // les nations natives de l'école (avec mapping des alias) → +5 PP.
      let hors_nation = false;
      if (state.nation && Array.isArray(ecoleNations) && ecoleNations.length) {
        hors_nation = !ecoleAppartientNation(ecoleNations, state.nation);
      }
      // choix_specialisations : map { slotBrut: optionChoisie } pour les
      // spécialisations contenant ' OU ' qui demandent un choix de l'utilisateur.
      list.push({ nom, type, hors_nation, choix_specialisations: {} });
      save(state);
      return true;
    }
  }

  // ===== Spécialisations d'écoles : résolution vers compétences réelles =====
  // Une « spécialisation » d'école au sens 7ème Mer est généralement le nom
  // d'un Entraînement (Athlétisme, Escrime, Combat de rue…) — pas une
  // compétence en soi. Sélectionner cette spécialisation revient à apprendre
  // toutes ses compétences de base au rang 1.
  //
  // Variante : 'Escrime (Rapière)' / 'Hache à deux mains' etc. sont aussi
  // possibles, on tente alors un déballage avec substitution d'arme.
  //
  // Si rien ne matche, on retombe sur la chaîne brute comme une compétence
  // directe (fallback, utile pour les futures additions atypiques).
  function _resoudreSpecVersCompetences(specBrute) {
    if (typeof specBrute !== "string" || !specBrute) return [];
    const entrs = (window.ENTRAINEMENTS_DATA && window.ENTRAINEMENTS_DATA.entrainements) || [];
    const metiers = (window.METIERS_DATA && window.METIERS_DATA.metiers) || [];

    // 1) Match exact avec un entraînement.
    let src = entrs.find(e => e.nom === specBrute);
    if (src && Array.isArray(src.competences_base)) return src.competences_base.slice();

    // 2) Variante 'X (Y)' ou 'X(Y)' (Escrime (Rapière), Escrime(Rapière)…) :
    //    on cherche l'entraînement 'X' et on remplace chaque occurrence du
    //    mot X par Y dans les noms de compétences (pour passer de
    //    'Attaque (Escrime)' à 'Attaque (Rapière)').
    const m = specBrute.match(/^([^()]+?)\s*\(([^)]+)\)\s*$/);
    if (m) {
      const xBase = m[1].trim();
      const yArme = m[2].trim();
      src = entrs.find(e => e.nom === xBase);
      if (src && Array.isArray(src.competences_base)) {
        const re = new RegExp("\\b" + xBase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "g");
        return src.competences_base.map(c => c.replace(re, yArme));
      }
    }

    // 3) Match exact avec un métier (rare mais possible).
    src = metiers.find(x => x.nom === specBrute);
    if (src && Array.isArray(src.competences_base)) return src.competences_base.slice();

    // 4) Fallback : la spec est traitée comme une compétence directe.
    return [specBrute];
  }

  // Analyse les spécialisations d'une école et renvoie :
  //   { resolved: [comp...], slots: [{slotBrut, options, choix}] }
  // - `resolved` contient les compétences réelles (déballées) déjà accessibles.
  // - `slots` liste les choix 'A OU B' encore ouverts (pour l'UI).
  function analyserSpecialisationsEcole(ecoleEntry, srcEcole) {
    const result = { resolved: [], slots: [] };
    if (!srcEcole || !Array.isArray(srcEcole.specialisations)) return result;
    const choix = (ecoleEntry && ecoleEntry.choix_specialisations) || {};
    srcEcole.specialisations.forEach(specBrute => {
      if (typeof specBrute !== "string") return;
      if (/ OU /i.test(specBrute)) {
        const options = specBrute.split(/\s+OU\s+/i).map(s => s.trim()).filter(Boolean);
        const choixUtil = choix[specBrute] || null;
        if (choixUtil && options.includes(choixUtil)) {
          // Le choix est déballé en compétences réelles.
          _resoudreSpecVersCompetences(choixUtil).forEach(c => result.resolved.push(c));
        }
        result.slots.push({ slotBrut: specBrute, options: options, choix: choixUtil });
      } else {
        // Spec directe : on déballe.
        _resoudreSpecVersCompetences(specBrute).forEach(c => result.resolved.push(c));
      }
    });
    return result;
  }

  function isInCreation(category, nom) {
    const state = load();
    const list = state[category] || [];
    return list.some(item => item.nom === nom);
  }

  /**
   * Toggle un Avantage.
   * @param {string} nom Nom de l'avantage
   * @param {number} pp  PP dépensés (choisis par le joueur pour les coûts
   *                     variables ; pré-rempli avec le coût suggéré).
   * Renvoie true si l'avantage est désormais présent, false sinon.
   */
  function toggleAvantage(nom, pp) {
    const state = load();
    const list = _ensureList(state, "avantages_choisis");
    const idx = list.findIndex(a => a.nom === nom);
    if (idx >= 0) {
      list.splice(idx, 1);
      save(state);
      return false;
    } else {
      list.push({ nom: nom, pp: parseInt(pp, 10) || 0 });
      save(state);
      return true;
    }
  }

  // Met à jour le coût PP d'un avantage déjà choisi (coûts variables).
  function setAvantagePP(nom, pp) {
    const state = load();
    const list = _ensureList(state, "avantages_choisis");
    const item = list.find(a => a.nom === nom);
    if (item) {
      item.pp = parseInt(pp, 10) || 0;
      save(state);
    }
  }

  function getAvantagePP(nom) {
    const state = load();
    const item = (state.avantages_choisis || []).find(a => a.nom === nom);
    return item ? (item.pp || 0) : null;
  }

  // ===== Compétences : type_cout (base / avancee / hors) =====
  // Calcule l'ensemble des noms de compétences qui sont 'de base' ou 'avancées'
  // dans au moins un des métiers/entraînements choisis par le joueur, plus
  // les spécialisations des écoles choisies (comptées comme 'base').
  // Inclut les options des choix.
  //
  // Le 2e retour `sources` mappe chaque compétence (clé "base:Nom" ou
  // "avancee:Nom") vers la liste des spécialités qui lui donnent accès :
  //   { "base:Athlétisme": ["Métier Soldat", "École Al Aïfa"], ... }
  function getMesCompetencesSets() {
    const state = load();
    const baseSet = new Set();
    const avSet = new Set();
    const sources = {};

    function pushSource(level, nom, sourceLabel) {
      const key = level + ":" + nom;
      if (!sources[key]) sources[key] = [];
      if (sources[key].indexOf(sourceLabel) === -1) sources[key].push(sourceLabel);
    }

    function ajouterDe(source, sourceLabel) {
      (source.competences_base || []).forEach(c => {
        baseSet.add(c); pushSource("base", c, sourceLabel);
      });
      (source.competences_avancees || []).forEach(c => {
        avSet.add(c); pushSource("avancee", c, sourceLabel);
      });
      // Choix : peut être dict (legacy) ou list[dict]
      const choixBase = source.competences_base_choix;
      if (Array.isArray(choixBase)) {
        choixBase.forEach(ch => (ch.options || []).forEach(o => {
          baseSet.add(o); pushSource("base", o, sourceLabel + " (au choix)");
        }));
      } else if (choixBase && choixBase.options) {
        choixBase.options.forEach(o => {
          baseSet.add(o); pushSource("base", o, sourceLabel + " (au choix)");
        });
      }
      const choixAv = source.competences_avancees_choix;
      if (Array.isArray(choixAv)) {
        choixAv.forEach(ch => (ch.options || []).forEach(o => {
          avSet.add(o); pushSource("avancee", o, sourceLabel + " (au choix)");
        }));
      } else if (choixAv && choixAv.options) {
        choixAv.options.forEach(o => {
          avSet.add(o); pushSource("avancee", o, sourceLabel + " (au choix)");
        });
      }
    }

    // Métiers
    const mData = window.METIERS_DATA && window.METIERS_DATA.metiers || [];
    (state.metiers_choisis || []).forEach(m => {
      const src = mData.find(x => x.nom === m.nom);
      if (src) ajouterDe(src, "Métier " + m.nom);
    });
    // Entraînements
    const eData = window.ENTRAINEMENTS_DATA && window.ENTRAINEMENTS_DATA.entrainements || [];
    (state.entrainements_choisis || []).forEach(e => {
      const src = eData.find(x => x.nom === e.nom);
      if (src) ajouterDe(src, "Entraînement " + e.nom);
    });
    // Écoles : leurs `specialisations` sont des compétences de base
    // (sémantique 7ème Mer : compétences enseignées par le style).
    // Gère les choix 'A OU B' via analyserSpecialisationsEcole.
    const ecData = (window.ECOLES_DATA && window.ECOLES_DATA.ecoles) || [];
    const ecCombatData = (window.ECOLES_COMBAT_DATA && window.ECOLES_COMBAT_DATA.ecoles) || [];
    (state.ecoles_choisies || []).forEach(e => {
      const src = ecData.find(x => x.nom === e.nom)
              || ecCombatData.find(x => x.nom === e.nom);
      if (!src) return;
      const label = "École " + (e.type ? "(" + e.type + ") " : "") + e.nom;
      const analyse = analyserSpecialisationsEcole(e, src);
      analyse.resolved.forEach(c => {
        baseSet.add(c);
        pushSource("base", c, label);
      });
    });

    // ===== Bonus d'âge =====
    // 26-35 ans : un Métier au choix (base + avancées comptent comme sources
    //              de compétences, +1 rang offert via getRangsOfferts).
    // 36-50 ans : une École de la Nation d'origine ajoutée comme une école
    //              normale (déjà parcourue ci-dessus dans ecoles_choisies),
    //              donc pas de traitement spécifique ici.
    const ba = state.bonus_age || {};
    if (ba.metier_26_35) {
      const src = mData.find(x => x.nom === ba.metier_26_35);
      if (src) ajouterDe(src, "Bonus âge 26-35 · Métier " + ba.metier_26_35);
    }

    return { base: baseSet, avancee: avSet, sources: sources };
  }

  // ===== Rangs offerts gratuitement =====
  // Chaque source (métier, entraînement) donne ses compétences DE BASE au
  // rang 1 gratuit (règle 7ème Mer). Cumul possible (max 3).
  // Le bonus d'âge "métier au choix" (26-35) et "métier + entraînement"
  // (36-50) offrent en plus +1 rang sur les compétences AVANCÉES du
  // métier/entraînement choisi.
  // Retourne { compNom: nbRangsOfferts }.
  function getRangsOfferts() {
    const state = load();
    const offerts = {};

    function offrir(comp) {
      offerts[comp] = (offerts[comp] || 0) + 1;
      if (offerts[comp] > 3) offerts[comp] = 3;
    }
    function offrirListe(arr) {
      (arr || []).forEach(offrir);
    }

    const mData = (window.METIERS_DATA && window.METIERS_DATA.metiers) || [];
    const eData = (window.ENTRAINEMENTS_DATA && window.ENTRAINEMENTS_DATA.entrainements) || [];

    // Métiers normaux : +1 rang sur leurs compétences de base.
    (state.metiers_choisis || []).forEach(m => {
      const src = mData.find(x => x.nom === m.nom);
      if (src) offrirListe(src.competences_base);
    });
    // Entraînements normaux : +1 rang sur leurs compétences de base.
    (state.entrainements_choisis || []).forEach(en => {
      const src = eData.find(x => x.nom === en.nom);
      if (src) offrirListe(src.competences_base);
    });
    // Écoles (Spadassin / Combat) : +1 rang sur chacune de leurs
    // spécialisations résolues (les slots 'A OU B' non choisis sont ignorés).
    const ecData = (window.ECOLES_DATA && window.ECOLES_DATA.ecoles) || [];
    const ecCombatData = (window.ECOLES_COMBAT_DATA && window.ECOLES_COMBAT_DATA.ecoles) || [];
    (state.ecoles_choisies || []).forEach(e => {
      const src = ecData.find(x => x.nom === e.nom)
              || ecCombatData.find(x => x.nom === e.nom);
      if (!src) return;
      const analyse = analyserSpecialisationsEcole(e, src);
      offrirListe(analyse.resolved);
    });

    // Bonus d'âge 26-35 (Métier) : +1 rang sur base ET avancées.
    // (Le bonus 36-50 = école achetée normalement, déjà comptée plus haut
    //  dans la boucle state.ecoles_choisies.)
    const ba = state.bonus_age || {};
    if (ba.metier_26_35) {
      const src = mData.find(x => x.nom === ba.metier_26_35);
      if (src) {
        offrirListe(src.competences_base);
        offrirListe(src.competences_avancees);
      }
    }

    return offerts;
  }

  function typeCoutCompetence(compNom) {
    const { base, avancee } = getMesCompetencesSets();
    if (base.has(compNom))    return "base";
    if (avancee.has(compNom)) return "avancee";
    return "hors";
  }

  function getCompetenceRang(compNom) {
    const state = load();
    const item = (state.competences_choisies || []).find(c => c.nom === compNom);
    return item ? item.rang : 0;
  }

  function setCompetenceRang(compNom, rang) {
    const state = load();
    if (!Array.isArray(state.competences_choisies)) state.competences_choisies = [];
    const idx = state.competences_choisies.findIndex(c => c.nom === compNom);
    const tc = typeCoutCompetence(compNom);
    if (!rang || rang <= 0) {
      if (idx >= 0) state.competences_choisies.splice(idx, 1);
    } else {
      const entry = { nom: compNom, rang: rang, type_cout: tc };
      if (idx >= 0) state.competences_choisies[idx] = entry;
      else state.competences_choisies.push(entry);
    }
    save(state);
  }

  // Coût total d'une compétence à un certain rang (utile pour preview).
  function coutCompetenceTotal(rang, type_cout) {
    const par_rang = type_cout === "base" ? 1 : type_cout === "avancee" ? 2 : 3;
    return rang * par_rang;
  }

  function reset() {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    // Notifie les autres composants (pp-bar globale, boutons d'ajout, etc.)
    // pour qu'ils se mettent à jour / se cachent.
    window.dispatchEvent(new CustomEvent("creation-state-changed",
      { detail: defaults() }));
  }

  function markStarted() {
    const state = load();
    if (!state._started) {
      state._started = true;
      save(state);
    }
  }

  function isStarted(state) {
    return !!(state && state._started);
  }

  // Calcul du total PP (utilisable depuis n'importe quelle page si besoin)
  function calculerPP(state) {
    state = state || load();
    let total = 0;
    if (state.sorcellerie === "demi-sang") total += 15;
    if (state.sorcellerie === "sang-pur")  total += 25;
    if (state.sorcellerie === "sang-mele") total += 35;
    (state.ecoles_choisies || []).forEach(e => {
      let cout = e.type === "Spadassin" ? 20 : 15;
      if (e.hors_nation) cout += 5;
      total += cout;
    });
    total += (state.metiers_choisis || []).length * 3;
    total += (state.entrainements_choisis || []).length * 3;
    total += (state.langues_choisies || []).length * 1;
    if (state.societe_secrete || state.has_societe_secrete) total += 5;
    // Compétences : on recalcule dynamiquement le type_cout, car le joueur
    // peut avoir ajouté un métier/entraînement APRÈS avoir choisi un rang
    // (ce qui ferait basculer la compétence de 'hors' à 'base'/'avancee').
    // On soustrait aussi les rangs offerts gratuitement (par les métiers
    // normaux sur leurs base, et par les bonus d'âge sur base + avancées).
    const _setsCache = getMesCompetencesSets();
    const _offerts = getRangsOfferts();
    (state.competences_choisies || []).forEach(c => {
      let tc = "hors";
      if (_setsCache.base.has(c.nom)) tc = "base";
      else if (_setsCache.avancee.has(c.nom)) tc = "avancee";
      const pp_par_rang = tc === "base" ? 1 : tc === "avancee" ? 2 : 3;
      const offert = _offerts[c.nom] || 0;
      const rangAchete = Math.max(0, (c.rang || 0) - offert);
      total += pp_par_rang * rangAchete;
    });
    (state.avantages_choisis || []).forEach(a => total += (a.pp || 0));
    // Fallback saisies manuelles
    total += (parseInt(state.pp_avantages, 10) || 0);
    total += (parseInt(state.pp_competences, 10) || 0);
    return total;
  }

  // Abonne `fn` aux changements d'état tant que `node` est affiché. Dès que
  // le nœud a quitté le document (fiche fermée / re-rendue), l'écouteur se
  // retire tout seul : sans cela, chaque fiche ouverte laissait un écouteur
  // (et son DOM) en mémoire jusqu'au rechargement de la page.
  // Le nœud doit être inséré dans la page par l'appelant dans la foulée :
  // on ne tolère « pas encore inséré » que pendant le tour de boucle courant.
  function onChangeWhileConnected(node, fn) {
    let insertionEnCours = true;
    setTimeout(() => { insertionEnCours = false; }, 0);
    function handler(ev) {
      if (!node.isConnected && !insertionEnCours) {
        window.removeEventListener("creation-state-changed", handler);
        return;
      }
      fn(ev);
    }
    window.addEventListener("creation-state-changed", handler);
  }

  // ===== Helper UI : bouton "Ajouter à ma création" =====
  // Crée et renvoie un <button> dont l'apparence et le texte se mettent à jour.
  // categorie = "metiers_choisis" | "entrainements_choisis" | "ecoles_choisies"
  // toggleFn = la fonction toggle correspondante
  // labelAdd / labelRemove = textes des deux états
  function buildToggleButton({ categorie, nom, toggleFn, labelAdd, labelRemove, prix }) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-add-creation";
    function refresh() {
      const isIn = isInCreation(categorie, nom);
      btn.classList.toggle("is-added", isIn);
      btn.innerHTML = isIn
        ? "✓ " + labelRemove + (prix ? " <span class='btn-pp'>(" + prix + " PP)</span>" : "")
        : "+ " + labelAdd + (prix ? " <span class='btn-pp'>(" + prix + " PP)</span>" : "");
    }
    btn.addEventListener("click", () => {
      toggleFn();
      refresh();
    });
    // Réagit aux changements externes (ex: reset depuis la page création)
    onChangeWhileConnected(btn, refresh);
    refresh();
    return btn;
  }

  // Exposition globale
  window.CreationState = {
    STORAGE_KEY,
    PP_BUDGET,
    load,
    save,
    toggleMetier,
    toggleEntrainement,
    toggleEcole,
    toggleAvantage,
    setAvantagePP,
    getAvantagePP,
    isInCreation,
    reset,
    markStarted,
    isStarted,
    calculerPP,
    buildToggleButton,
    onChangeWhileConnected,
    // Compétences
    getMesCompetencesSets,
    getRangsOfferts,
    typeCoutCompetence,
    getCompetenceRang,
    setCompetenceRang,
    coutCompetenceTotal,
    // Écoles : spécialisations 'A OU B'
    analyserSpecialisationsEcole,
    // Mapping Nation officielle ↔ équivalents écoles
    NATION_ALIASES_ECOLES,
    nationsCandidatesEcoles,
    ecoleAppartientNation,
  };
})();
