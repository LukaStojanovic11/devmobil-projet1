/**
 * Utilisé par : PathfindingApp (créé dans son constructeur)
 * Utilise    : GridGeometry.pointToCell, puis appelle app.selectDestination
 *
 * Écoute les touchers / clics (pointerdown) sur le canvas
 * et transmet la cellule visée à un callback.
 */
export default class PointerCellInput {

  constructor({ canvas, geometry, onCellSelected }) {
    this.geometry = geometry;
    this.onCellSelected = onCellSelected;
    canvas.addEventListener('pointerdown', event => this.handlePointerDown(event));
  }

  handlePointerDown(event) {
    // Le canvas couvre la fenêtre depuis l'origine : clientX/Y = position dans le canvas
    const cell = this.geometry.pointToCell(event.clientX, event.clientY);
    this.onCellSelected(cell);
  }

}
