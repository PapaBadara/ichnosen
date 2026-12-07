# Maquettes — pistes de refonte visuelle

Ce dossier contient des captures d'écran de maquettes (`1.png` → `4.png`) proposant
des évolutions visuelles pour Ichnosen. Comparées à l'état actuel de l'application
(déjà en thème sombre, cuivre, police Fraunces), elles confirment surtout la
direction déjà prise et affinent certains détails plutôt qu'elles n'imposent une
refonte complète.

## Lot 🟢 — en cours d'implémentation

Risque faible : composants déjà en place, pas de régression attendue.

- **Navigation en pilule flottante** (`web/src/components/Navbar.tsx` /
  `navbar.css` pour les pages de la base, `web/src/pages/Landing.tsx` /
  `landing.css` pour la page d'accueil publique) : la barre passe d'une bande
  pleine largeur à bordure basse à une pilule flottante (bordure complète, coins
  très arrondis, marge avec les bords de l'écran) — cf. captures 2, 3, 4.
- **Cartes KPI et graphiques** (`KpiCard.tsx`, `ChartCard.tsx`) : remplacement de
  la barre cuivre à gauche par une bordure fine + léger glow, pour se rapprocher
  des cartes de la capture 4.
- **Icône sur les vignettes de spécimens** (page d'accueil) : ajout d'une flèche
  (↗) en haut à droite de chaque vignette, cf. capture 2.

Responsive : la pilule de navigation garde son menu hamburger sous 900px (pages
de la base) / 640px (accueil) ; le panneau déroulant du menu épouse désormais la
largeur de la pilule plutôt que toute la largeur de l'écran.

## Lot 🟡 — à discuter avant de lancer

- **Hero plein écran « Ichnosen »** (capture 1) : grand logotype + photo macro
  de fossile en fond, dégradé diagonal. Demande une photo adaptée : nos clichés
  actuels sont des vues MEB sur fond neutre, pas des gros plans dramatiques —
  à trouver ou recadrer avant de coder la section.
- **Barre d'échelle sur les vignettes** (capture 2) : purement décorative, car
  aucune donnée d'échelle réelle par spécimen n'existe dans la base actuelle.
  Faisable comme simple élément graphique, mais ne doit pas laisser croire à
  une mesure réelle.

## Lot 🔴 — non retenu en l'état

- **Remplacement du tableau du catalogue** par la liste à tags + panneau de
  détail fixe (capture 3) : reviendrait sur le travail récent de pagination,
  filtres et version mobile du tableau (commit `3af686b`). On peut en revanche
  reprendre l'esprit du panneau de détail (miniature + classification) sans
  toucher au tableau existant, si besoin plus tard.
