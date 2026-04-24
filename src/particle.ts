export class Particle {
  public life: number = 1.0;
  private decay: number;

  constructor(
    public x: number,
    public y: number,
    public vx: number,
    public vy: number,
    public size: number,
    public color: string,
    duration: number = 1000
  ) {
    this.decay = 1 / (duration / 16); // Assuming 60fps
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= this.decay;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.globalAlpha = this.life;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.size, this.size);
    ctx.restore();
  }
}
