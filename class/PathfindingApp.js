import Tweens from './Tweens.js';
import Circle from './Circle.js';
import CaveGenerator from './CaveGenerator.js';
import GridGeometry from './GridGeometry.js';
import AutomatonRenderer2D from './AutomatonRenderer2D.js';
import DestinationMarker from './DestinationMarker.js';
import PathFollower from './PathFollower.js';
import PointerCellInput from './PointerCellInput.js';

/**
 * Utilisé par : index.js
 * Utilise    : toutes les autres classes
 *
 * Chef d'orchestre : relie terrain, cercle, destination, dessin et interactions.
 * Ne contient ni l'algorithme de recherche ni le détail de l'animation.
 */
export default class PathfindingApp {

  constructor({ canvas, cellSize = 20, onStatus = () => {} }) {
    this.ctx = canvas.getContext('2d');
    this.geometry = new GridGeometry(cellSize);
    this.generator = new CaveGenerator();
    this.tweens = new Tweens();
    this.marker = new DestinationMarker({ geometry: this.geometry });
    this.circle = new Circle({
      position: this.geometry.cellToCenter({ row: 0, col: 0 }), // remplacée par placeAt
      radius: cellSize * 0.3,
      color: '#ff7f11',
    });
    this.onStatus = onStatus;

    this.newTerrain();

    new PointerCellInput({
      canvas,
      geometry: this.geometry,
      onCellSelected: cell => this.selectDestination(cell),
    });
  }

  /** Génère un terrain (fixe ensuite) et y place le cercle sur une cellule libre. */
  newTerrain() {
    const canvas = this.ctx.canvas;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    const { rows, cols } = this.geometry.getGridSize(canvas.width, canvas.height);
    this.terrain = this.generator.generate(rows, cols);
    this.terrainRenderer = new AutomatonRenderer2D({ automaton: this.terrain, geometry: this.geometry });

    if (this.follower) this.follower.stop(); // arrête un éventuel trajet sur l'ancien terrain
    this.follower = new PathFollower({
      circle: this.circle,
      terrain: this.terrain,
      geometry: this.geometry,
      tweens: this.tweens,
      cell: this.terrain.getRandomWalkableCell(),
      onArrival: () => this.onStatus('Arrivé !'),
    });
    this.marker.clear();
    this.onStatus('Touchez une case libre');
  }

  selectDestination(cell) {
    if (this.follower.isMoving()) return;                     // trajet en cours : on ignore
    if (!this.terrain.isWalkable(cell.row, cell.col)) return; // hors grille ou mur

    this.terrain.flowFieldTo(cell.row, cell.col);

    if (this.follower.isAt(cell)) {
      this.marker.set(cell, true);
      this.onStatus('Déjà à destination');
      return;
    }

    const reachable = this.terrain.getNextCell(this.follower.cell) !== false;
    this.marker.set(cell, reachable);
    if (!reachable) {
      this.onStatus('Destination inaccessible');
      return;
    }
    this.onStatus('En route…');
    this.follower.start();
  }

  /** Appelé par MainLoop.setUpdate : seules les tweens bougent le cercle. */
  update(dt) {
    this.tweens.update(dt);
  }

  /** Appelé par MainLoop.setDraw : dessine l'état, sans le modifier. */
  draw() {
    const ctx = this.ctx;
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    this.terrainRenderer.draw(ctx);
    this.marker.draw(ctx);
    this.circle.draw(ctx);
  }

}
