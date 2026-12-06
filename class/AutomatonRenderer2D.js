/**
 * Utilisé par : PathfindingApp.draw()
 * Utilise    : l'automate (isAlive) et GridGeometry
 *
 * Dessine la grille d'un automate (repris de la correction du TP 2).
 * Ici : vivant = sol libre, mort = mur.
 */
export default class AutomatonRenderer2D {

  constructor({ automaton, geometry, colorAlive = '#e9dfc7', colorDead = '#2b2d42' }) {
    this.automaton = automaton;
    this.geometry = geometry;
    this.colorAlive = colorAlive;
    this.colorDead = colorDead;
  }

  draw(ctx) {
    const size = this.geometry.cellSize;
    this.automaton.getMatrix2D().forEach((row, col) => {
      const { x, y } = this.geometry.cellToTopLeft({ row, col });
      ctx.fillStyle = this.automaton.isAlive(row, col) ? this.colorAlive : this.colorDead;
      ctx.fillRect(x + 1, y + 1, size - 1, size - 1); // marge de 1 px
    });
  }

}
