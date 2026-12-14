# Atlas des pressions nocturnes

Chauves-souris et aménagement du territoire en Languedoc-Roussillon : un outil d'aide à la décision pour les élus, les services techniques et les aménageurs.

Projet de l'UE Webmapping, Master Géomatique, Université de Strasbourg (2026).
Auteures : CHADRYS Camille et OSTERMANN Hélène. Site en ligne : https://cdrys.github.io/chauves-souris/

> **Problématique** : dans quelle mesure nos infrastructures fragmentent-elles la nuit des chauves-souris ?

Ce n'est pas un site officiel : les résultats sont indicatifs et ne remplacent ni un inventaire de terrain, ni l'avis des services de l'État.

## Pages

| Fichier | Onglet | Contenu |
|---|---|---|
| `index.html` | Présentation | Recherche d'une commune ou d'une intercommunalité, chiffres clés, mode d'emploi, questions fréquentes des élus, ressources |
| `exploration.html` | Exploration | Carte interactive, couches, curseur 2006-2025, fiche commune (diagnostic, évolution, simulation), fiche intercommunale, comparaison, notes PDF |
| `interpretation.html` | Interprétation | Clés de lecture, sensibilité des groupes d'espèces, « Qui décide quoi ? », fiches espèces |
| `donnees.html` | Données et méthode | Sources, traitements, limites, règle de classement des priorités, hypothèses du simulateur, téléchargement, outils existants |
| `pour-les-petits.html` | Sensibiliser les habitants | Outils pour expliquer la décision aux habitants, lien vers le site pour enfants `pipa-la-chauve-souris/` |

`runtime.js` est un petit script commun (sans bibliothèque externe) qui affiche chaque page et gère les interactions.

## Voir le site

- **En local** : lancer `python3 -m http.server 8000` dans le dossier, puis ouvrir http://localhost:8000 (un fichier ouvert directement ne peut pas lire le dossier `data`).
- **En ligne** : GitHub Pages, branche `main`, dossier `/ (root)`.

## Aide à la décision

- La couche « Où agir en priorité ? » classe les communes pour l'éclairage public. Une commune est classée si au moins une espèce qui fuit la lumière (rhinolophes, murins, oreillards, barbastelle) y a été observée et si une partie de ses corridors SRCE est éclairée vers 1 h 30. Les communes classées sont réparties en trois tiers selon cette part (priorité 1 à 3). Règle détaillée sur `donnees.html#priorite`.
- Chaque piste d'action de la fiche indique le levier juridique (pouvoir de police du maire, OAP du PLU, avis sur l'autorisation environnementale, évaluation des incidences Natura 2000) et sa source scientifique.
- La fiche commune s'exporte en note communale de 3 pages (4 avec une simulation) ; la fiche intercommunale s'exporte en note intercommunale avec le classement de toutes ses communes. Les notes suivent une mise en page de note technique : titres numérotés, tableaux à filets, texte en noir et une seule couleur d'accent.

## Charte graphique

- Charte sobre, proche des portails publics de données (bandeau d'information, nom du site en toutes lettres, menu souligné, fil d'Ariane, pied de page avec plan du site), sans reprendre l'identité de l'État : ni Marianne, ni bloc-marque, ni police Marianne, réservés aux services de l'État.
- Police : Source Sans 3. Bleu `#1D4E89` pour les liens, boutons et filets ; textes `#1E1E1E` ; angles droits ; sections séparées par des filets plutôt que des cadres.
- Les couleurs des couches (lumière, corridors, éoliennes) et la palette pour daltoniens (Okabe-Ito) ne changent pas. Le site pour enfants garde son propre style.

## Sources des données

GBIF (observations 2006-2025), NASA Black Marble (lumière 2012-2025), PICTO-Occitanie (parcs éoliens, bruit nocturne, Plan national d'actions, Natura 2000, limites communales), SRCE Languedoc-Roussillon (corridors), GCLR et INPN (gîtes suivis), INPN et Liste rouge France 2017 (espèces), DGCL via Etalab (intercommunalités au 1er janvier 2026). Détail et licences sur la page Données et méthode.

## Outils

Le développement du site a été assisté par un outil d'intelligence artificielle générative (Claude, Anthropic). Le choix du sujet, des données et des méthodes, la vérification des sources et la validation des contenus relèvent des auteures.

## Données de la carte (dossier `data`)

La carte de la page Exploration lit ses données dans un dossier `data/` placé à la racine du dépôt,
à côté des fichiers `.html`. Ce dossier se remplit avec le contenu de `donnees_propres/site_data/`
produit par la cellule 15 du notebook de nettoyage :

- `manifeste.json` : limites des images, légendes et séries des graphiques ;
- `departements.geojson`, `communes.geojson`, `natura2000.geojson`, `corridors.geojson`,
  `parcs_eoliens.geojson`, `mailles.geojson` ;
- `lumiere_<année>_normal.png` et `lumiere_<année>_cvd.png` (2012-2025) ;
- `bruit_lnight.geojson` : zones de bruit nocturne par seuil de 5 dB (cellule 15 bis ; à défaut, le site affiche l’ancienne image `bruit_lnight.png`) ;
- `intercommunalites.json` : rattachement de chaque commune à son intercommunalité (cellule 15 ter).

La carte ne fonctionne qu'en ligne (GitHub Pages) ou via un petit serveur local
(`python3 -m http.server` dans le dossier du site, puis http://localhost:8000) :
un fichier ouvert directement depuis l'ordinateur ne peut pas lire le dossier `data`.

Fond de carte : © OpenStreetMap, © CARTO. Bibliothèque de carte : Leaflet 1.9.4.
