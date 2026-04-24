export class BoosterLauncher {
  public angle: number;

  constructor(
    public x: number,
    public y: number,
    public width: number = 40,
    public height: number = 40,
    initialAngle: number = -Math.PI / 2, // Default Up
    public power: number = 18
  ) {
    this.angle = initialAngle;
  }

  updateAngle(delta: number) {
    this.angle += delta;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
    
    // Rotate to point in direction
    ctx.rotate(this.angle);
    
    // Draw Cannon barrel
    ctx.fillStyle = '#4a5568';
    ctx.fillRect(0, -this.height / 3, this.width / 2 + 10, this.height / 1.5);
    
    // Draw Cannon base
    ctx.fillStyle = '#2d3748';
    ctx.beginPath();
    ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw hole at the end of the barrel
    ctx.fillStyle = '#1a202c';
    ctx.fillRect(this.width / 2 + 5, -this.height / 4, 5, this.height / 2);
    
    ctx.restore();
  }
}
