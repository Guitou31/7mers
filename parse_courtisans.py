# -*- coding: utf-8 -*-
r"""Importe les écoles et techniques de courtisan depuis le Markdown de Guillaume.

Usage :  python parse_courtisans.py ["chemin\du\fichier.md"] [--ecraser]
Sortie : courtisans.json + courtisans.js (window.COURTISANS_DATA)

Les textes sont repris tels quels : le script découpe, il ne reformule rien, et
s'arrête à la moindre incohérence (école ou technique inconnue, compte inexact,
tableau d'ensemble qui contredit une fiche…).

Import initial uniquement : les corrections suivantes se font directement dans
courtisans.json et courtisans.js. Relancer l'import les effacerait, d'où --ecraser.

Les données sont volontairement séparées de ecoles.json : sept techniques de
courtisan portent le nom d'une technique de combat sans avoir le même contenu.
"""
import json
import os
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
if os.path.exists(os.path.join(ICI, "courtisans.json")) and "--ecraser" not in sys.argv:
    sys.exit("courtisans.json existe déjà et a pu être corrigé à la main : ajouter --ecraser pour le remplacer.")
ARGS = [a for a in sys.argv[1:] if a != "--ecraser"]
SOURCE = ARGS[0] if ARGS else os.path.normpath(os.path.join(
    ICI, "..", "..", "..", "Courtisans - consignes et contenu pour le site.md"))

NB_ECOLES, NB_TECHNIQUES = 38, 40
GRADES = {"Apprenti": "apprenti", "Compagnon": "compagnon", "Maître": "maitre"}
COMMUNES = ("Exploiter les faiblesses", "Voir le style")


def exiger(condition, message):
    if not condition:
        sys.exit("ERREUR : " + message)


def sections(lignes, niveau):
    """Découpe en [(titre, lignes)] sur les titres « # » du niveau demandé.
    Les lignes situées avant le premier titre sont rendues sous le titre None."""
    prefixe = "#" * niveau + " "
    out = [(None, [])]
    for ligne in lignes:
        if ligne.startswith(prefixe):
            out.append((ligne[len(prefixe):].strip(), []))
        else:
            out[-1][1].append(ligne)
    return out


def paragraphes(lignes):
    """Regroupe les lignes en paragraphes (séparés par des lignes vides)."""
    out, courant = [], []
    for ligne in list(lignes) + [""]:
        if ligne.strip():
            courant.append(ligne.strip())
        elif courant:
            out.append(" ".join(courant))
            courant = []
    return out


def cellules(ligne):
    return [c.strip() for c in ligne.strip().strip("|").split("|")]


def lire_tableau(lignes):
    rangees = [cellules(l) for l in lignes if l.lstrip().startswith("|")]
    entete = [c.replace("**", "") for c in rangees[0]]
    return [entete] + rangees[2:]  # rangees[1] = ligne de tirets


def lire_regles(lignes):
    """Règles d'une page : [{titre, blocs: [{type: p|liste|table, …}]}].
    Le gras (**…**) est conservé, c'est la page qui le met en forme."""
    regles = []
    for titre, corps in sections(lignes, 3):
        if titre is None:
            exiger(not paragraphes(corps), "texte de règle sans titre")
            continue
        blocs = []
        for morceau in re.split(r"\n\s*\n", "\n".join(corps).strip()):
            if morceau.startswith("- "):
                if not blocs or blocs[-1]["type"] != "liste":
                    blocs.append({"type": "liste", "items": []})
                blocs[-1]["items"].append(morceau[2:].strip())
            elif morceau.startswith("|"):
                blocs.append({"type": "table", "lignes": lire_tableau(morceau.split("\n"))})
            else:
                blocs.append({"type": "p", "texte": " ".join(morceau.split("\n"))})
        regles.append({"titre": titre, "blocs": blocs})
    return regles


def separer(corps):
    """Sépare l'encadré (« > … ») du texte courant."""
    # Hors encadré, on garde une ligne vide : deux encadrés voisins restent séparés.
    encadre = [re.sub(r"^>\s?", "", l) if l.startswith(">") else "" for l in corps]
    texte = [l for l in corps if not l.startswith(">")]
    return paragraphes(encadre), paragraphes(texte)


def citation_de(p):
    m = re.fullmatch(r"\*(«.*»)\*", p)
    return m.group(1) if m else None


def liste(texte):
    return [x.strip() for x in texte.split(",")]


def lire_ecole(nom, corps, partie, region):
    encadre, texte = separer(corps)
    e = {"nom": nom, "partie": partie, "region": region}
    for p in encadre:
        m = re.fullmatch(r"\*\*(.+?)\s:\*\*\s(.+)", p)
        if not m:
            exiger(citation_de(p), f"{nom} : ligne d'encadré non reconnue : {p}")
            e["citation"] = citation_de(p)
            continue
        cle, val = m.group(1), m.group(2)
        if cle == "Nation":
            e["nation"] = val
        elif cle == "Métiers":
            e["metiers"] = liste(val)
        elif cle == "Compétences d’Influence":
            fixes, _, choix = re.sub(r"\s", " ", val).partition(" ; au choix : ")
            e["competences_influence"] = liste(fixes)
            e["competences_au_choix"] = liste(choix) if choix else []
        elif cle == "Techniques oratoires":
            e["techniques"] = []
            for t in liste(val):
                mt = re.fullmatch(r"(.+?) \((.+)\)", t)
                e["techniques"].append({"nom": mt.group(1), "variante": mt.group(2)} if mt else {"nom": t})
        else:
            exiger(False, f"{nom} : champ inconnu « {cle} »")
    e["description"], e["niveaux"], e["notes"] = [], {}, []
    for p in texte:
        m = re.match(r"\*\*(Apprenti|Compagnon|Maître)\.\*\*\s", p)
        if m:
            e["niveaux"][GRADES[m.group(1)]] = p[m.end():]
        elif e["niveaux"]:
            exiger("maitre" in e["niveaux"], f"{nom} : paragraphe intercalé entre deux grades")
            e["notes"].append(p)
        else:
            e["description"].append(p)
    for champ in ("nation", "metiers", "competences_influence", "techniques", "citation", "description"):
        exiger(e.get(champ), f"{nom} : champ « {champ} » manquant")
    exiger(len(e["niveaux"]) == 3, f"{nom} : il manque un grade")
    exiger(len(e["techniques"]) == 5, f"{nom} : {len(e['techniques'])} techniques au lieu de 5")
    exiger(e["techniques"][-1]["nom"] == "Voir le style", f"{nom} : « Voir le style » n'est pas en dernier")
    return e


def lire_ecoles_enseignantes(nom, texte, noms_ecoles):
    """« Kavi, style Damu, Losejas » : les noms contiennent des virgules, on
    reconnaît donc les écoles par leur nom plutôt que de couper aux virgules."""
    out, reste = [], texte
    while reste:
        trouve = next((n for n in noms_ecoles if reste.startswith(n)), None)
        exiger(trouve, f"{nom} : école non reconnue à partir de « {reste} »")
        reste = reste[len(trouve):]
        ref = {"nom": trouve}
        m = re.match(r" \((.+?)\)", reste)
        if m:
            ref["precision"] = m.group(1)
            reste = reste[m.end():]
        out.append(ref)
        exiger(not reste or reste.startswith(", "), f"{nom} : séparateur inattendu avant « {reste} »")
        reste = reste[2:]
    return out


def lire_technique(nom, corps, noms_ecoles):
    encadre, texte = separer(corps)
    m = re.fullmatch(r"\*\*Type\s:\*\*\s(.+?)\s·\s\*\*Écoles\s:\*\*\s(.+)", encadre[0])
    exiger(m, f"{nom} : ligne « Type · Écoles » non reconnue")
    t = {"nom": nom, "type": m.group(1)}
    if m.group(2).startswith("toutes"):
        t["ecoles_texte"] = m.group(2)
        t["ecoles"] = []
    else:
        t["ecoles"] = lire_ecoles_enseignantes(nom, m.group(2), noms_ecoles)
    exiger(len(encadre) <= 2, f"{nom} : encadré trop long")
    if len(encadre) == 2:
        exiger(citation_de(encadre[1]), f"{nom} : citation non reconnue")
        t["citation"] = citation_de(encadre[1])
    t["description"] = texte
    exiger(texte, f"{nom} : description vide")
    return t


# ------------------------------------------------------------------- Lecture
lignes = open(SOURCE, encoding="utf-8").read().replace("\r\n", "\n").split("\n")
pages = {t: c for t, c in sections(lignes, 1) if t}
page1 = sections(pages["PAGE 1 — Écoles de Courtisan"], 2)
page2 = sections(pages["PAGE 2 — Techniques de Courtisan"], 2)
page1 = [(t, [l for l in c if l.strip() != "---"]) for t, c in page1]

regles_ecoles, regles_techniques, ecoles, techniques = [], [], [], []
vue, vue_note = [], ""
for titre, corps in page1:
    if titre == "Règles":
        regles_ecoles = lire_regles(corps)
    elif titre == "Vue d’ensemble":
        vue = lire_tableau(corps)
        notes = paragraphes([l for l in corps if not l.startswith("|")])
        exiger(len(notes) == 1, "Vue d'ensemble : une seule phrase attendue sous le tableau")
        vue_note = notes[0]
    elif titre and titre.startswith("Écoles d"):
        for region, bloc in sections(corps, 3):
            for nom, fiche in sections(bloc, 4):
                if nom:
                    ecoles.append(lire_ecole(nom, fiche, titre, region))
    else:
        exiger(titre is None, f"PAGE 1 : section inconnue « {titre} »")

noms_ecoles = sorted((e["nom"] for e in ecoles), key=len, reverse=True)
for titre, corps in page2:
    if titre == "Règles":
        regles_techniques = lire_regles(corps)
    elif titre == "Liste des techniques":
        techniques = [lire_technique(n, c, noms_ecoles) for n, c in sections(corps, 3) if n]
    else:
        exiger(titre is None, f"PAGE 2 : section inconnue « {titre} »")

# ---------------------------------------------------------------- Contrôles
exiger(len(ecoles) == NB_ECOLES, f"{len(ecoles)} écoles au lieu de {NB_ECOLES}")
exiger(len(techniques) == NB_TECHNIQUES, f"{len(techniques)} techniques au lieu de {NB_TECHNIQUES}")
exiger(regles_ecoles and regles_techniques and vue, "règles ou vue d'ensemble manquantes")

noms_t = {t["nom"] for t in techniques}
metiers = {m["nom"] for m in json.load(open(os.path.join(ICI, "metiers.json"), encoding="utf-8"))["metiers"]}
comps = {c["nom"] for c in json.load(open(os.path.join(ICI, "competences.json"), encoding="utf-8"))["competences"]}
for e in ecoles:
    for t in e["techniques"]:
        exiger(t["nom"] in noms_t, f"{e['nom']} : technique inconnue « {t['nom']} »")
    for m in e["metiers"]:
        exiger(m in metiers, f"{e['nom']} : métier absent de metiers.json « {m} »")
    for c in e["competences_influence"] + e["competences_au_choix"]:
        exiger(c in comps, f"{e['nom']} : compétence absente de competences.json « {c} »")

# Techniques ↔ écoles : les deux listes doivent dire la même chose. (Une école
# citée avec une précision enseigne la technique hors de ses cinq techniques.)
for t in techniques:
    if t.get("ecoles_texte"):
        exiger(t["nom"] in COMMUNES, f"{t['nom']} : « toutes » inattendu")
        continue
    annonce = {r["nom"] for r in t["ecoles"] if not r.get("precision")}
    reel = {e["nom"] for e in ecoles if any(x["nom"] == t["nom"] for x in e["techniques"])}
    exiger(annonce == reel, f"{t['nom']} : écoles annoncées ≠ fiches : {sorted(annonce ^ reel)}")

# Vue d'ensemble : elle est reconstruite par la page à partir des fiches ; on
# vérifie ici que le tableau du fichier dit exactement la même chose.
attendu = [[e["nom"], e["nation"], ", ".join(e["metiers"]),
            ", ".join(t["nom"] for t in e["techniques"] if t["nom"] not in COMMUNES)] for e in ecoles]
# (L'ordre des techniques peut différer : la page suit celui de la fiche.)
for a, b in zip(attendu, vue[1:]):
    exiger(a[:3] == b[:3] and sorted(liste(a[3])) == sorted(liste(b[3])),
           f"Vue d'ensemble ≠ fiche :\n  fiche   {a}\n  tableau {b}")
    if a[3] != b[3]:
        print(f"note : {a[0]}, ordre des techniques différent dans le tableau ({b[3]})")
exiger(len(vue) - 1 == len(ecoles), "Vue d'ensemble : nombre de lignes inexact")

# Aucun balisage Markdown ne doit subsister hors des règles.
def textes(v):
    if isinstance(v, str):
        yield v
    elif isinstance(v, (list, dict)):
        for x in (v.values() if isinstance(v, dict) else v):
            yield from textes(x)


for objet in ecoles + techniques:
    for x in textes(objet):
        exiger(not re.search(r"[*~<>\\_`#]", x), f"{objet['nom']} : balisage restant dans « {x[:80]} »")

# ------------------------------------------------------------------- Écriture
donnees = {
    "_meta": {
        "source": os.path.basename(SOURCE),
        "nb_ecoles": len(ecoles),
        "nb_techniques": len(techniques),
    },
    "regles_ecoles": regles_ecoles,
    "vue_ensemble": {"colonnes": vue[0], "note": vue_note},
    "regles_techniques": regles_techniques,
    "ecoles": ecoles,
    "techniques": techniques,
}
texte = json.dumps(donnees, ensure_ascii=False, indent=2)
open(os.path.join(ICI, "courtisans.json"), "w", encoding="utf-8", newline="\n").write(texte + "\n")
open(os.path.join(ICI, "courtisans.js"), "w", encoding="utf-8", newline="\n").write(
    "// Généré par parse_courtisans.py depuis courtisans.json — garder les deux fichiers identiques\n"
    "window.COURTISANS_DATA = " + texte + ";\n")
print(f"{len(ecoles)} écoles, {len(techniques)} techniques, "
      f"{len(regles_ecoles)} + {len(regles_techniques)} règles : contrôles passés.")
