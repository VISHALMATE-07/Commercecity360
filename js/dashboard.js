/* Learning dashboard: search, category filters and progress. */
(function () {
  "use strict";
  var CC = window.CC;
  var query = "", category = "all", progress = null;
  var CATS = ["all", "catBasics", "catGoods", "catMoney", "catServices"];

  function searchText(id) {
    var x = CC.topic(id);
    var all = [x.t, x.i].concat(x.f, x.e, x.p, x.d, x.s.map(function (s) { return s.join(" "); }));
    return all.join(" ").toLocaleLowerCase();
  }
  function drawCards() {
    var words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    var found = CC.META.filter(function (m) {
      if (category !== "all" && m.cat !== category) return false;
      var text = searchText(m.id);
      return words.every(function (w) { return text.indexOf(w) >= 0; });
    });
    CC.$("#cards").innerHTML = found.map(function (m) {
      var x = CC.topic(m.id), done = progress && progress[m.id] && progress[m.id].completed;
      return '<a class="card topic-card ' + m.cat + '" href="' + CC.topicUrl(m.id) + '"><span class="icon" aria-hidden="true">' + m.icon + "</span>" +
        (done ? '<span class="badge">✓ ' + CC.t("done") + "</span>" : "") + "<h3>" + CC.esc(x.t) + "</h3><p>" + CC.esc(x.i) + '</p><span class="more">' + CC.t("open") + " →</span></a>";
    }).join("");
    CC.$("#empty").hidden = found.length > 0;
  }
  function drawProgress() {
    var box = CC.$("#progressBox");
    if (!window.FB || !FB.user) {
      box.innerHTML = "<p>" + CC.t("loginForProgress") + "</p>";
      return;
    }
    var count = CC.ORDER.filter(function (id) { return progress && progress[id] && progress[id].completed; }).length;
    box.innerHTML = "<h2>" + CC.t("yourProgress") + ": " + count + " / " + CC.ORDER.length + '</h2><progress max="' + CC.ORDER.length + '" value="' + count + '" aria-label="' + CC.t("yourProgress") + '"></progress>';
  }

  CC.register("dashboard", function (main) {
    main.innerHTML = '<section class="hero small"><div class="wrap"><h1>' + CC.t("dashTitle") + "</h1></div></section>" +
      '<div class="wrap"><section class="panel" id="progressBox"></section><section class="filters"><label for="search">' + CC.t("search") + '</label><input type="search" id="search" placeholder="' + CC.t("searchPh") + '">' +
      '<div class="chips" role="group">' + CATS.map(function (c) { return '<button type="button" class="chip" data-c="' + c + '" aria-pressed="' + (c === category) + '">' + CC.t(c) + "</button>"; }).join("") +
      '</div></section><p id="empty" role="status" hidden>' + CC.t("noResults") + '</p><div class="grid" id="cards"></div></div>';
    var input = CC.$("#search");
    input.value = query;
    input.oninput = function () { query = input.value; drawCards(); };
    CC.$$("[data-c]", main).forEach(function (b) {
      b.onclick = function () {
        category = b.dataset.c;
        CC.$$("[data-c]", main).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        drawCards();
      };
    });
    drawProgress();
    drawCards();
  });

  document.addEventListener("cc:user", function () {
    progress = null;
    drawProgress(); drawCards();
    if (FB.user) FB.getProgress().then(function (map) { progress = map; drawProgress(); drawCards(); })
      .catch(function () { CC.$("#progressBox").textContent = CC.t("errGeneric"); });
  });
})();
