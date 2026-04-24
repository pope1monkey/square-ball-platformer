import { SaveManager } from './saveManager';
import { InputHandler } from './input';
import { Player } from './player';
import { Platform } from './platform';
import { Camera } from './camera';
import { Key } from './collectible';
import { Door } from './door';
import { BoosterLauncher } from './booster';
import { Particle } from './particle';
import { Goal } from './goal';
import { ArcPlatform } from './arcPlatform';

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private input: InputHandler;
  private player: Player;
  private platforms: Platform[] = [];
  private arcs: ArcPlatform[] = [];
  private keys: Key[] = [];
  private doors: Door[] = [];
  private boosters: BoosterLauncher[] = [];
  private particles: Particle[] = [];
  private camera: Camera;
  private goal: Goal | null = null;
  private saveManager: SaveManager;
  private lastTime: number = 0;
  private width: number = 1600; // Level width
  private height: number = 900; // Level height
  private userEmail: string | null = null;
  private gameState: 'playing' | 'complete' = 'playing';
  private currentLevel: number = 1;

  constructor(canvasId: string) {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) throw new Error(`Canvas with id ${canvasId} not found`);
    
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not get 2D context');
    this.ctx = context;
    
    this.input = new InputHandler();
    this.player = new Player(100, 750);
    this.camera = new Camera(window.innerWidth, window.innerHeight);
    this.saveManager = new SaveManager();
    
    const loginBtn = document.getElementById('login-button') as HTMLButtonElement;
    const userStatus = document.getElementById('user-status') as HTMLDivElement;

    this.saveManager.onUserChanged = (user) => {
      this.userEmail = user ? user.email || 'User' : null;
      
      if (user) {
        loginBtn.style.display = 'none';
        userStatus.innerText = `Logged in as: ${this.userEmail}`;
        this.saveManager.loadProgress().then(level => {
          if (level > 0) {
            this.currentLevel = level;
            this.initLevel();
          }
        });
      } else {
        loginBtn.style.display = 'block';
        userStatus.innerText = 'Playing as Guest';
      }
    };

    loginBtn.addEventListener('click', () => this.saveManager.login());

    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyL') this.saveManager.login();
      if (e.code === 'KeyS' && this.userEmail) this.saveManager.saveProgress(this.currentLevel);
      if (e.code === 'KeyR') this.restart();
      if (this.gameState === 'complete' && e.code === 'Space') {
        this.nextLevel();
      }
    });
    
    this.initLevel();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    requestAnimationFrame((time) => this.loop(time));
  }

  private nextLevel() {
    this.currentLevel++;
    if (this.currentLevel > 3) {
      this.currentLevel = 1;
    }
    // Automatically save progress (local and cloud if logged in)
    this.saveManager.saveProgress(this.currentLevel);
    this.restart();
  }

  private restart() {
    this.gameState = 'playing';
    this.initLevel();
  }

  private initLevel() {
    this.platforms = [];
    this.arcs = [];
    this.keys = [];
    this.doors = [];
    this.boosters = [];
    this.particles = [];

    // Common Bounds
    this.platforms.push(new Platform(0, 880, 1600, 20)); // Bottom floor limit
    this.platforms.push(new Platform(0, 0, 20, 900));    // Left Wall
    this.platforms.push(new Platform(1580, 0, 20, 900));  // Right Wall

    if (this.currentLevel === 1) {
      // LEVEL 1: KEYS & DOORS
      this.player = new Player(100, 750);
      this.platforms.push(new Platform(0, 800, 1600, 50)); // Main Floor
      
      // The Key is now at the far right
      this.keys.push(new Key(1400, 760)); 
      
      // Exit Box in the middle
      const boxX = 700;
      const boxY = 700;
      const boxW = 300;
      
      // Roof (Player can jump over this)
      this.platforms.push(new Platform(boxX, boxY, boxW, 20)); 
      
      // Back wall (Right side of box)
      this.platforms.push(new Platform(boxX + boxW - 20, boxY, 20, 100)); 
      
      // The Door (Left side of box)
      this.doors.push(new Door(boxX, boxY + 20, 40, 80)); 
      
      this.goal = new Goal(boxX + 100, 750);
    } 
    else if (this.currentLevel === 2) {
      // LEVEL 2: ROLLING MOMENTUM
      this.player = new Player(50, 100);
      
      // Big downhill ramp
      for(let i=0; i < 10; i++) {
        this.platforms.push(new Platform(i * 100, 200 + i * 50, 105, 20));
      }
      
      // Jump gap
      this.platforms.push(new Platform(1000, 700, 100, 20)); // Launch tip
      this.platforms.push(new Platform(1400, 500, 200, 20)); // Landing platform
      
      this.goal = new Goal(1500, 450);
    }
    else if (this.currentLevel === 3) {
      // LEVEL 3: CANNONS & ARCS
      this.player = new Player(50, 750);
      this.platforms.push(new Platform(0, 800, 300, 50));
      
      // Cannon 1 to clear first gap
      this.boosters.push(new BoosterLauncher(200, 760, 40, 40, -Math.PI / 4, 25));
      
      // Mid platform
      this.platforms.push(new Platform(700, 500, 200, 20));
      
      // Cannon 2 to shoot into arc
      this.boosters.push(new BoosterLauncher(800, 460, 40, 40, 0, 30));
      
      // Large Arc for sliding
      this.arcs.push(new ArcPlatform(1200, 500, 300, 0, Math.PI, '#718096', true));
      
      // Final platform reached via arc
      this.platforms.push(new Platform(1400, 200, 200, 20));
      this.goal = new Goal(1500, 150);
    }

    this.camera.fitToLevel(this.width, this.height, 50);
  }

  public spawnParticles(x: number, y: number, count: number, color: string) {
    for (let i = 0; i < count; i++) {
      const vx = (Math.random() - 0.5) * 10;
      const vy = (Math.random() - 0.5) * 10;
      const size = Math.random() * 5 + 2;
      this.particles.push(new Particle(x, y, vx, vy, size, color, 500 + Math.random() * 500));
    }
  }

  private resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.camera.canvasWidth = window.innerWidth;
    this.camera.canvasHeight = window.innerHeight;
    this.camera.fitToLevel(this.width, this.height);
  }

  private loop(timeStamp: number) {
    const deltaTime = timeStamp - this.lastTime;
    this.lastTime = timeStamp;
    this.update(deltaTime);
    this.draw();
    requestAnimationFrame((time) => this.loop(time));
  }

  private update(_deltaTime: number) {
    if (this.gameState === 'complete') return;
    const oldKeys = this.keys.filter(k => !k.collected).length;
    this.player.update(this.input, this.platforms, this.keys, this.doors, this.boosters, this.arcs);
    const newKeys = this.keys.filter(k => !k.collected).length;
    if (newKeys < oldKeys) {
      this.spawnParticles(this.player.x + this.player.width/2, this.player.y + this.player.height/2, 20, '#ecc94b');
    }
    if (this.goal && 
        this.player.x < this.goal.x + this.goal.width && 
        this.player.x + this.player.width > this.goal.x &&
        this.player.y < this.goal.y + this.goal.height &&
        this.player.y + this.player.height > this.goal.y) {
      this.gameState = 'complete';
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].update();
      if (this.particles[i].life <= 0) this.particles.splice(i, 1);
    }
  }

  private draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = '#1a202c';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.ctx.save();
    this.camera.apply(this.ctx);
    
    // Level Bounds Background
    this.ctx.fillStyle = '#2d3748';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Background Instructions
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    this.ctx.font = 'bold 80px sans-serif';
    this.ctx.textAlign = 'center';
    if (this.currentLevel === 1) {
      this.ctx.fillText('WASD TO MOVE', this.width / 2, 300);
      this.ctx.fillText('E TO INTERACT', this.width / 2, 420);
    } else if (this.currentLevel === 2) {
      this.ctx.fillText('SHIFT TO BALL', this.width / 2, 300);
      this.ctx.fillText('CONSERVE MOMENTUM', this.width / 2, 420);
    } else if (this.currentLevel === 3) {
      this.ctx.fillText('ARROWS TO AIM', this.width / 2, 300);
      this.ctx.fillText('E TO FIRE', this.width / 2, 420);
    }
    this.ctx.textAlign = 'left';
    
    for (const platform of this.platforms) platform.draw(this.ctx);
    for (const arc of this.arcs) arc.draw(this.ctx);
    for (const booster of this.boosters) booster.draw(this.ctx);
    for (const key of this.keys) key.draw(this.ctx);
    for (const door of this.doors) door.draw(this.ctx);
    if (this.goal) this.goal.draw(this.ctx);
    for (const particle of this.particles) particle.draw(this.ctx);
    
    this.player.draw(this.ctx);
    this.ctx.restore();
    
    // HUD
    this.ctx.fillStyle = 'white';
    this.ctx.font = 'bold 20px sans-serif';
    this.ctx.fillText(`LEVEL ${this.currentLevel} | KEYS: ${this.player.inventory.size}`, 20, 40);
    this.ctx.font = '14px sans-serif';
    this.ctx.fillText('R: RESTART', 20, 70);

    if (this.gameState === 'complete') {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.fillStyle = 'white';
      this.ctx.font = 'bold 64px sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('LEVEL COMPLETE!', this.canvas.width / 2, this.canvas.height / 2 - 20);
      this.ctx.font = '32px sans-serif';
      this.ctx.fillText('Press SPACE for Next Level', this.canvas.width / 2, this.canvas.height / 2 + 60);
      this.ctx.textAlign = 'left';
    }
  }
}

    }
  }
}
