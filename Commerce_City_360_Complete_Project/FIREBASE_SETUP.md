# Firebase setup — beginner guide

1. Open https://console.firebase.google.com/ and create a project.
2. Add a Web App to the project. Copy its Firebase web configuration.
3. In this project, copy `config/firebase-config.example.js` and rename the copy to `firebase-config.js`.
4. Paste your own web configuration values into `firebase-config.js`. This file is ignored by Git.
5. In Firebase Console, open Authentication → Sign-in method → enable Email/Password.
6. Open Firestore Database → Create database.
7. Open Firestore Rules and paste the contents of `firebase/firestore.rules`, then Publish.
8. Add your GitHub Pages domain to Authentication → Settings → Authorized domains.

## Administrator access
Admin access uses the Firebase Authentication custom claim `admin: true`. Set this claim only from a trusted environment using Firebase Admin SDK. Never put service-account keys in this website or public GitHub repository. A client-editable profile field is not an administrator credential.

## Important timestamp note
The rules expect Firestore server timestamps for createdAt/completedAt/lastVisited/updatedAt. The app uses `serverTimestamp()` for these writes.
