/* Admin dashboard. The check below only decides what to SHOW.
   Real protection is in firestore.rules, which refuses non-admins on the server. */
(function () {
  "use strict";
  var CC = window.CC;
  var run = 0;

  function admin() {
    var box = CC.$("#adminBox"), mine = ++run, t = CC.t, esc = CC.esc;
    function deny() { box.innerHTML = '<p class="notice">' + t("adminOnly") + '</p><a class="btn" href="login.html?next=admin.html">' + t("login") + "</a>"; }
    if (!FB.configured) { box.innerHTML = '<p class="notice">' + t("notConfigured") + "</p>"; return; }
    if (!FB.known) { box.textContent = t("wait"); return; }
    if (FB.failed) { box.textContent = t("offline"); return; }
    if (!FB.user) return deny();
    box.textContent = t("wait");
    FB.user.getIdTokenResult(true).then(function (token) {
      if (mine !== run) return;
      if (token.claims.admin !== true) return deny();
      return FB.db.collection("feedback").orderBy("createdAt", "desc").limit(500).get().then(function (snap) {
        if (mine !== run) return;
        var rows = [];
        snap.forEach(function (d) { var x = d.data(); x.id = d.id; rows.push(x); });
        var sum = rows.reduce(function (s, r) { return s + r.rating; }, 0);
        var week = rows.filter(function (r) { return r.createdAt && Date.now() - r.createdAt.toDate().getTime() < 7 * 864e5; }).length;
        var cards = [[rows.length, "total"], [rows.length ? (sum / rows.length).toFixed(1) + " ★" : "—", "average"], [week, "week"], [rows.filter(function (r) { return r.suggestions; }).length, "withSug"]];
        box.innerHTML = '<div class="stats">' + cards.map(function (c) { return '<div class="stat"><strong>' + c[0] + "</strong><span>" + t(c[1]) + "</span></div>"; }).join("") + "</div>" +
          '<section class="panel"><h2>' + t("rating") + "</h2>" + [5, 4, 3, 2, 1].map(function (n) {
            var count = rows.filter(function (r) { return r.rating === n; }).length;
            return '<p class="ratebar"><span>' + n + ' ★</span><progress max="' + (rows.length || 1) + '" value="' + count + '"></progress><span>' + count + "</span></p>";
          }).join("") + "</section>" +
          '<section class="panel"><div class="scroll"><table><thead><tr><th>' + t("date") + "</th><th>" + t("name") + "</th><th>" + t("rating") + "</th><th>" + t("message") + "</th><th>" + t("suggestions") + "</th><th></th></tr></thead><tbody>" +
          (rows.length ? rows.map(function (r) {
            return "<tr><td>" + CC.date(r.createdAt) + "</td><td>" + esc(r.name || "—") + "</td><td>" + esc(r.rating) + ' ★</td><td class="wrapcell">' + esc(r.message) + '</td><td class="wrapcell">' + esc(r.suggestions || "—") + '</td><td><button type="button" class="btn small ghost" data-id="' + esc(r.id) + '">' + t("remove") + "</button></td></tr>";
          }).join("") : '<tr><td colspan="6">' + t("none") + "</td></tr>") +
          '</tbody></table></div></section><p class="hint">' + t("adminNote") + "</p>";
        CC.$$("[data-id]", box).forEach(function (b) {
          b.onclick = function () {
            if (!confirm(t("confirmDel"))) return;
            FB.db.collection("feedback").doc(b.dataset.id).delete().then(admin).catch(function () { alert(t("errGeneric")); });
          };
        });
      });
    }).catch(function (err) {
      console.warn(err.message);
      if (mine === run) box.textContent = t("errGeneric");
    });
  }
  CC.register("admin", admin);
  document.addEventListener("cc:user", admin);
})();
