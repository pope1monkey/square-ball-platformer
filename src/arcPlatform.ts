export class ArcPlatform {
  public x: number;
  public y: number;
  public radius: number;
  public startAngle: number;
  public endAngle: number;
  public color: string;
  public isHollow: boolean;

  constructor(
    x: number,
    y: number,
    radius: number,
    startAngle: number,
    endAngle: number,
    color: string = '#718096',
    isHollow: boolean = true
  ) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.startAngle = startAngle;
    this.endAngle = endAngle;
    this.color = color;
    this.isHollow = isHollow;
  }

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
