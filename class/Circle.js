import Vector2D from './Vector2D.js';

/**
 * Utilisé par : PathfindingApp (le crée et le dessine), PathFollower (le déplace)
 * Utilise    : Vector2D
 *
 * Cercle du TP 1. Dans ce projet, seules les tweens modifient sa position :
 * update(dt) (déplacement par vélocité) n'est jamais appelé.
 */
export default class Circle {

  constructor({ position, radius, color, blurColor = color, opacity = 1, velocity = new Vector2D() }) {
    if (!Vector2D.isVector2D(position)) throw new TypeError('Position must be a Vector2D instance');
    if (!Vector2D.isVector2D(velocity)) throw new TypeError('Velocity must be a Vector2D instance');

    this.position = position;
    this.radius = radius;
    this.color = color;
    this.blurColor = blurColor;
    this.opacity = opacity;
    this.velocity = velocity;
  }

  update(dt) {
    const deltaPosition = this.velocity.clone().multiply(dt);
    this.position.add(deltaPosition);
  }

  draw(ctx) {
    ctx.save(); // le halo (shadowBlur) ne doit pas s'appliquer au reste du dessin
    ctx.shadowBlur = this.radius;
    ctx.shadowColor = this.blurColor;
    ctx.globalAlpha = this.opacity;
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
    ctx.restore();
  }

}
