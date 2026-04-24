export class ArcPlatform {
  constructor(
    public x: number, // Center X
    public y: number, // Center Y
    public radius: number,
    public startAngle: number,
    public endAngle: number,
    public color: string = '#718096',
    public isHollow: boolean = true // If true, ball slides inside the arc
  ) {}

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.strokeStyle = '#2d3748';
    ctx.lineWidth = 4;
    ctx.fillStyle = this.color;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle);
    ctx.stroke();

    // Draw a subtle highlight or shadow
    ctx.globalAlpha = 0.3;
    ctx.lineWidth = 10;
    ctx.stroke();
    
    ctx.restore();
  }
}
