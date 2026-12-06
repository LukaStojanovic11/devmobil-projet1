/**
 * Entier aléatoire entre min et max (inclus).
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Modulo toujours positif (ex. -1 mod 10 = 9).
 * Sert au voisinage en tore de l'automate.
 */
export function moduloEuclidian(op1, op2) {
  return ((op1 % op2) + op2) % op2;
}
