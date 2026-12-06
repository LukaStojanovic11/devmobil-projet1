import Vector2D from './Vector2D.js';

/**
 * Utilisé par : PathfindingApp, PointerCellInput, PathFollower,
 *               AutomatonRenderer2D, DestinationMarker
 * Utilise    : Vector2D
 *
 * Conversions entre coordonnées de cellule { row, col } et pixels du canvas.
 * Seule classe qui connaît la taille d'une case.
 */
export default class GridGeometry {

  constructor(cellSize) {
    this.cellSize = cellSize;
  }

  /** Nombre de lignes et de colonnes qui tiennent dans le canvas. */
  getGridSize(width, height) {
    return {
      rows: Math.floor(height / this.cellSize),
      cols: Math.floor(width / this.cellSize),
    };
  }

  /** Coin haut-gauche de la cellule, en pixels. */
  cellToTopLeft({ row, col }) {
    return new Vector2D({ x: col * this.cellSize, y: row * this.cellSize });
  }

  /** Centre de la cellule, en pixels : là où le cercle se déplace. */
  cellToCenter({ row, col }) {
    return new Vector2D({
      x: (col + 0.5) * this.cellSize,
      y: (row + 0.5) * this.cellSize,
    });
  }

  /** Cellule sous un point du canvas (peut être hors grille). */
  pointToCell(x, y) {
    return {
      row: Math.floor(y / this.cellSize),
      col: Math.floor(x / this.cellSize),
    };
  }

}
