export class InputHandler {
  private keys: Set<string> = new Set();

  constructor() {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
  }

  isPressed(code: string): boolean {
    return this.keys.has(code);
  }

  // Helper for common keys
  get horizontal(): number {
    if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) return -1;
    if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) return 1;
    return 0;
  }

  get interact(): boolean {
    return this.isPressed('KeyE') || this.isPressed('Enter') || this.isPressed('ArrowDown');
  }

  get jumping(): boolean {
    return this.isPressed('Space') || this.isPressed('ArrowUp') || this.isPressed('KeyW');
  }

  get ballForm(): boolean {
    return this.isPressed('ShiftLeft') || this.isPressed('ShiftRight') || this.isPressed('KeyB');
  }
}
