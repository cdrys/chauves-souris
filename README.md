# Atlas des pressions nocturnes - chauves-souris et aménagement du territoire en Languedoc-Roussillon

Maquette cliquable d'une application de webmapping sur les **chauves-souris et les pressions nocturnes en Languedoc-Roussillon** (pollution lumineuse, bruit nocturne, éoliennes), destinée aux élus et aux aménageurs.

Projet de l'UE Webmapping - Master 2 OTG, Université de Strasbourg.
Auteures : CHADRYS Camille et OSTERMANN Hélène.

> **Problématique** : dans quelle mesure la pollution lumineuse, le bruit nocturne et le développement de l'éolien depuis 2006 affectent-ils les territoires des chauves-souris en Languedoc-Roussillon, et quelles continuités nocturnes faut-il préserver en priorité ?

⚠️ Il s'agit d'une **maquette** : la carte est un fond schématique et les valeurs entre crochets (`[N]`, `[valeur]`…) sont des emplacements réservés. Elle ne contient aucune donnée réelle.

## Pages

| Fichier | Onglet | Contenu |
|---|---|---|
| `index.html` | Présentation | Problématique, recherche de commune, pressions étudiées, mode d'emploi |
| `exploration.html` | Exploration | Carte interactive, gestionnaire de couches, curseur temporel, indicateurs, fiche commune, visite guidée, mode daltonisme |
| `interpretation.html` | Interprétation | Clés de lecture, sensibilité des groupes aux pressions, fiches espèces |
| `donnees.html` | Données et méthode | Sources, accès aux données, téléchargement des indicateurs, traitements, précautions |

`runtime.js` est un petit script commun (sans bibliothèque externe) qui affiche chaque page et gère les interactions.

## Voir la maquette

- **En local** : les pages s'ouvrent dans un navigateur. Si un navigateur bloque l'ouverture directe des fichiers, lancer un petit serveur dans le dossier :
  ```bash
  python3 -m http.server 8000
  ```
  puis ouvrir http://localhost:8000.
- **En ligne avec GitHub Pages** : dans le dépôt, *Settings → Pages → Build and deployment*, choisir *Deploy from a branch*, la branche `main` et le dossier `/ (root)`. La maquette sera publiée à l'adresse `https://<utilisateur>.github.io/<nom-du-depot>/`.

## Choix de conception

- Couches regroupées par thème selon la problématique : chauves-souris, pressions nocturnes, continuités, contexte.
- Code couleur repris des conventions (trame verte, trame noire, Natura 2000, pollution lumineuse en couleurs chaudes, conflits en rouge) et identique entre la carte et les graphiques.
- Palette adaptée au daltonisme (Okabe-Ito) activable en un clic ; chaque couche se distingue aussi par sa forme.
- Données sensibles (gîtes, observations) diffusées uniquement de façon agrégée (mailles de 10 km, centroïdes).

## Aide à la décision

- La couche « Où agir en priorité ? » classe les communes pour l'éclairage public. Une commune est classée si au moins une espèce qui fuit la lumière (rhinolophes, murins, oreillards, barbastelle) y a été observée et si une partie de ses corridors SRCE est éclairée vers 1 h 30. Les communes classées sont réparties en trois tiers selon cette part (priorité 1 à 3). Règle détaillée sur `donnees.html#priorite`.
- Chaque piste d'action de la fiche indique le levier juridique de la commune (pouvoir de police du maire, OAP du PLU, avis sur l'autorisation environnementale, évaluation des incidences Natura 2000) et sa source scientifique.
- Le bouton « Note d'aide à la décision (PDF) » produit une note de 3 pages (4 avec une simulation) : synthèse, diagnostic, évolution, pistes et leviers, cadre réglementaire, méthode et références.

## Charte graphique

- Charte sobre inspirée des portails publics de données (bandeau d'information, en-tête avec nom du projet, navigation soulignée, pied de page à trois colonnes), sans reprendre l'identité de l'État : ni Marianne, ni bloc-marque, ni police Marianne, réservés aux services de l'État.
- Couleurs : bleu nuit `#14213D` (bandeau, titres), bleu `#1D4E89` (liens, boutons), fonds neutres `#F6F7F9`, bordures `#DDE2E8`. Les couleurs des couches (lumière, corridors, éoliennes) ne changent pas.
- Typographie unique : Inter.

## Sources des données prévues

GBIF (observations), GCLR (gîtes), PICTO-Occitanie (Plan national d'actions, pollution lumineuse, parcs éoliens, bruit nocturne, trame noire, Natura 2000), SRCE Languedoc-Roussillon (trame verte et bleue), INPN (fiches espèces), IGN Admin Express (limites communales).

## Outils

Maquette conçue avec l'aide d'un outil d'IA (Claude, Anthropic), puis relue et ajustée par les auteurs.


## Données de la carte (dossier `data`)

La carte de la page Exploration lit ses données dans un dossier `data/` placé à la racine du dépôt,
à côté des fichiers `.html`. Ce dossier se remplit avec le contenu de `donnees_propres/site_data/`
produit par la cellule 15 du notebook de nettoyage :

- `manifeste.json` : limites des images, légendes et séries des graphiques ;
- `departements.geojson`, `communes.geojson`, `natura2000.geojson`, `corridors.geojson`,
  `parcs_eoliens.geojson`, `mailles.geojson` ;
- `lumiere_<année>_normal.png` et `lumiere_<année>_cvd.png` (2012-2025) ;
- `bruit_lnight.geojson` : zones de bruit nocturne par seuil de 5 dB (cellule 15 bis ; à défaut, le site affiche l’ancienne image `bruit_lnight.png`).

La carte ne fonctionne qu'en ligne (GitHub Pages) ou via un petit serveur local
(`python3 -m http.server` dans le dossier du site, puis http://localhost:8000) :
un fichier ouvert directement depuis l'ordinateur ne peut pas lire le dossier `data`.

Fond de carte : © OpenStreetMap, © CARTO. Bibliothèque de carte : Leaflet 1.9.4.
