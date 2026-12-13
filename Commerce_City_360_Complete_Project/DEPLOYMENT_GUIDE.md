# GitHub Pages deployment

1. Sign in to GitHub and create a new public repository, for example `commerce-city-360`.
2. Extract this ZIP. Open the project folder.
3. Before uploading, create your own `config/firebase-config.js` only if you want Firebase features. Do not commit private service-account keys. The web config is designed to be public; Firestore Rules protect data.
4. Upload the project files and folders to the repository root (so `index.html` is at the root).
5. In the repository, open Settings → Pages.
6. Under Build and deployment, choose Deploy from a branch.
7. Select branch `main` and folder `/ (root)`, then Save.
8. Wait for GitHub Pages to publish. Open the URL shown on the Pages settings screen.
9. Test navigation, CSS, topics, quiz and simulations. If Firebase is configured, test registration and feedback too.

The project uses relative asset paths for its project-site URL. Do not put the whole project inside an extra nested folder in the repository.
