/* Revision notes built from the lesson data, so they always match the lessons. */
(function () {
  "use strict";
  var CC = window.CC;
  var chosen = "all";

  function list(items) { return "<ul>" + items.map(function (x) { return "<li>" + CC.esc(x) + "</li>"; }).join("") + "</ul>"; }

  CC.register("notes", function (main) {
    var t = CC.t, esc = CC.esc;
    var ids = chosen === "all" ? CC.ORDER : [chosen];
    main.innerHTML = '<div class="wrap notes"><h1>' + t("notesTitle") + '</h1><p class="print-only">Commerce City 360° · ' + t("tagline") + "</p>" +
      '<div class="toolbar no-print"><label>' + t("language") + ' <select id="noteLang"><option value="en">English</option><option value="hi">हिन्दी</option><option value="mr">मराठी</option></select></label>' +
      "<label>" + t("topicSelect") + ' <select id="noteTopic"><option value="all">' + t("allTopics") + "</option>" + CC.ORDER.map(function (id) { return '<option value="' + id + '">' + esc(CC.topic(id).t) + "</option>"; }).join("") + "</select></label>" +
      '<button type="button" class="btn" id="printBtn">🖨️ ' + t("print") + '</button></div><p class="hint no-print">' + t("printHint") + "</p>" +
      ids.map(function (id) {
        var x = CC.topic(id);
        return '<article class="panel note"><h2>' + (CC.ORDER.indexOf(id) + 1) + ". " + esc(x.t) + "</h2><p>" + esc(x.i) + "</p>" +
          x.s.map(function (s) { return "<p><b>" + esc(s[0]) + ":</b> " + esc(s[1]) + "</p>"; }).join("") +
          "<h3>" + t("keyPoints") + "</h3>" + list(x.p) + "<h3>" + t("functions") + "</h3>" + list(x.f) + "<h3>" + t("examples") + "</h3>" + list(x.e) + "</article>";
      }).join("") +
      (chosen === "all" ? '<article class="panel note"><h2>' + t("conclusion") + "</h2><p>" + t("conclusionText") + "</p></article>" : "") + "</div>";
    var lang = CC.$("#noteLang"), topic = CC.$("#noteTopic");
    lang.value = CC.lang;
    topic.value = chosen;
    lang.onchange = function () { CC.setLang(lang.value); };
    topic.onchange = function () { chosen = topic.value; document.dispatchEvent(new Event("cc:language")); CC.$("#noteTopic").focus(); };
    CC.$("#printBtn").onclick = function () { window.print(); };
  });
})();
