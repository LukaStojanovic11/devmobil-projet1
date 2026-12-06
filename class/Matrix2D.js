import { moduloEuclidian } from '../lib/math.js';

/**
 * Utilisé par : Automaton (this.matrix)
 * Utilise    : lib/math.js (moduloEuclidian)
 *
 * Tableau à deux dimensions [row][col] et outils de voisinage.
 * Ne connaît rien aux automates ni au dessin.
 */
export default class Matrix2D {

  constructor(rows, cols, initialValue = 0) {
    this.rows = rows;
    this.cols = cols;
    this.matrix = [];
    for (let row = 0; row < rows; row++) {
      this.matrix.push(new Array(cols).fill(initialValue));
    }
  }

  get(row, col) {
    return this.matrix[row][col];
  }

  set(row, col, value) {
    this.matrix[row][col] = value;
  }

  isValidIndex(row, col) {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }

  /**
   * Voisinage de Moore SANS tore : uniquement les voisins dans la grille.
   * Utilisé par la recherche de chemin.
   */
  getNeighborhoodIndexes(row, col) {
    const indexes = [];
    for (let dRow = -1; dRow <= 1; dRow++) {
      for (let dCol = -1; dCol <= 1; dCol++) {
        if (dRow === 0 && dCol === 0) continue;
        indexes.push([row + dRow, col + dCol]);
      }
    }
    return indexes.filter(([r, c]) => this.isValidIndex(r, c));
  }

  /**
   * Voisinage de Moore AVEC tore : les bords se rejoignent.
   * Utilisé par l'automate cellulaire (TP 2).
   */
  getNeighborhoodFlatTorusIndexes(row, col) {
    const indexes = [];
    for (let dRow = -1; dRow <= 1; dRow++) {
      for (let dCol = -1; dCol <= 1; dCol++) {
        if (dRow === 0 && dCol === 0) continue;
        indexes.push([
          moduloEuclidian(row + dRow, this.rows),
          moduloEuclidian(col + dCol, this.cols),
        ]);
      }
    }
    return indexes;
  }

  forEach(callback) {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        callback(row, col, this.get(row, col));
      }
    }
  }

}
