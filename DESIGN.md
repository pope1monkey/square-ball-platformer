# Platformer Game Design Document

## 1. Overview
A 2D platformer game set in a Fantasy/Medieval theme. The game emphasizes precise movement, exploration, and puzzle-solving through the collection of keys to unlock doors and progress through levels. The visual style is a clean, minimalist vector aesthetic, implemented using HTML5 Canvas primitives and Vanilla CSS for UI elements. Players can log in using SSO to save their progress and play across sessions.

## 2. Core Mechanics

### 2.1 Player Movement
*   **Horizontal Movement:** The player can move left and right with smooth acceleration and deceleration (friction).
*   **Jumping:** A responsive jump mechanic with a fixed jump height. Every jump applies the same vertical impulse regardless of how long the button is held.
*   **Double Jump:** The player can execute a second jump while mid-air, allowing for course correction and reaching higher platforms.
*   **Ball Form:** The player can hold a specific keybind to transform into a metallic ball. Releasing the key reverts the player back to their default square helmet form.
*   **Gravity:** Constant downward force applied to entities not grounded. Terminal velocity limits max fall speed.

### 2.2 Booster Launchers
*   **Directional Boosts:** Specialized launcher pads placed in the environment. When the player touches a launcher, they are immediately propelled at high speed in the direction the launcher is pointing (Up, Down, Left, Right, or diagonally).
*   **Momentum:** This boost overrides the player's current velocity, allowing for traversal over large gaps or reaching high areas.

### 2.3 Doors & Keys
*   **Keys:** Collectible items scattered throughout the level. Keys are color-coded (e.g., Gold, Silver) to correspond to specific doors.
*   **Doors:** Obstacles that block progression. They require a specific key to open. When the player holding the correct key interacts with the door, the door unlocks, the key is consumed, and the path is cleared.
*   **Interaction:** Automatic collision-based collection for keys. Doors unlock automatically upon contact if the player possesses the required key.

## 3. Game Entities

*   **Player Character:** The character is a square helmet in its default state. By holding a designated keybind, the character transforms into a metallic ball.
*   **Booster Launchers:** Arrow-shaped or cannon-like blocks that indicate the direction of the launch.
*   **Platforms:** Static solid blocks making up the terrain (ground, walls, floating platforms).
*   **Keys:** Distinctly colored and shaped objects (e.g., small glowing diamonds or triangles).
*   **Doors:** Tall, solid blocks colored to match their corresponding keys, perhaps with a visual "lock" indicator.
*   **Goal/Exit:** A portal or gateway marking the end of the level.

## 4. Art & Aesthetic Style

*   **Style:** Minimalist / Vector Style.
*   **Visuals:** Clean lines, flat bold colors, and geometric shapes. No external image assets will be used initially; everything will be procedurally drawn using the Canvas API.
*   **Palette:** Fantasy/Medieval inspired but modern. Deep greens for forests, slate greys for castle walls, bright golds for keys, and a contrasting color (e.g., vibrant blue or red) for the player character.
*   **UI/HUD:** Minimalist on-screen display for collected keys and level timer, styled using Vanilla CSS with rounded corners, subtle shadows, and a clean sans-serif font.
*   **Effects:** Simple particle systems (drawn via Canvas) for jump dust, key collection, door unlocking, and booster launches.

## 5. Technical Implementation & Deployment

*   **Core Engine:** HTML5 Canvas API driven by Vanilla TypeScript.
*   **User Interface:** HTML overlays styled with Vanilla CSS (no Tailwind or external frameworks).
*   **Build Tool:** Vite (recommended for fast TypeScript compilation and dev server).
*   **Physics:** Custom AABB collision detection and simple Euler integration.
*   **Authentication (SSO) & Backend:** 
    *   **Firebase Authentication:** Used to allow players to log in via Single Sign-On (Google, GitHub, etc.) before or during gameplay.
    *   **Firebase Firestore:** A NoSQL database used to store player profiles and their saved progress (e.g., highest level reached, collected permanent items).
*   **Deployment:**
    *   **Firebase Hosting or Vercel:** The built Vite project (HTML/JS/CSS) will be deployed as a static web application to Firebase Hosting or Vercel, making it accessible via a standard web URL.

## 6. Architecture

### 6.1 Game Loop
A standard `requestAnimationFrame` loop handling:
1.  **Input:** Poll keyboard state.
2.  **Update:** Calculate physics, resolve collisions, handle triggers (boosters, keys).
3.  **Render:** Clear canvas and redraw all entities.

### 6.2 State Management
*   **Input Manager:** Tracks key presses.
*   **Level Manager:** Loads level data and instantiates game objects.
*   **Collision System:** Resolves intersections and trigger areas.
*   **Auth/Save Manager:** Interfaces with Firebase to load and save player data asynchronously.

## 7. Implementation Plan (Tasks)

The implementation is broken down into detailed markdown files located in the plans directory:
1.  [Task 1: Setup and Game Loop](./task-01-setup-and-loop.md)
2.  [Task 2: Player Movement & Physics](./task-02-player-physics.md)
3.  [Task 3: Level Loading & Camera](./task-03-level-and-camera.md)
4.  [Task 4: Keys & Doors](./task-04-keys-and-doors.md)
5.  [Task 5: UI & Polish](./task-05-polish.md)
6.  [Task 6: Booster Launchers](./task-06-boosters.md)
7.  [Task 7: SSO, Save Progress, and Deployment](./task-07-auth-and-save.md)