import Matrix2D from './Matrix2D.js';

/**
 * Utilisé par : AutomatonWithPathfinding (extends)
 * Utilise    : Matrix2D
 *
 * Automate cellulaire « life-like » (règles B/S, voisinage de Moore en tore).
 * 1 = cellule vivante, 0 = cellule morte.
 */
export default class Automaton {

  constructor({ rows, cols, birth = [3], survival = [2, 3] }) {
    this.rows = rows;
    this.cols = cols;
    this.birth = new Set(birth);
    this.survival = new Set(survival);
    this.matrix = new Matrix2D(rows, cols); // tout à 0 : toutes les cellules mortes
  }

  /** Chaque cellule devient vivante avec la probabilité donnée (0 à 1). */
  randomize(aliveProbability) {
    this.matrix.forEach((row, col) => {
      this.matrix.set(row, col, Math.random() < aliveProbability ? 1 : 0);
    });
  }

  isAlive(row, col) {
    return this.matrix.get(row, col) === 1;
  }

  switchState(row, col) {
    this.matrix.set(row, col, this.isAlive(row, col) ? 0 : 1);
  }

  /**
   * Calcule une génération. On note d'abord les cellules à basculer,
   * puis on les bascule toutes ensemble : sinon une cellule déjà modifiée
   * fausserait le comptage de ses voisines.
   */
  applyRule() {
    const toSwitch = [];
    this.matrix.forEach((row, col) => {
      const neighbors = this.matrix.getNeighborhoodFlatTorusIndexes(row, col);
      const nbAlive = neighbors.filter(([r, c]) => this.isAlive(r, c)).length;
      const isAlive = this.isAlive(row, col);
      if (
        (isAlive && !this.survival.has(nbAlive))
        || (!isAlive && this.birth.has(nbAlive))
      ) toSwitch.push([row, col]);
    });
    for (const [row, col] of toSwitch) this.switchState(row, col);
  }

  /** Applique la règle plusieurs fois d'affilée. */
  evolve(generations) {
    for (let i = 0; i < generations; i++) this.applyRule();
  }

  getMatrix2D() {
    return this.matrix;
  }

}
