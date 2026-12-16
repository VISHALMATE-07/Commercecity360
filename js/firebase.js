/* Loads Firebase (only if configured) and offers small helper functions. */
(function () {
  "use strict";
  var VERSION = "13.5.1"; // Firebase browser ("compat") SDK version
  var cfg = window.FIREBASE_CONFIG || {};
  var listeners = [];

  var FB = {
    configured: !!cfg.apiKey && String(cfg.apiKey).indexOf("PASTE_") !== 0,
    user: null,
    known: false,   // true once we know whether someone is signed in
    failed: false,  // true if the SDK could not be loaded
    auth: null,
    db: null
  };

  /* Run cb(user) now (if known) and whenever sign-in state changes. */
  FB.onUser = function (cb) {
    listeners.push(cb);
    if (FB.known) cb(FB.user);
  };
  function publish(user) {
    FB.user = user;
    FB.known = true;
    listeners.forEach(function (cb) { cb(user); });
  }

  function load(name) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://www.gstatic.com/firebasejs/" + VERSION + "/firebase-" + name + "-compat.js";
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  FB.ready = !FB.configured
    ? Promise.resolve(false).then(function () { publish(null); return false; })
    : load("app")
      .then(function () { return Promise.all([load("auth"), load("firestore")]); })
      .then(function () {
        firebase.initializeApp(cfg);
        FB.auth = firebase.auth();
        FB.db = firebase.firestore();
        FB.auth.onAuthStateChanged(publish);
        return true;
      })
      .catch(function (err) {
        console.warn("Firebase could not start:", err && err.message);
        FB.failed = true;
        publish(null);
        return false;
      });

  FB.now = function () { return firebase.firestore.FieldValue.serverTimestamp(); };
  FB.userDoc = function () { return FB.db.collection("users").doc(FB.user.uid); };

  /* Create users/{uid} the first time a person signs in. */
  FB.ensureProfile = function (name) {
    var ref = FB.userDoc();
    return ref.get().then(function (snap) {
      if (snap.exists) return snap.data();
      var data = {
        displayName: String(name || FB.user.displayName || "Learner").slice(0, 60),
        email: FB.user.email,
        createdAt: FB.now(),
        preferredLanguage: window.CC.lang
      };
      return ref.set(data).then(function () { return data; });
    });
  };

  /* Learning progress: users/{uid}/progress/{topicId} */
  FB.getProgress = function () {
    return FB.userDoc().collection("progress").get().then(function (q) {
      var map = {};
      q.forEach(function (d) { map[d.id] = d.data(); });
      return map;
    });
  };
  FB.saveProgress = function (topicId, completed) {
    return FB.userDoc().collection("progress").doc(topicId).set({
      topicId: topicId,
      completed: !!completed,
      lastVisited: FB.now(),
      updatedAt: FB.now()
    });
  };

  window.FB = FB;
})();
