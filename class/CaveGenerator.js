import AutomatonWithPathfinding from './AutomatonWithPathfinding.js';

/**
 * Utilisé par : PathfindingApp.newTerrain()
 * Utilise    : AutomatonWithPathfinding
 *
 * Génère un terrain de type « cavernes » avec l'automate B678/S345678.
 * Toute la génération se fait ici, une seule fois : le terrain reste ensuite fixe.
 */
export default class CaveGenerator {

  constructor({
    aliveProbability = 0.55,
    generations = 8,
    birth = [6, 7, 8],
    survival = [3, 4, 5, 6, 7, 8],
  } = {}) {
    this.aliveProbability = aliveProbability;
    this.generations = generations;
    this.birth = birth;
    this.survival = survival;
  }

  /** Recommence tant que le terrain n'a aucune cellule libre. */
  generate(rows, cols) {
    let terrain;
    do {
      terrain = new AutomatonWithPathfinding({
        rows, cols, birth: this.birth, survival: this.survival,
      });
      terrain.randomize(this.aliveProbability);
      terrain.evolve(this.generations);
    } while (!terrain.hasWalkableCell());
    return terrain;
  }

}
