# Task 2: Player Movement & Physics

## Objective
Implement a controllable player entity with gravity, jumping, double jumping, basic bounding box collision, and a ball form transformation.

## Steps
1.  **Player Entity & Ball Form:**
    *   Create a `Player` class with properties for position (x, y), velocity (vx, vy), size (width, height), and state (grounded, jumping, isBall).
    *   Implement a keybind listener (e.g., Shift or 'B') to toggle the `isBall` state while held.
    *   Implement a `draw` method that renders a square helmet when `isBall` is false, and a metallic ball (circle with metallic gradient/coloring) when `isBall` is true.
2.  **Horizontal Movement:**
    *   In the `Player.update` method, apply acceleration based on `InputHandler` state (left/right).
    *   Apply friction/damping when no keys are pressed.
    *   Clamp horizontal velocity to a maximum speed.
3.  **Vertical Movement & Gravity:**
    *   Apply a constant gravity force to `vy` every frame.
    *   Clamp `vy` to a terminal velocity.
4.  **Jumping & Double Jump:**
    *   When the jump key is pressed and the player is `grounded`, apply a fixed negative vertical impulse to `vy`. The jump height must be identical every time.
    *   Add a `canDoubleJump` boolean. If pressed while mid-air and `canDoubleJump` is true, apply a second impulse and set it to false. Reset it when `grounded`.
5.  **Basic Bounds Collision:**
    *   Prevent the player from falling through the bottom of the canvas (temporary ground) to test movement.

## Acceptance Criteria
*   Player can move left and right smoothly.
*   Player falls down due to gravity and stops at the bottom of the screen.
*   Player can jump, and every jump reaches the exact same height.
*   Player can perform a double jump exactly once before hitting the ground again.
*   Player transforms between a square helmet and a metallic ball by holding and releasing a keybind.