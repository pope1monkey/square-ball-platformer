# Task 4: Keys & Doors

## Objective
Implement collectible keys and locked doors to complete the core gameplay loop.

## Steps
1.  **Key Entity:**
    *   Create a `Key` class with color and position.
    *   Render it as a distinct shape (e.g., a glowing yellow triangle or diamond).
    *   Implement collision detection (trigger overlap) with the player.
2.  **Inventory State:**
    *   Add an inventory system to the `Game` or `Player` to track collected keys (e.g., a Set or Array of color IDs).
3.  **Door Entity:**
    *   Create a `Door` class with a required key color.
    *   Render it as a solid block matching the key color.
    *   Implement it as a solid collision object (like a platform).
4.  **Interaction:**
    *   When the player overlaps a Key, remove the key from the level and add it to the inventory.
    *   When the player collides with a Door, check if the required key is in the inventory. If yes, remove the key from inventory, open/destroy the door, and allow the player to pass.
5.  **Level Goal (Bonus):**
    *   Implement a "Goal" entity that, when touched, triggers a level complete state.

## Acceptance Criteria
*   Keys are drawn in the level and disappear when touched by the player.
*   Doors block the player completely if the required key is not held.
*   Doors open and allow passage instantly upon collision if the correct key is held.