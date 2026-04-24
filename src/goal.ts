export class Goal {
  constructor(
    public x: number,
    public y: number,
    public width: number = 50,
    public height: number = 50,
    public color: string = '#48bb78' // Green
  ) {}

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    
    // Draw stylized portal
    const centerX = this.x + this.width / 2;
    const centerY = this.y + this.height / 2;
    
    const gradient = ctx.createRadialGradient(
      centerX, centerY, 5,
      centerX, centerY, this.width / 2
    );
    gradient.addColorStop(0, '#fff');
    gradient.addColorStop(0.5, this.color);
    gradient.addColorStop(1, '#2d3748');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, this.width / 2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.restore();
  }
}
