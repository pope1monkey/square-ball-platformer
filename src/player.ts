import { InputHandler } from './input';
import { Platform } from './platform';
import { Key } from './collectible';
import { Door } from './door';
import { BoosterLauncher } from './booster';
import { ArcPlatform } from './arcPlatform';

export class Player {
  public x: number;
  public y: number;
  public vx: number = 0;
  public vy: number = 0;
  public width: number = 32;
  public height: number = 32;
  
  private speed: number = 0.8;
  private friction: number = 0.85;
  private maxSpeed: number = 8;
  private gravity: number = 0.6;
  private jumpForce: number = -14;
  private terminalVelocity: number = 15;
  
  public isGrounded: boolean = false;
  public isBall: boolean = false;
  public inventory: Set<string> = new Set();
  public activeCannon: BoosterLauncher | null = null;
  
  private canDoubleJump: boolean = false;
  private jumpPressed: boolean = false;
  private interactPressed: boolean = false;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  update(input: InputHandler, platforms: Platform[], keys: Key[], doors: Door[], boosters: BoosterLauncher[], arcs: ArcPlatform[]) {
    if (this.activeCannon) {
      // Cannon adjustment state
      this.x = this.activeCannon.x + this.activeCannon.width / 2 - this.width / 2;
      this.y = this.activeCannon.y + this.activeCannon.height / 2 - this.height / 2;
      this.vx = 0;
      this.vy = 0;

      // Use arrows to rotate cannon
      if (input.isPressed('ArrowLeft') || input.isPressed('KeyA')) {
        this.activeCannon.updateAngle(-0.05);
      }
      if (input.isPressed('ArrowRight') || input.isPressed('KeyD')) {
        this.activeCannon.updateAngle(0.05);
      }

      // Fire cannon on second interact press
      if (input.interact && !this.interactPressed) {
        this.vx = Math.cos(this.activeCannon.angle) * this.activeCannon.power;
        this.vy = Math.sin(this.activeCannon.angle) * this.activeCannon.power;
        this.activeCannon = null;
        this.isGrounded = false;
        this.canDoubleJump = true;
      }
      this.interactPressed = input.interact;
      return;
    }

    // Ball form toggle
    this.isBall = input.ballForm;
    
    // Horizontal Movement
    const moveDirection = input.horizontal;
    
    // NO horizontal control in ball mode
    const currentSpeed = this.isBall ? 0 : this.speed;
    const currentFriction = this.isBall ? 0.99 : this.friction; // Very low friction for ball

    if (moveDirection !== 0) {
      this.vx += moveDirection * currentSpeed;
    } else {
      this.vx *= currentFriction;
    }
    
    // Clamp horizontal speed (momentum preservation in ball mode)
    if (Math.abs(this.vx) > this.maxSpeed) {
      if (!this.isBall) {
        this.vx *= 0.8;
      }
    } else if (!this.isBall) {
      this.vx = Math.max(-this.maxSpeed, Math.min(this.maxSpeed, this.vx));
    }
    
    // Apply Horizontal Velocity
    this.x += this.vx;
    this.checkCollisions(platforms, doors, 'horizontal', input);
    this.checkArcCollisions(arcs);
    this.checkKeyCollisions(keys, input);
    this.checkBoosterCollisions(boosters, input);
    
    // Gravity and Jumping
    this.vy += this.gravity;
    
    // Ball mode downward stomp
    if (this.isBall && input.interact) {
      this.vy += this.gravity * 2;
    }

    if (this.vy > this.terminalVelocity && !(this.isBall && input.interact)) {
      this.vy = this.terminalVelocity;
    }
    
    const jumping = input.jumping;
    if (jumping && !this.jumpPressed) {
      if (this.isGrounded) {
        this.vy = this.jumpForce;
        this.isGrounded = false;
        this.canDoubleJump = true;
      } else if (this.canDoubleJump) {
        this.vy = this.jumpForce;
        this.canDoubleJump = false;
      }
    }
    this.jumpPressed = jumping;
    this.interactPressed = input.interact;
    
    // Apply Vertical Velocity
    this.y += this.vy;
    this.isGrounded = false;
    this.checkCollisions(platforms, doors, 'vertical', input);
    this.checkArcCollisions(arcs);
  }

  private checkArcCollisions(arcs: ArcPlatform[]) {
    const px = this.x + this.width / 2;
    const py = this.y + this.height / 2;
    const pr = this.width / 2;

    for (const arc of arcs) {
      const dx = px - arc.x;
      const dy = py - arc.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001; // Avoid division by zero
      
      if (Math.abs(dist - arc.radius) < pr) {
        const normalX = dx / dist;
        const normalY = dy / dist;

        if (arc.isHollow) {
          if (dist + pr > arc.radius) {
            // Push inside towards the center
            const overlap = (dist + pr) - arc.radius;
            this.x -= normalX * overlap;
            this.y -= normalY * overlap;
            
            // Slide velocity
            const dot = this.vx * normalX + this.vy * normalY;
            if (dot > 0) {
              this.vx -= normalX * dot;
              this.vy -= normalY * dot;
            }
            // If normal points DOWN (y > 0), we are at the bottom of the bowl
            if (normalY > 0.5) {
              this.isGrounded = true;
              this.vy = 0;
              this.canDoubleJump = false;
            }
          }
        } else {
          if (dist - pr < arc.radius) {
            // Push outside away from center
            const overlap = arc.radius - (dist - pr);
            this.x += normalX * overlap;
            this.y += normalY * overlap;
            
            const dot = this.vx * normalX + this.vy * normalY;
            if (dot < 0) {
              this.vx -= normalX * dot;
              this.vy -= normalY * dot;
            }
            // If normal points UP (y < 0), we are on top of the arc
            if (normalY < -0.5) {
              this.isGrounded = true;
              this.vy = 0;
              this.canDoubleJump = false;
            }
          }
        }
      }
    }
  }

  private checkKeyCollisions(keys: Key[], input: InputHandler) {
    const buffer = 10;
    const interactionBox = {
      x: this.x - buffer,
      y: this.y - buffer,
      width: this.width + buffer * 2,
      height: this.height + buffer * 2
    };

    for (const key of keys) {
      if (!key.collected && this.rectIntersect(interactionBox, key)) {
        if (input.interact) {
          key.collected = true;
          this.inventory.add(key.color);
        }
      }
    }
  }

  private checkBoosterCollisions(boosters: BoosterLauncher[], input: InputHandler) {
    for (const booster of boosters) {
      if (this.rectIntersect(this, booster)) {
        if (input.interact && !this.interactPressed) {
          this.activeCannon = booster;
        }
      }
    }
  }

  private checkCollisions(platforms: Platform[], doors: Door[], axis: 'horizontal' | 'vertical', input: InputHandler) {
    const buffer = 10;
    const interactionBox = {
      x: this.x - buffer,
      y: this.y - buffer,
      width: this.width + buffer * 2,
      height: this.height + buffer * 2
    };

    for (const platform of platforms) {
      if (this.rectIntersect(this, platform)) {
        this.resolveCollision(platform, axis);
      }
    }

    for (const door of doors) {
      if (!door.unlocked) {
        if (this.inventory.has(door.requiredColor) && this.rectIntersect(interactionBox, door) && input.interact) {
          door.unlocked = true;
          this.inventory.delete(door.requiredColor);
        } else if (this.rectIntersect(this, door)) {
          this.resolveCollision(door, axis);
        }
      }
    }
  }

  private rectIntersect(r1: any, r2: any): boolean {
    return (
      r1.x < r2.x + r2.width &&
      r1.x + r1.width > r2.x &&
      r1.y < r2.y + r2.height &&
      r1.y + r1.height > r2.y
    );
  }

  private resolveCollision(other: any, axis: 'horizontal' | 'vertical') {
    if (axis === 'horizontal') {
      if (this.vx > 0) {
        this.x = other.x - this.width;
        this.vx = 0;
      } else if (this.vx < 0) {
        this.x = other.x + other.width;
        this.vx = 0;
      }
    } else {
      if (this.vy > 0) {
        this.y = other.y - this.height;
        this.vy = 0;
        this.isGrounded = true;
        this.canDoubleJump = false;
      } else if (this.vy < 0) {
        this.y = other.y + other.height;
        this.vy = 0;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    if (this.isBall) {
      const centerX = this.x + this.width / 2;
      const centerY = this.y + this.height / 2;
      const radius = this.width / 2;
      const gradient = ctx.createRadialGradient(centerX - radius/3, centerY - radius/3, radius/10, centerX, centerY, radius);
      gradient.addColorStop(0, '#e2e8f0');
      gradient.addColorStop(0.5, '#718096');
      gradient.addColorStop(1, '#2d3748');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      ctx.fillStyle = '#4a5568';
      ctx.fillRect(this.x, this.y, this.width, this.height);
      ctx.fillStyle = '#cbd5e0';
      ctx.fillRect(this.x + 4, this.y + 8, this.width - 8, 10);
      ctx.strokeStyle = '#2d3748';
      ctx.lineWidth = 2;
      ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
    ctx.restore();
  }
}
