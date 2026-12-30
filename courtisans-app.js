/*
 * courtisans-app.js — pages « Écoles de Courtisan » et « Techniques de Courtisan ».
 * Une seule logique (règles en tête, filtres, grille) ; ce qui change d'une page
 * à l'autre tient dans PAGES. Les fiches s'ouvrent via cross-modal.js.
 */
(function () {
  "use strict";
  const data = window.COURTISANS_DATA;
  if (!data) {
    document.body.innerHTML = "<p style='padding:2rem;color:#8b3a3a'>Erreur : courtisans.js introuvable.</p>";
    return;
  }

  // Même normalisation que cross-modal.js (accents, ligatures, apostrophes), plus
  // le ł polonais, qu'aucun clavier français ne tape : « posel » trouve « Poseł ».
  function normalize(s) {
    return (s || "").toString()
      .replace(/\u0153/g, "oe").replace(/\u0152/g, "OE")
      .replace(/\u00e6/g, "ae").replace(/\u00c6/g, "AE")
      .replace(/\u0142/g, "l").replace(/\u0141/g, "L")
      .replace(/[\u2018\u2019\u02bc\u0060]/g, "'")
      .normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function el(tag, attrs, children) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k.startsWith("on") && typeof attrs[k] === "function") e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] === true) e.setAttribute(k, "");
      else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
    }
    if (children != null) {
      if (!Array.isArray(children)) children = [children];
      for (const c of children) { if (c == null) continue; e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }
    }
    return e;
  }
  function compareFR(a, b) { return a.localeCompare(b, "fr", { sensitivity: "base" }); }
  function pluriel(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }
  function badge(texte) { return el("span", { class: "badge nation" }, texte); }

  // « Offensive (sans jet) » → Offensive ; « Défensive puis offensive » → les deux.
  function typesDe(t) {
    return t.type.replace(/\s*\(.*\)$/, "").split(" puis ")
      .map(x => x.charAt(0).toUpperCase() + x.slice(1));
  }
  function nomTechnique(t) { return t.nom + (t.variante ? " (" + t.variante + ")" : ""); }

  const PAGES = {
    "ecoles-courtisan": {
      type: "ecole_courtisan", mot: "école", aria: "Voir le détail de l’école ",
      items: data.ecoles,
      regles: data.regles_ecoles,
      filtres: [
        // Ordre géographique du recueil, Théah puis au-delà.
        { id: "filter-regions", valeurs: e => [e.region], groupe: e => e.partie },
        { id: "filter-metiers", valeurs: e => e.metiers, tri: compareFR },
      ],
      texte: e => [e.nom, e.nation, e.region, ...e.metiers, ...e.competences_influence,
        ...e.competences_au_choix, ...e.techniques.map(nomTechnique), e.citation,
        ...e.description, ...Object.values(e.niveaux), ...e.notes],
      sousTitre: e => e.metiers.join(", "),
      badges: e => [badge(e.nation)],
    },
    "techniques-courtisan": {
      type: "technique_courtisan", mot: "technique", aria: "Voir le détail de la technique ",
      items: data.techniques,
      regles: data.regles_techniques,
      filtres: [{ id: "filter-types", valeurs: typesDe, tri: compareFR }],
      texte: t => [t.nom, t.type, t.ecoles_texte, ...t.ecoles.map(r => r.nom), t.citation, ...t.description],
      sousTitre: t => t.ecoles_texte ? "Toutes les écoles"
        : pluriel(t.ecoles.length, "école") + " enseignante" + (t.ecoles.length > 1 ? "s" : ""),
      badges: t => [badge(t.type)],
    },
  };
  const page = PAGES[document.body.dataset.page];
  if (!page) return;

  // ===== Règles (en tête de page, avant la liste) =====
  // Seul balisage présent dans les textes de règles : **gras**.
  function gras(texte) {
    return texte.split("**").map((bout, i) => i % 2 ? el("strong", null, bout) : bout);
  }
  function tableau(lignes) {
    return el("div", { class: "regles-tableau" }, el("table", { class: "technique-table" }, [
      el("thead", null, el("tr", null, lignes[0].map(c => el("th", { scope: "col" }, c)))),
      el("tbody", null, lignes.slice(1).map(l => el("tr", null, l.map(c => el("td", null, c))))),
    ]));
  }
  function bloc(b) {
    if (b.type === "table") return tableau(b.lignes);
    if (b.type === "liste") return el("ul", null, b.items.map(i => el("li", null, gras(i))));
    return el("p", null, gras(b.texte));
  }
  function buildRegles() {
    const section = document.getElementById("regles");
    section.appendChild(el("details", { class: "regles-pli", open: true }, [
      el("summary", null, "Règles"),
      el("div", { class: "regles-corps" }, page.regles.map(r =>
        el("section", { class: "regle", id: "regle-" + window.crossModalSlugify(r.titre) }, [
          el("h3", null, r.titre), ...r.blocs.map(bloc),
        ]))),
    ]));
    if (page.type !== "ecole_courtisan") return;
    // Vue d'ensemble : reconstruite depuis les fiches, donc toujours d'accord avec
    // elles. Les techniques communes à toutes les écoles sont dans la note.
    const communes = new Set(data.techniques.filter(t => t.ecoles_texte).map(t => t.nom));
    section.appendChild(el("details", { class: "regles-pli" }, [
      el("summary", null, "Vue d’ensemble"),
      tableau([data.vue_ensemble.colonnes].concat(data.ecoles.map(e => [
        window.buildCrossLink("ecole_courtisan", e.nom), e.nation, e.metiers.join(", "),
        e.techniques.filter(t => !communes.has(t.nom)).map(t => t.nom).join(", "),
      ]))),
      el("p", null, data.vue_ensemble.note),
    ]));
  }

  // ===== Grille =====
  const items = page.items.slice().sort((a, b) => compareFR(a.nom, b.nom))
    .map(item => ({ item, texte: normalize(page.texte(item).filter(Boolean).join(" ")) }));
  const state = { search: "", choix: page.filtres.map(() => new Set()) };

  function correspond(x) {
    return x.texte.includes(normalize(state.search)) &&
      page.filtres.every((f, i) => state.choix[i].size === 0 ||
        f.valeurs(x.item).some(v => state.choix[i].has(v)));
  }
  function renderCard(item) {
    // resetStack : la fiche ouverte depuis la grille démarre une nouvelle pile.
    const ouvrir = () => window.openItem(page.type, item, { resetStack: true });
    return el("li", {
      class: "ecole-card", tabindex: "0", role: "button", "aria-label": page.aria + item.nom,
      onclick: ouvrir,
      onkeydown: (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ouvrir(); } },
    }, [
      el("h2", null, item.nom),
      el("p", { class: "arme" }, page.sousTitre(item)),
      el("div", { class: "badges" }, page.badges(item)),
    ]);
  }
  function renderGrid() {
    const vus = items.filter(correspond);
    document.getElementById("courtisans-grid").replaceChildren(...vus.map(x => renderCard(x.item)));
    document.getElementById("empty-state").hidden = vus.length > 0;
    document.getElementById("results-count").textContent =
      pluriel(vus.length, page.mot) + (vus.length ? " sur " + items.length : "");
    const actifs = state.choix.reduce((n, s) => n + s.size, state.search ? 1 : 0);
    const compteur = document.getElementById("filters-active-count");
    compteur.textContent = actifs;
    compteur.hidden = actifs === 0;
  }

  // ===== Filtres =====
  function buildFiltre(f, choix) {
    const conteneur = document.getElementById(f.id);
    const comptes = new Map(); // valeur → { n, groupe }, dans l'ordre des données
    for (const item of page.items) {
      for (const v of f.valeurs(item)) {
        if (!comptes.has(v)) comptes.set(v, { n: 0, groupe: f.groupe && f.groupe(item) });
        comptes.get(v).n++;
      }
    }
    const valeurs = [...comptes.keys()];
    if (f.tri) valeurs.sort(f.tri);
    let groupe;
    for (const v of valeurs) {
      const c = comptes.get(v);
      if (c.groupe && c.groupe !== groupe) {
        groupe = c.groupe;
        conteneur.appendChild(el("h4", { class: "filter-sous-titre" }, groupe));
      }
      conteneur.appendChild(el("label", null, [
        el("input", {
          type: "checkbox", value: v,
          onchange: (ev) => { if (ev.target.checked) choix.add(v); else choix.delete(v); renderGrid(); },
        }),
        el("span", null, v),
        el("span", { class: "count" }, "(" + c.n + ")"),
      ]));
    }
  }
  function wireEvents() {
    const search = document.getElementById("search");
    let timer = null;
    search.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => { state.search = search.value.trim(); renderGrid(); }, 120);
    });
    document.getElementById("reset-filters").addEventListener("click", () => {
      state.search = search.value = "";
      state.choix.forEach(s => s.clear());
      document.querySelectorAll(".checkbox-list input").forEach(c => { c.checked = false; });
      renderGrid();
    });
    const toggle = document.getElementById("filters-toggle");
    toggle.addEventListener("click", () => {
      const open = document.getElementById("filters").classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  buildRegles();
  page.filtres.forEach((f, i) => buildFiltre(f, state.choix[i]));
  wireEvents();
  renderGrid();
})();
