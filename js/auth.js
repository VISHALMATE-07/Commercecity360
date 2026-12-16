/* Registration, login and the profile page (Firebase Authentication).
   Passwords go only to Firebase Authentication; they are never stored by this site. */
(function () {
  "use strict";
  var CC = window.CC;
  var message = null; // translation key currently shown on the form
  var submitting = false;

  /* Only allow redirects to pages of this website. */
  function nextPage() {
    var next = new URLSearchParams(location.search).get("next") || "";
    return /^(pages\/[a-z-]+\.html|[a-z]+\.html)$/.test(next) ? next : "profile.html";
  }
  function show(key) {
    message = key;
    var el = CC.$("#formMsg");
    if (el) el.textContent = key ? CC.t(key) : "";
  }
  function errorKey(err) {
    var code = err && err.code;
    if (code === "auth/email-already-in-use") return "errUsed";
    if (code === "auth/weak-password" || code === "auth/password-does-not-meet-requirements") return "errWeak";
    if (code === "auth/invalid-email") return "errEmail";
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found" || code === "auth/invalid-login-credentials") return "errCred";
    if (code === "auth/network-request-failed") return "offline";
    return "errGeneric";
  }

  function setupForm(isRegister) {
    var form = CC.$("#authForm");
    function status() {
      var button = CC.$("button", form);
      if (!FB.configured) { button.disabled = true; show("notConfigured"); return; }
      if (FB.failed) { button.disabled = true; show("offline"); return; }
      button.disabled = !FB.auth || submitting;
      show(message);
    }
    if (!form.dataset.ready) {
      form.dataset.ready = "1";
      form.onsubmit = function (e) {
        e.preventDefault();
        var email = CC.$("#email").value.trim(), password = CC.$("#password").value;
        var name = isRegister ? CC.$("#name").value.trim() : "";
        if (isRegister && !name) return show("errName");
        if (!/^\S+@\S+\.\S+$/.test(email)) return show("errEmail");
        if (password.length < 6) return show(isRegister ? "errWeak" : "errCred");
        submitting = true; status(); show("wait");
        var job = isRegister
          ? FB.auth.createUserWithEmailAndPassword(email, password).then(function (r) {
            return r.user.updateProfile({ displayName: name }).then(function () {
              FB.user = r.user;
              return FB.ensureProfile(name);
            });
          })
          : FB.auth.signInWithEmailAndPassword(email, password).then(function (r) { FB.user = r.user; return FB.ensureProfile(); });
        job.then(function () { location.href = nextPage(); })
          .catch(function (err) {
            // The account may exist even if saving the profile failed; continue to the profile page.
            if (FB.auth.currentUser) { console.warn("Profile not saved:", err.message); location.href = nextPage(); return; }
            submitting = false; status(); show(errorKey(err));
          });
      };
      document.addEventListener("cc:user", status);
    }
    status();
  }
  CC.register("login", function () { setupForm(false); });
  CC.register("register", function () { setupForm(true); });

  /* ---------- profile ---------- */
  var run = 0;
  function profile() {
    var box = CC.$("#profileBox"), mine = ++run, t = CC.t, esc = CC.esc;
    if (!FB.configured) { box.innerHTML = '<p class="notice">' + t("notConfigured") + "</p>"; return; }
    if (!FB.known) { box.textContent = t("wait"); return; }
    if (FB.failed) { box.textContent = t("offline"); return; }
    if (!FB.user) { box.innerHTML = "<p>" + t("loginNeeded") + '</p><a class="btn" href="login.html?next=profile.html">' + t("login") + "</a>"; return; }
    box.textContent = t("wait");
    Promise.all([
      FB.ensureProfile(),
      FB.getProgress(),
      FB.userDoc().collection("quizResults").orderBy("completedAt", "desc").limit(20).get()
    ]).then(function (out) {
      if (mine !== run) return;
      var data = out[0], progress = out[1], results = [];
      out[2].forEach(function (d) { results.push(d.data()); });
      var done = CC.ORDER.filter(function (id) { return progress[id] && progress[id].completed; });
      box.innerHTML = '<section class="panel"><h2>' + esc(data.displayName) + "</h2><p>" + esc(FB.user.email) + "<br>" + t("memberSince") + ": " + CC.date(data.createdAt) + "</p></section>" +
        '<section class="panel"><h2>' + t("yourProgress") + ": " + done.length + " / " + CC.ORDER.length + '</h2><progress max="' + CC.ORDER.length + '" value="' + done.length + '"></progress><h3>' + t("completedTopics") + "</h3>" +
        (done.length ? '<div class="chips">' + done.map(function (id) { return '<a class="chip" href="' + CC.topicUrl(id) + '">✓ ' + esc(CC.topic(id).t) + "</a>"; }).join("") + "</div>" : "<p>" + t("none") + "</p>") + "</section>" +
        '<section class="panel"><h2>' + t("quizHistory") + "</h2>" + (results.length
          ? '<div class="scroll"><table><tbody>' + results.map(function (r) { return "<tr><td>" + CC.date(r.completedAt) + "</td><td>" + esc(r.score) + " / " + esc(r.totalQuestions) + "</td><td>" + esc(r.percentage) + "%</td></tr>"; }).join("") + "</tbody></table></div>"
          : "<p>" + t("none") + "</p>") + "</section>";
    }).catch(function (err) {
      console.warn(err.message);
      if (mine === run) box.textContent = t("errGeneric");
    });
  }
  CC.register("profile", profile);
  document.addEventListener("cc:user", function () { if (document.body.dataset.page === "profile") profile(); });
})();
