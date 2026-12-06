# DevMobil – Projet 1 : Recherche de chemin

Un terrain de cavernes est généré par un automate cellulaire (B678/S345678).
On touche une case libre : le cercle trouve un chemin (parcours en largeur, `flowMap`)
et s'y rend, case par case, avec des tweens et `lerp`.

Personnalisation : bouton « Nouveau terrain ».

## Lancer le projet

Les modules ES ne fonctionnent pas en ouvrant `index.html` directement (double-clic) :
il faut un serveur local.

- **VS Code** : extension *Live Server* → clic droit sur `index.html` → *Open with Live Server*
- **ou** dans un terminal, depuis ce dossier : `php -S 127.0.0.1:8000`, puis ouvrir http://127.0.0.1:8000

## Organisation

| Dossier / fichier | Rôle |
| --- | --- |
| `index.html`, `index.js` | Page, canvas, bouton, boucle MainLoop |
| `class/PathfindingApp.js` | Relie toutes les classes |
| `class/CaveGenerator.js` | Génère le terrain |
| `class/Matrix2D.js`, `class/Automaton.js` | Grille et automate (TP 2) |
| `class/AutomatonWithPathfinding.js` | Voisins, BFS, `flowMap` |
| `class/GridGeometry.js` | Conversions case ⇔ pixels |
| `class/PointerCellInput.js` | Toucher / clic |
| `class/PathFollower.js` | Animation case par case |
| `class/Circle.js` | Cercle (TP 1) |
| `class/AutomatonRenderer2D.js`, `class/DestinationMarker.js` | Dessin |
| `class/Vector2D.js`, `class/Tweens.js` | Fournis par le cours |
| `lib/` | MainLoop et fonctions mathématiques |
