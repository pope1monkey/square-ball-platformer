# Task 5: UI & Polish

## Objective
Add a user interface using Vanilla CSS, improve the aesthetic of the game entities, and add simple particle effects.

## Steps
1.  **HTML/CSS UI HUD:**
    *   Create absolute-positioned HTML elements over the canvas for a HUD.
    *   Display the current inventory of collected keys using colored CSS shapes or SVGs.
    *   Style the HUD using Vanilla CSS (flexbox, padding, borders, typography).
2.  **Entity Aesthetics:**
    *   Improve the `draw` methods of all entities.
    *   Use Canvas drawing paths (lines, arcs) rather than just `fillRect`.
    *   Add shadows, strokes, or gradients to make the player, platforms, and doors look more appealing (Minimalist/Vector style).
3.  **Particle System:**
    *   Create a generic `Particle` class with position, velocity, color, and lifespan.
    *   Spawn a burst of particles when a key is collected.
    *   Spawn a small dust cloud (particles moving upwards) when the player jumps or lands on a platform.
4.  **Game States:**
    *   Add simple start screen and game over/win screen overlays using HTML/CSS.

## Acceptance Criteria
*   HUD accurately displays the keys currently held by the player.
*   Entities have a refined, clean vector look rather than plain rectangles.
*   Particle effects trigger correctly on key collection and jumps.
*   The game can transition between a "Start", "Playing", and "Win" state.