# Task 6: Booster Launchers

## Objective
Implement booster launchers in the environment that dynamically propel the player in a specific direction upon contact.

## Steps
1.  **Booster Entity:**
    *   Create a `BoosterLauncher` class.
    *   Properties should include `x`, `y`, `width`, `height`, and a `direction` vector (e.g., `{ x: 0, y: -1 }` for straight up, `{ x: 1, y: -1 }` for up-right).
    *   Add a `power` scalar property to define the launch strength.
2.  **Rendering:**
    *   Implement a `draw` method that renders the launcher as an arrow or a chevron pointing in its configured `direction`. Use Canvas path drawing.
3.  **Collision and Trigger Logic:**
    *   Add the `BoosterLauncher` objects to the level's trigger array.
    *   In the game loop, check for AABB intersection between the Player and any Booster.
    *   When an overlap occurs, override the player's current `vx` and `vy` with the booster's `direction` vector multiplied by its `power`.
    *   Reset the player's double jump or dash states (if applicable) so they have full maneuverability after being launched.
4.  **Effects:**
    *   Add a quick visual flash or spawn a burst of particles pointing in the launch direction when activated.

## Acceptance Criteria
*   Boosters are visible in the level and clearly indicate their launch direction.
*   When the player touches a booster, they are instantly launched in the indicated direction at high speed.
*   The launch overrides the player's current falling or moving momentum.