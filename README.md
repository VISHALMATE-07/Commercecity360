# COMMERCE CITY 360°
### One City. Countless Connections.

A beginner-friendly educational website made with plain HTML, CSS, JavaScript and Firebase. No React, Node.js, package installation or build process is required.

## Open the website
1. Extract this ZIP. 2. Open the folder. 3. Double-click `index.html`. Public learning pages and simulations work without login.

## Firebase setup (optional)
You only need to edit **one file: `js/firebase-config.js`**.
1. Visit https://console.firebase.google.com/ and create a project.
2. Add a Web app (`</>`), then copy its configuration values.
3. Replace the example values in `js/firebase-config.js`.
4. In Authentication → Get started → Sign-in method, enable Email/Password.
5. In Firestore Database, create a database. Open Rules, paste `firestore.rules`, and Publish.
6. Run the site from a local web server or GitHub Pages when testing Firebase.

The public site still opens if Firebase is not configured. Login, registration, cloud quiz saving and feedback submission need Firebase. Firebase web config is not a service-account key. Never upload service-account JSON or private keys.

## Admin access
Admin access requires a trusted Firebase custom claim `admin: true`. It must be assigned from a trusted environment using Firebase Admin SDK. Never put Admin SDK credentials in this website. Hiding a button is not security; the included Firestore rules also check the claim.

## GitHub Pages
Create a repository, upload the contents of this folder, then Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

## Folder guide
- `index.html`, `dashboard.html`, `login.html`, `register.html`, `profile.html`, `quiz.html`, `feedback.html`, `admin.html`, `notes.html`: main pages.
- `pages/`: individual topic pages.
- `css/`: all website styling.
- `js/`: all website behaviour, topic content, Firebase connection and simulations.
- `firestore.rules`: database security rules.

## Editing
Colours and general design: `css/style.css`; dashboard cards: `css/dashboard.css`; topic layouts: `css/topics.css`; responsive layout: `css/responsive.css`; topic explanations: `js/topics-data.js`; Firebase values: `js/firebase-config.js`; quiz questions: `js/quiz.js`.

## Safety notes
Payment and stock-market activities are simulations only. They do not move real money or trade real shares. Browser-side quiz results are for learning only and can be manipulated; do not use them for high-stakes assessment. Public feedback can be spammed; for a public production launch, enable Firebase App Check and consider a trusted rate-limiting service.
