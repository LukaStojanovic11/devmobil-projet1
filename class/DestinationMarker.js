/**
 * Utilisé par : PathfindingApp (set, clear, draw)
 * Utilise    : GridGeometry
 *
 * Affiche la destination choisie : un anneau si elle est accessible,
 * une croix rouge si elle ne l'est pas.
 */
export default class DestinationMarker {

  constructor({ geometry, color = '#2a9d8f', unreachableColor = '#e63946' }) {
    this.geometry = geometry;
    this.color = color;
    this.unreachableColor = unreachableColor;
    this.clear();
  }

  set(cell, reachable) {
    this.cell = cell;
    this.reachable = reachable;
  }

  clear() {
    this.cell = null;
    this.reachable = true;
  }

  draw(ctx) {
    if (!this.cell) return;
    const { x, y } = this.geometry.cellToCenter(this.cell);
    const r = this.geometry.cellSize * 0.45;

    ctx.save();
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (this.reachable) {
      ctx.strokeStyle = this.color;
      ctx.arc(x, y, r, 0, Math.PI * 2);
    } else {
      ctx.strokeStyle = this.unreachableColor;
      ctx.moveTo(x - r, y - r);
      ctx.lineTo(x + r, y + r);
      ctx.moveTo(x + r, y - r);
      ctx.lineTo(x - r, y + r);
    }
    ctx.stroke();
    ctx.restore();
  }

}
