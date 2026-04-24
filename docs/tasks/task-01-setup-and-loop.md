# Task 1: Setup and Game Loop

## Objective
Initialize the project structure, set up the HTML5 Canvas, and implement the core game loop using `requestAnimationFrame`.

## Steps
1.  **Initialize Project:**
    *   Create a new Vite project using the vanilla TypeScript template.
    *   Set up `index.html` with a `<canvas>` element and a UI overlay container.
2.  **Canvas Setup:**
    *   Create a `Game` class in `src/game.ts` (or similar).
    *   Get the 2D rendering context from the canvas.
    *   Implement logic to resize the canvas to fit the window or maintain a specific aspect ratio (e.g., 16:9).
3.  **Game Loop:**
    *   Implement `update(deltaTime)` and `draw(context)` methods.
    *   Use `requestAnimationFrame` to drive the loop, calculating the delta time between frames to ensure smooth movement regardless of frame rate.
4.  **Input Handling (Foundation):**
    *   Set up an `InputHandler` class that listens to `keydown` and `keyup` events and stores the current state of WASD/Arrow keys and the Spacebar.

## Acceptance Criteria
*   The application runs without errors in the browser via Vite.
*   A blank canvas is rendered and responsive to window resizing.
*   A `console.log` inside the update loop confirms delta time is calculating correctly.
*   Pressing keys updates the internal state of the `InputHandler`.