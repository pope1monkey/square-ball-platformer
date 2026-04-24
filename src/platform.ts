export class Platform {
  public x: number;
  public y: number;
  public width: number;
  public height: number;
  public color: string;

  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string = '#718096' // Slate grey
  ) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.color = color;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
    
    // Add some detail/texture (minimalist)
    ctx.strokeStyle = '#2d3748';
    this.ctx_strokeRect(ctx, this.x, this.y, this.width, this.height);
    
    // Subtle top highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(this.x, this.y, this.width, 4);
  }

  private ctx_strokeRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
  }
}
