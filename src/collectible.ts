export class Key {
  public collected: boolean = false;

  constructor(
    public x: number,
    public y: number,
    public width: number = 20,
    public height: number = 20,
    public color: string = '#ecc94b' // Golden
  ) {}

  draw(ctx: CanvasRenderingContext2D) {
    if (this.collected) return;

    ctx.save();
    ctx.fillStyle = this.color;
    
    // Draw diamond shape
    ctx.beginPath();
    ctx.moveTo(this.x + this.width / 2, this.y);
    ctx.lineTo(this.x + this.width, this.y + this.height / 2);
    ctx.lineTo(this.x + this.width / 2, this.y + this.height);
    ctx.lineTo(this.x, this.y + this.height / 2);
    ctx.closePath();
    ctx.fill();
    
    // Glow/Highlight
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    ctx.restore();
  }
}
