export class Platform {
  constructor(
    public x: number,
    public y: number,
    public width: number,
    public height: number,
    public color: string = '#718096' // Slate grey
  ) {}

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
    
    // Add some detail/texture (minimalist)
    ctx.strokeStyle = '#2d3748';
    ctx.lineWidth = 2;
    ctx.strokeRect(this.x, this.y, this.width, this.height);
    
    // Subtle top highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(this.x, this.y, this.width, 4);
  }
}
