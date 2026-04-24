export class Door {
  public unlocked: boolean = false;

  constructor(
    public x: number,
    public y: number,
    public width: number = 40,
    public height: number = 80,
    public requiredColor: string = '#ecc94b'
  ) {}

  draw(ctx: CanvasRenderingContext2D) {
    if (this.unlocked) return;

    ctx.save();
    ctx.fillStyle = this.requiredColor;
    ctx.fillRect(this.x, this.y, this.width, this.height);
    
    // Lock detail
    ctx.fillStyle = '#2d3748';
    ctx.beginPath();
    ctx.arc(this.x + this.width / 2, this.y + this.height / 2, 5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 3;
    ctx.strokeRect(this.x, this.y, this.width, this.height);
    
    ctx.restore();
  }
}
