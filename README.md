# Commerce City 360°

**Welcome to Commerce City. One City. Countless Connections.**
An educational website (English, हिन्दी, मराठी) built with HTML, CSS, JavaScript and Firebase.

## 1. What goes where

```
Commerce_City_360/
├── index.html         City homepage
├── dashboard.html     Search, filters, progress
├── login.html  register.html  profile.html
├── quiz.html  feedback.html  admin.html  notes.html
├── pages/             15 topic pages (conclusion is at the end of commerce-network.html)
├── css/               style, dashboard, topics, responsive
├── js/
│   ├── firebase-config.js   ← the ONLY file you edit
│   ├── firebase.js          connects to Firebase
│   ├── language.js          interface words in 3 languages
│   ├── main.js              header, footer, city illustration, homepage
│   ├── topics-data.js       topic list + English lessons
│   ├── topics-hi.js         Hindi lessons
│   ├── topics-mr.js         Marathi lessons
│   ├── topic-page.js  simulations.js  dashboard.js  quiz.js
│   └── auth.js  feedback.js  admin.js  notes.js
├── firestore.rules    database security
└── README.md
```

## 2. Run it on your Windows laptop (no Firebase needed)

1. Right-click the ZIP → **Extract All**.
2. Open the `Commerce_City_360` folder. Double-click `index.html` to view it.
3. To test login and feedback, run a small local web server instead. Click the folder's address bar, type `cmd`, press Enter, then run:
   ```
   py -m http.server 8000
   ```
   (If `py` is not found, try `python -m http.server 8000`.)
4. Open <http://localhost:8000> in Chrome or Edge. Press `Ctrl + C` in the black window to stop.

Lessons, city, languages, search, quiz, simulations and notes work immediately. Accounts and feedback show a "not set up" message until you finish step 3 below.

## 3. Firebase setup

**Firebase** is Google's ready-made back end. It gives us *logins* and an online *database*, so you do not write a server. The free **Spark** plan is enough for an exhibition. Button names in the console change from time to time; look for the closest match.

1. **Create a project.** Go to <https://console.firebase.google.com>, sign in with Google, choose **Create a project**, name it `commerce-city-360`. Google Analytics is not needed; turn it off.
2. **Register a web app.** In the project overview click the **Web** icon `</>` (or **Add app → Web**). Give a nickname. Do not tick Firebase Hosting.
3. **Find the configuration.** Firebase shows a block starting `const firebaseConfig = {`. You can find it again under **⚙ Project settings → General → Your apps**.
4. **Paste it.** Open `js/firebase-config.js` in Notepad. Replace only the six values inside the quotes with yours. Keep the line `window.FIREBASE_CONFIG = {`. Save.
5. **Turn on logins.** **Authentication** (under Build or Security) → **Get started** → **Sign-in method** → **Email/Password** → enable the first switch → **Save**.
6. **Create the database.** **Firestore Database** → **Create database** → Standard edition if asked → location `asia-south1 (Mumbai)` → **Start in production mode** (everything locked until you add rules).
7. **Publish the security rules.** **Firestore Database → Rules** tab. Delete what is there, paste the whole of `firestore.rules`, click **Publish**. Rules are the server-side guard that decides who may read or write.
8. **Test accounts.** Run the local server (section 2), open Register, create an account. Check **Authentication → Users** and **Firestore → Data → users**. Log out, log in. Open a topic and press *Mark as completed*, finish the quiz, then open Profile.
9. **Test feedback.** Send a message on the Feedback page. It appears in **Firestore → Data → feedback**.

## 4. Make yourself the administrator

An admin is marked by a **custom claim** `admin: true`, a tag that Firebase itself signs into your login. It can only be set from a trusted place, never from the website. We use **Google Cloud Shell** (a free terminal in your browser; nothing to install).

1. Register your own account on the website first.
2. In **Authentication → Users**, copy your **User UID**.
3. Note your **Project ID** (Project settings → General).
4. Open <https://shell.cloud.google.com> with the same Google account that owns the project.
5. Run these one at a time, replacing `YOUR_PROJECT_ID`:
   ```
   gcloud config set project YOUR_PROJECT_ID
   gcloud auth application-default login
   gcloud auth application-default set-quota-project YOUR_PROJECT_ID
   export GOOGLE_CLOUD_QUOTA_PROJECT=YOUR_PROJECT_ID
   pip install --user firebase-admin
   ```
   The `login` command gives you a link; open it, allow access and paste the code back.
6. Start Python by typing `python3`, then type (with your values):
   ```python
   import firebase_admin
   from firebase_admin import auth
   firebase_admin.initialize_app(options={"projectId": "YOUR_PROJECT_ID"})
   auth.set_custom_user_claims("YOUR_USER_UID", {"admin": True})
   print(auth.get_user("YOUR_USER_UID").custom_claims)
   exit()
   ```
   You should see `{'admin': True}`.
7. Finally run `gcloud auth application-default revoke` to remove the temporary login.
8. On the website, log out, log in again, and click **Admin** in the footer.

To remove admin rights, use `auth.set_custom_user_claims("UID", {})`. **Never** download a service-account key into this project or upload one to GitHub.

## 5. Publish with GitHub Pages

1. Create an account at <https://github.com>.
2. **+ → New repository**. Name: `commerce-city-360`. Choose **Public**. Create.
3. Click **uploading an existing file**. Open your `Commerce_City_360` folder, select **everything inside it** (`Ctrl + A`) and drag it into the browser. `index.html` must be at the top level of the repository. Click **Commit changes**.
4. **Settings → Pages**.
5. Source: **Deploy from a branch**. Branch: `main`, folder: `/ (root)`. **Save**.
6. Wait a few minutes. The address is `https://YOUR-USERNAME.github.io/commerce-city-360/`.
7. In Firebase: **Authentication → Settings → Authorised domains → Add domain** → `YOUR-USERNAME.github.io` (the domain only). Also add `localhost` if you want to use it and it is not listed.
8. Open the site and test every page on laptop and phone.

To update later: **Add file → Upload files** with the changed files, in the same folders.

## 6. Exhibition day checklist

- Open the published site once on the venue's internet.
- Keep the extracted folder on your laptop: if the internet fails, double-click `index.html`. Everything except accounts and feedback still works.
- Do not leave your admin account logged in on a visitor computer.
- Try: click a building → change language → run the biscuit animation → quiz.

## 7. Problems and fixes

| Problem | Fix |
|---|---|
| "This feature needs Firebase" | `firebase-config.js` still has `PASTE_` values, or was not saved/uploaded. |
| "Missing or insufficient permissions" (press F12 → Console) | Publish `firestore.rules` again (step 3.7). |
| Login says something went wrong | Check Email/Password is enabled (step 3.5). |
| Admin page says only for administrator | Redo section 4, then log out and in. |
| 404 on GitHub Pages | `index.html` must be in the repository root; file names are case-sensitive. |
| Old version still showing | Wait a few minutes, then press `Ctrl + F5`. |

## 8. Good to know

- The Firebase web configuration is public by design. The rules protect the data.
- Anyone can send feedback without logging in, so someone could send spam. After the exhibition you can turn submissions off (change `allow create` for feedback to `if false`), or set up Firebase **App Check**.
- Quiz scores are calculated in the browser, so a technical user could fake their own score. Treat them as personal practice, not an exam.
- Have a Hindi and Marathi speaker proofread the lessons before the exhibition.
- Tax rates and laws change. Check GST and income-tax statements near your exhibition date.
- To edit lesson text, change `js/topics-data.js` (and the Hindi and Marathi files).
