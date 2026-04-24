export class Camera {
  public x: number = 0;
  public y: number = 0;
  public scale: number = 1;
  private lerpFactor: number = 0.1;

  constructor(public canvasWidth: number, public canvasHeight: number) {}

  fitToLevel(levelWidth: number, levelHeight: number, padding: number = 20) {
    const availableWidth = this.canvasWidth - padding * 2;
    const availableHeight = this.canvasHeight - padding * 2;

    const scaleX = availableWidth / levelWidth;
    const scaleY = availableHeight / levelHeight;
    
    // Choose the smaller scale to ensure everything fits
    this.scale = Math.min(scaleX, scaleY, 1.0);

    // Center the level in the canvas
    this.x = (this.canvasWidth - levelWidth * this.scale) / 2;
    this.y = (this.canvasHeight - levelHeight * this.scale) / 2;
  }

  update(targetX: number, targetY: number, targetWidth: number, targetHeight: number) {
    // No-op for static full-level camera, but kept for compatibility
  }

  apply(ctx: CanvasRenderingContext2D) {
    ctx.translate(this.x, this.y);
    ctx.scale(this.scale, this.scale);
  }
}
