import Automaton from './Automaton.js';
import { randomInt } from '../lib/math.js';

/**
 * Utilisé par : CaveGenerator (le crée), PathfindingApp, PathFollower et AutomatonRenderer2D
 * Utilise    : Automaton (classe mère), lib/math.js (randomInt)
 *
 * Automate + recherche de chemin.
 * Hérite de la grille et des règles d'Automaton, ajoute le BFS (flowMap).
 * Cellule vivante (1) = libre, cellule morte (0) = mur.
 */
export default class AutomatonWithPathfinding extends Automaton {

  constructor(options) {
    super(options);
    this.initFlowMap();
  }

  /** Une cellule est praticable si elle est dans la grille ET libre. */
  isWalkable(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
  }

  getWalkableCells() {
    const cells = [];
    this.matrix.forEach((row, col) => {
      if (this.isWalkable(row, col)) cells.push({ row, col });
    });
    return cells;
  }

  hasWalkableCell() {
    return this.getWalkableCells().length > 0;
  }

  getRandomWalkableCell() {
    const cells = this.getWalkableCells();
    return cells[randomInt(0, cells.length - 1)];
  }

  /**
   * Une diagonale n'est permise que si les deux cases qui la bordent sont libres
   * (on ne coupe pas le coin d'un mur). Un pas droit est toujours permis.
   */
  canMoveBetween(from, to) {
    const isDiagonal = from.row !== to.row && from.col !== to.col;
    if (!isDiagonal) return true;
    return this.isWalkable(from.row, to.col) && this.isWalkable(to.row, from.col);
  }

  /** Voisins de Moore (8), dans la grille (pas de tore), libres et atteignables. */
  getWalkableNeighbors({ row, col }) {
    return this.matrix.getNeighborhoodIndexes(row, col)
      .map(([r, c]) => ({ row: r, col: c }))
      .filter(next => this.isWalkable(next.row, next.col))
      .filter(next => this.canMoveBetween({ row, col }, next));
  }

  /* ---------- Code fourni par l'énoncé ---------- */

  initFlowMap() {
    this.flowMap = [];
    for (let row = 0; row < this.rows; row++) {
      this.flowMap[row] = [];
      for (let col = 0; col < this.cols; col++) {
        this.flowMap[row][col] = false;
      }
    }
  }

  /** BFS depuis la destination : chaque cellule mémorise son prochain pas. */
  flowFieldTo(row, col) {
    this.initFlowMap();
    const frontier = [];
    frontier.push({ row, col });
    this.flowMap[row][col] = { row, col };

    while (frontier.length > 0) {
      const cell = frontier.shift();

      this.getWalkableNeighbors(cell).forEach(next => {
        if (this.flowMap[next.row][next.col] === false) {
          frontier.push(next);
          this.flowMap[next.row][next.col] = cell;
        }
      });
    }
    this.flowMap[row][col] = false;
  }

  /* ---------------------------------------------- */

  /** Prochaine cellule vers la destination, ou false (arrivé / inaccessible / mur). */
  getNextCell({ row, col }) {
    return this.flowMap[row][col];
  }

}
