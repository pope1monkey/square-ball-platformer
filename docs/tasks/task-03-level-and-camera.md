# Task 3: Level Loading & Camera

## Objective
Implement a system to load static platforms from data, resolve collisions between the player and platforms, and implement a camera to follow the player.

## Steps
1.  **Level Data Structure:**
    *   Define a level format (e.g., a 2D array or an array of object definitions `{ x, y, width, height }`).
    *   Create a simple test level with floors, walls, and floating platforms.
2.  **Platform Entity:**
    *   Create a `Platform` class with drawing logic (grey or green rectangle).
3.  **AABB Collision Detection:**
    *   Implement a robust Axis-Aligned Bounding Box (AABB) collision resolution function.
    *   Update the player's movement logic to predict the next position and resolve overlaps on the X-axis, then the Y-axis.
    *   Correctly set the player's `grounded` state when colliding with the top of a platform.
4.  **Camera System:**
    *   Create a `Camera` class with `x` and `y` properties.
    *   In the game's `update` loop, make the camera smoothly interpolate towards the player's position.
    *   In the `draw` loop, apply a canvas translation (`ctx.translate(-camera.x, -camera.y)`) before rendering entities, and restore it afterward.

## Acceptance Criteria
*   Platforms are rendered based on level data.
*   Player collides correctly with platforms from all sides (top, bottom, left, right) without getting stuck or glitching through.
*   The camera follows the player, keeping them roughly in the center of the screen as they move through the level.