/* Builds each of the 15 topic pages from the data files. */
(function () {
  "use strict";
  var CC = window.CC;
  var id = document.body.getAttribute("data-topic");
  var progress = null, visitedFor = null;

  function list(items, cls) {
    return "<ul class='" + (cls || "") + "'>" + items.map(function (x) { return "<li>" + CC.esc(x) + "</li>"; }).join("") + "</ul>";
  }

  function completeButton() {
    var box = CC.$("#completeBox");
    if (!box) return;
    if (!window.FB || !FB.user) {
      box.innerHTML = '<a class="btn ghost" href="../login.html?next=pages/' + id + '.html">' + CC.t("loginToMark") + "</a>";
      return;
    }
    var done = !!(progress && progress[id] && progress[id].completed);
    box.innerHTML = '<button type="button" class="btn' + (done ? " success" : "") + '" aria-pressed="' + done + '">' + CC.t(done ? "unmark" : "markDone") + '</button> <span role="status"></span>';
    var button = CC.$("button", box);
    button.disabled = progress === null;
    button.onclick = function () {
      button.disabled = true;
      FB.saveProgress(id, !done).then(function () {
        progress[id] = { completed: !done };
        completeButton();
      }).catch(function () { button.disabled = false; CC.$("span", box).textContent = CC.t("errGeneric"); });
    };
  }

  /* Record the visit (lastVisited) for signed-in users. */
  document.addEventListener("cc:user", function () {
    if (!FB.user) { progress = null; visitedFor = null; completeButton(); return; }
    if (visitedFor === FB.user.uid) { completeButton(); return; }
    visitedFor = FB.user.uid;
    completeButton();
    FB.getProgress().then(function (map) {
      progress = map;
      completeButton();
      return FB.saveProgress(id, !!(map[id] && map[id].completed));
    }).catch(function (e) { console.warn("Progress not available:", e.message); });
  });

  CC.register("topic", function (main) {
    var t = CC.t, esc = CC.esc;
    var topic = CC.topic(id), meta = CC.META[CC.ORDER.indexOf(id)], n = CC.ORDER.indexOf(id);
    var before = CC.ORDER[n - 1], after = CC.ORDER[n + 1];
    var demo = CC.demos && CC.demos[id];
    document.title = topic.t + " · Commerce City 360°";
    main.innerHTML =
      '<section class="hero small"><div class="wrap"><p class="eyebrow">' + t(meta.cat) + " · " + (n + 1) + " / " + CC.ORDER.length + '</p><h1><span aria-hidden="true">' + meta.icon + "</span> " + esc(topic.t) + '</h1><p class="lead">' + esc(topic.i) + "</p></div></section>" +
      '<div class="wrap topic">' +
      (demo ? '<section class="panel demo" id="demo" aria-live="off"></section>' : "") +
      '<section class="panel"><h2>' + t("diagram") + '</h2><ol class="flow">' + topic.d.map(function (label, i) {
        return '<li><span aria-hidden="true">' + meta.flow[i] + "</span>" + esc(label) + "</li>";
      }).join("") + "</ol></section>" +
      '<section class="panel"><h2>' + t("explanation") + '</h2><div class="explain">' + topic.s.map(function (s) {
        return "<article><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></article>";
      }).join("") + "</div></section>" +
      '<div class="two"><section class="panel"><h2>' + t("functions") + "</h2>" + list(topic.f) + '</section><section class="panel"><h2>' + t("examples") + "</h2>" + list(topic.e) + "</section></div>" +
      '<section class="panel key"><h2>' + t("keyPoints") + "</h2>" + list(topic.p, "ticks") + "</section>" +
      (id === "commerce-network" ? '<section class="panel key" id="conclusion"><h2>' + t("conclusion") + "</h2><p>" + t("conclusionText") + "</p></section>" : "") +
      '<div id="completeBox" class="center"></div>' +
      "<section><h2>" + t("related") + '</h2><div class="chips">' + meta.rel.map(function (r) {
        return '<a class="chip" href="' + r + '.html">' + esc(CC.topic(r).t) + "</a>";
      }).join("") + "</div></section>" +
      '<nav class="pager" aria-label="' + t("prev") + " / " + t("next") + '">' +
      (before ? '<a href="' + before + '.html">← ' + t("prev") + "<b>" + esc(CC.topic(before).t) + "</b></a>" : "<span></span>") +
      (after ? '<a class="right" href="' + after + '.html">' + t("next") + " →<b>" + esc(CC.topic(after).t) + "</b></a>" : '<a class="right" href="../quiz.html">' + t("next") + " →<b>" + t("quiz") + "</b></a>") +
      "</nav></div>";
    if (demo) demo(CC.$("#demo"));
    completeButton();
  });
})();
