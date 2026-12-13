# COMMERCE CITY 360°
### One City. Countless Connections.

A responsive educational website that explains how commercial activities connect. Built with HTML, CSS and vanilla JavaScript. Firebase Authentication and Cloud Firestore are optional until configured.

## Open the website
1. Extract the ZIP file.
2. Open the extracted `Commerce_City_360_Complete_Project` folder.
3. Double-click `index.html` for the static learning experience. For best results use VS Code and its Live Server extension while developing.
4. The public learning pages, topic directory, simulations and quiz work without Firebase.

## Firebase setup
See [FIREBASE_SETUP.md](FIREBASE_SETUP.md). Copy `config/firebase-config.example.js` to `config/firebase-config.js`, replace the placeholders with your Firebase Web App configuration, enable Email/Password Authentication, create Firestore, and publish `firebase/firestore.rules`.

## GitHub Pages
See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md). Upload the contents of this folder to a new GitHub repository and enable Pages from the `main` branch, root folder.

## Main folders
- `index.html`, `dashboard.html`, `quiz.html`, `feedback.html`, `login.html`, `register.html`, `profile.html`, `admin.html`, `notes.html`: site entry pages.
- `pages/`: individual topic pages.
- `css/style.css`: shared visual styling.
- `js/app.js`: page rendering, interactions, Firebase integration.
- `js/topics.js`: English topic content.
- `js/translations.js`: interface label dictionaries.
- `notes/`: downloadable PDF revision sheets.
- `firebase/`: Firestore rules and Firebase CLI config.
- `config/`: safe Firebase web config template.

## Editing content
Edit `js/topics.js` to change topic definitions, explanations and examples. Add a topic object with a unique `id`, then create a matching `pages/<id>.html` file by copying an existing topic page. Add translation keys to `js/translations.js` when adding interface labels.

## Important limitations
- Hindi and Marathi interface labels and PDF revision sheets are included; the detailed topic explanations are currently English. Translate topic text in `js/topics.js` to provide full multilingual educational content.
- Firebase-dependent account, progress, quiz-save, feedback and admin features require your own Firebase project and valid configuration.
- Public Firestore feedback rules validate fields but do not provide robust rate limiting. Consider Firebase App Check and a trusted backend endpoint for production.
- Client-side quiz scoring is suitable for learning, not high-stakes assessment.
- The stock and QR experiences are simulations only; no real trades or payments occur.
