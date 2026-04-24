# Task 7: SSO, Save Progress, and Deployment

## Objective
Integrate Single Sign-On (SSO) to identify players, save their level progress to a cloud database, and prepare the game for web deployment.

## Steps
1.  **Firebase Project Setup:**
    *   Create a new project in the Firebase Console.
    *   Enable Firebase Authentication (Google provider for SSO).
    *   Enable Firestore Database.
    *   Register a Web App and copy the Firebase configuration object.
2.  **Integrate SDK:**
    *   Install Firebase SDK via npm (`npm install firebase`).
    *   Initialize Firebase in a new file (e.g., `src/firebase.ts`).
3.  **SSO UI & Flow:**
    *   Create an HTML/CSS overlay for the Main Menu with a "Login with Google" button.
    *   Implement the Firebase `signInWithPopup` method.
    *   Listen to `onAuthStateChanged` to detect when a player is logged in or out.
4.  **Save/Load Progress:**
    *   Create a `SaveManager` class.
    *   **Save:** When a player beats a level, write a document to Firestore under a `users` collection (using their UID) containing their `highestLevelReached`.
    *   **Load:** Upon successful login, fetch the user's document from Firestore and update the internal game state to unlock those levels.
5.  **Deployment:**
    *   Set up Firebase Hosting (or Vercel).
    *   Run the production build command (`npm run build`).
    *   Deploy the `dist/` folder using the Firebase CLI (`firebase deploy`) or by linking the GitHub repo to Vercel.

## Acceptance Criteria
*   A player can log into the game using their Google account (SSO).
*   Upon completing a level, the progress is saved to the cloud database.
*   Upon refreshing the page and logging back in, the saved progress is retrieved and applied.
*   The game can be built and deployed successfully to a live web URL.