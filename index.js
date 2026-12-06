import PathfindingApp from './class/PathfindingApp.js';

/* Interface HTML */
const canvas = document.querySelector('canvas');
const status = document.querySelector('#status');
const newTerrainButton = document.querySelector('#new-terrain');

/* Application */
const app = new PathfindingApp({
  canvas,
  cellSize: 20,
  onStatus: message => { status.textContent = message; },
});

/* Personnalisation : bouton « Nouveau terrain » */
newTerrainButton.addEventListener('click', () => app.newTerrain());

/* Boucle d'animation (pas de simulation par défaut : 1000/60 ms) */
MainLoop
  .setUpdate(dt => app.update(dt))
  .setDraw(() => app.draw())
  .start();

/* Pause quand l'onglet est caché */
document.addEventListener('visibilitychange', () => {
  document.hidden ? MainLoop.stop() : MainLoop.start();
});
