/**
 * Utilisé par : PathfindingApp (start, stop, isMoving, isAt)
 * Utilise    : terrain.getNextCell, GridGeometry.cellToCenter, Tweens, Vector2D.lerp
 *
 * Fait avancer un cercle de cellule en cellule en suivant la flowMap du terrain.
 * Chaque pas est une tween de 0 à 1 utilisée comme t dans lerp.
 */
export default class PathFollower {

  constructor({ circle, terrain, geometry, tweens, cell, speed = 0.15, onArrival = () => {} }) {
    this.circle = circle;
    this.terrain = terrain;
    this.geometry = geometry;
    this.tweens = tweens;
    this.speed = speed;          // pixels par milliseconde
    this.onArrival = onArrival;  // appelé quand le cercle atteint la destination
    this.currentTween = null;    // une seule tween de déplacement à la fois
    this.placeAt(cell);
  }

  /** Pose le cercle (sans animation) au centre d'une cellule. */
  placeAt(cell) {
    this.stop();
    this.cell = cell;
    this.circle.position = this.geometry.cellToCenter(cell);
  }

  isMoving() {
    return this.currentTween !== null;
  }

  isAt({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }

  /** Démarre le trajet vers la destination de la flowMap actuelle. */
  start() {
    if (!this.isMoving()) this.moveToNextCell();
  }

  stop() {
    if (this.currentTween) this.tweens.delete(this.currentTween);
    this.currentTween = null;
  }

  moveToNextCell() {
    const next = this.terrain.getNextCell(this.cell);
    if (next === false) {          // arrivé : plus de cellule suivante
      this.currentTween = null;
      this.onArrival();
      return;
    }

    const start = this.circle.position.clone(); // point de départ figé pour tout le segment
    const end = this.geometry.cellToCenter(next);
    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    const duration = distance / this.speed;     // diagonale plus longue => plus lente

    this.currentTween = this.tweens.create({
      from: 0,
      to: 1,
      dur: duration,
      ease: 'linear',
      animate: progress => {
        this.circle.position = start.clone().lerp(end, progress);
      },
      onComplete: () => {
        this.cell = next;
        this.moveToNextCell();
      },
    });
  }

}
