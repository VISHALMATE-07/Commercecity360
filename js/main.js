/* Shared parts of every page: header, footer, helpers, city map, page start-up. */
(function () {
  "use strict";
  var CC = window.CC;
  var body = document.body;
  var root = body.getAttribute("data-root") || "";   // "" or "../" (works on GitHub Pages)
  var page = body.getAttribute("data-page");
  var renderers = {};

  CC.root = root;
  CC.register = function (name, fn) { renderers[name] = fn; };
  CC.$ = function (sel, el) { return (el || document).querySelector(sel); };
  CC.$$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  /* Always escape text before putting it into innerHTML (prevents script injection). */
  CC.esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  CC.topicUrl = function (id) { return root + "pages/" + id + ".html"; };
  CC.date = function (ts) {
    return ts && ts.toDate ? ts.toDate().toLocaleDateString(CC.lang + "-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";
  };
  CC.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header and footer ---------- */
  function link(href, key, name) {
    return '<a href="' + root + href + '"' + (page === name ? ' aria-current="page"' : "") + ">" + CC.t(key) + "</a>";
  }
  function header() {
    var user = window.FB && FB.user;
    var account = user
      ? link("profile.html", "profile", "profile") + '<button type="button" class="linkbtn" id="logoutBtn">' + CC.t("logout") + "</button>"
      : link("login.html", "login", "login") + link("register.html", "register", "register");
    CC.$("#siteHeader").innerHTML =
      '<a class="skip" href="#main">' + CC.t("skip") + "</a>" +
      '<div class="bar wrap"><a class="brand" href="' + root + 'index.html"><span aria-hidden="true">🏙️</span> Commerce City <b>360°</b></a>' +
      '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="siteNav">☰ ' + CC.t("menu") + "</button>" +
      '<nav id="siteNav" aria-label="' + CC.t("menu") + '">' +
      link("index.html", "home", "home") + link("dashboard.html", "dashboard", "dashboard") + link("quiz.html", "quiz", "quiz") +
      link("notes.html", "notes", "notes") + link("feedback.html", "feedback", "feedback") + account + "</nav>" +
      '<label class="lang"><span class="sr">' + CC.t("language") + '</span><select id="langSelect">' +
      '<option value="en">English</option><option value="hi">हिन्दी</option><option value="mr">मराठी</option></select></label></div>';
    var select = CC.$("#langSelect");
    select.value = CC.lang;
    select.onchange = function () { CC.setLang(select.value); CC.$("#langSelect").focus(); };
    var btn = CC.$(".menu-btn");
    btn.onclick = function () {
      var open = CC.$("#siteNav").classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    };
    var out = CC.$("#logoutBtn");
    if (out) out.onclick = function () { FB.auth.signOut().then(function () { location.href = root + "index.html"; }); };
    CC.$("#siteFooter").innerHTML = '<div class="wrap"><p><strong>Commerce City 360°</strong> · ' + CC.t("tagline") + "</p><p>" +
      CC.t("footer") + '</p><p><a href="' + root + 'admin.html">' + CC.t("admin") + "</a></p></div>";
  }

  /* ---------- isometric city drawn with SVG ---------- */
  var K = 100;
  function P(x, y, z) { return [(x - y) * K * 0.866, (x + y) * K * 0.5 - (z || 0)]; }
  function poly(points, fill, extra) {
    return '<polygon points="' + points.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="' + fill + '"' + (extra || "") + "/>";
  }
  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    return "rgb(" + [n >> 16, (n >> 8) & 255, n & 255].map(function (c) { return Math.min(255, Math.round(c * f)); }).join(",") + ")";
  }
  /* A 3D block: top face, left face and right face. */
  function box(x, y, w, d, h, color, z) {
    z = z || 0;
    return poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], shade(color, 0.84)) +
      poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], shade(color, 0.66)) +
      poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], shade(color, 1.08));
  }
  /* Rows of windows on both visible faces. */
  function windows(x, y, w, d, h, rows, cols, z) {
    var out = "", r, c, zz, a;
    z = z || 0;
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) {
      zz = z + 10 + r * ((h - 14) / rows);
      a = (c + 0.25) / cols;
      out += poly([P(x + a * w, y + d, zz), P(x + (a + 0.5 / cols) * w, y + d, zz), P(x + (a + 0.5 / cols) * w, y + d, zz + 9), P(x + a * w, y + d, zz + 9)], "#fff3b0");
      out += poly([P(x + w, y + a * d, zz), P(x + w, y + (a + 0.5 / cols) * d, zz), P(x + w, y + (a + 0.5 / cols) * d, zz + 9), P(x + w, y + a * d, zz + 9)], "#bfe6ff");
    }
    return out;
  }
  function roof(x, y, w, d, z, h, color) {
    var tip = P(x + w / 2, y + d / 2, z + h);
    return poly([P(x, y + d, z), P(x + w, y + d, z), tip], shade(color, 0.95)) + poly([P(x + w, y, z), P(x + w, y + d, z), tip], shade(color, 0.72));
  }
  function cylinder(x, y, r, h, color, z) {
    var b = P(x, y, z || 0), t = P(x, y, (z || 0) + h), rx = r * K, ry = rx * 0.55;
    return '<path d="M' + (b[0] - rx) + " " + b[1] + "V" + t[1] + "H" + (b[0] + rx) + "V" + b[1] + "A" + rx + " " + ry + " 0 0 1 " + (b[0] - rx) + " " + b[1] + 'Z" fill="' + shade(color, 0.8) + '"/>' +
      '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + rx + '" ry="' + ry + '" fill="' + color + '"/>';
  }
  function sign(x, y, z, emoji, size) {
    var p = P(x, y, z);
    return '<text x="' + p[0] + '" y="' + p[1] + '" font-size="' + (size || 26) + '" text-anchor="middle">' + emoji + "</text>";
  }
  function columns(x, y, w, d, h) {
    var out = "", i;
    for (i = 0; i < 4; i++) out += box(x + 0.04 + i * (w - 0.14) / 3, y + d, 0.06, 0.08, h - 8, "#f8fafc");
    return out;
  }
  function tree(x, y) { return cylinder(x, y, 0.02, 14, "#8b5a2b") + cylinder(x, y, 0.09, 12, "#2f9e58", 12) + cylinder(x, y, 0.06, 12, "#46b870", 24); }

  /* Each drawer receives the front-left ground corner (x, y) of its 1x1 lot. */
  var ART = {
    gate: function (x, y) { return box(x + 0.1, y + 0.4, 0.18, 0.2, 70, "#f4a259") + box(x + 0.72, y + 0.4, 0.18, 0.2, 70, "#f4a259") + box(x + 0.05, y + 0.4, 0.9, 0.2, 18, "#e76f51", 70) + sign(x + 0.5, y + 0.5, 110, "🚩"); },
    factory: function (x, y) {
      return box(x + 0.08, y + 0.08, 0.84, 0.6, 46, "#e76f51") + windows(x + 0.08, y + 0.08, 0.84, 0.6, 46, 1, 4) +
        cylinder(x + 0.25, y + 0.25, 0.07, 60, "#b8c0cc", 46) + cylinder(x + 0.5, y + 0.25, 0.07, 48, "#b8c0cc", 46) +
        '<g class="smoke">' + sign(x + 0.25, y + 0.25, 126, "☁️", 22) + "</g>" + box(x + 0.6, y + 0.72, 0.2, 0.18, 14, "#c89b6d");
    },
    market: function (x, y) {
      var out = "", i;
      for (i = 0; i < 3; i++) out += box(x + 0.06 + i * 0.3, y + 0.3, 0.26, 0.4, 24, "#f1e3c6") + roof(x + 0.04 + i * 0.3, y + 0.28, 0.3, 0.44, 24, 24, ["#e63946", "#2a9d8f", "#f4a261"][i]);
      return out + sign(x + 0.5, y + 0.85, 8, "📦", 22);
    },
    bank: function (x, y) { return box(x + 0.08, y + 0.08, 0.84, 0.84, 8, "#cbd5e1") + box(x + 0.16, y + 0.16, 0.68, 0.6, 52, "#e9c46a", 8) + columns(x + 0.16, y + 0.16, 0.68, 0.6, 60) + box(x + 0.12, y + 0.12, 0.76, 0.76, 8, "#d4a93c", 60) + roof(x + 0.12, y + 0.12, 0.76, 0.76, 68, 30, "#d4a93c") + sign(x + 0.5, y + 0.5, 112, "💰"); },
    transport: function (x, y) { return box(x + 0.08, y + 0.1, 0.84, 0.35, 30, "#457b9d") + windows(x + 0.08, y + 0.1, 0.84, 0.35, 30, 1, 5) + box(x + 0.05, y + 0.07, 0.9, 0.41, 6, "#1d3557", 30) + sign(x + 0.28, y + 0.72, 4, "🚚", 30) + sign(x + 0.72, y + 0.68, 4, "🚆", 30) + sign(x + 0.55, y + 0.3, 75, "✈️"); },
    warehouse: function (x, y) { return box(x + 0.08, y + 0.12, 0.8, 0.62, 38, "#90a4ae") + box(x + 0.14, y + 0.12, 0.68, 0.62, 12, "#607d8b", 38) + box(x + 0.25, y + 0.74, 0.22, 0.02, 24, "#455a64") + box(x + 0.6, y + 0.78, 0.14, 0.14, 14, "#c89b6d") + box(x + 0.76, y + 0.78, 0.14, 0.14, 14, "#b98a5a") + box(x + 0.68, y + 0.78, 0.14, 0.14, 13, "#d6a878", 14); },
    insurance: function (x, y) { return box(x + 0.18, y + 0.18, 0.64, 0.64, 78, "#6a4c93") + windows(x + 0.18, y + 0.18, 0.64, 0.64, 78, 4, 3) + box(x + 0.14, y + 0.14, 0.72, 0.72, 7, "#4c3575", 78) + sign(x + 0.5, y + 0.5, 108, "☂️", 30); },
    tower: function (x, y) {
      var top = P(x + 0.5, y + 0.5, 135), out = box(x + 0.2, y + 0.2, 0.6, 0.6, 16, "#94a3b8");
      [[0.3, 0.7], [0.7, 0.7], [0.7, 0.3]].forEach(function (c) { var p = P(x + c[0], y + c[1], 16); out += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + top[0] + '" y2="' + top[1] + '" stroke="#d62828" stroke-width="3"/>'; });
      return out + '<g class="signal" fill="none" stroke="#1d70b8" stroke-width="2"><circle cx="' + top[0] + '" cy="' + top[1] + '" r="9"/><circle cx="' + top[0] + '" cy="' + top[1] + '" r="18"/></g><circle cx="' + top[0] + '" cy="' + top[1] + '" r="4" fill="#d62828"/>';
    },
    mall: function (x, y) { return box(x + 0.06, y + 0.12, 0.88, 0.74, 52, "#ef7aa8") + windows(x + 0.06, y + 0.12, 0.88, 0.74, 52, 2, 5) + box(x + 0.2, y + 0.25, 0.6, 0.46, 16, "#8ecae6", 52) + sign(x + 0.5, y + 0.5, 92, "🛍️"); },
    hospital: function (x, y) { return box(x + 0.14, y + 0.14, 0.72, 0.68, 58, "#f8fafc") + windows(x + 0.14, y + 0.14, 0.72, 0.68, 58, 3, 4) + box(x + 0.44, y + 0.3, 0.12, 0.36, 8, "#e63946", 58) + box(x + 0.32, y + 0.42, 0.36, 0.12, 8, "#e63946", 58) + sign(x + 0.85, y + 0.95, 0, "🚑"); },
    school: function (x, y) { return box(x + 0.1, y + 0.18, 0.8, 0.56, 40, "#f4a261") + windows(x + 0.1, y + 0.18, 0.8, 0.56, 40, 2, 4) + roof(x + 0.07, y + 0.15, 0.86, 0.62, 40, 34, "#9c3d2e") + sign(x + 0.5, y + 0.45, 92, "🎓") + tree(x + 0.9, y + 0.9); },
    exchange: function (x, y) { return box(x + 0.16, y + 0.16, 0.68, 0.68, 64, "#264653") + windows(x + 0.16, y + 0.16, 0.68, 0.68, 64, 3, 4) + box(x + 0.26, y + 0.26, 0.48, 0.48, 34, "#2a9d8f", 64) + box(x + 0.36, y + 0.36, 0.28, 0.28, 18, "#56c4b5", 98) + sign(x + 0.5, y + 0.5, 118, "📈"); },
    digital: function (x, y) { return box(x + 0.14, y + 0.14, 0.72, 0.72, 34, "#4361ee") + windows(x + 0.14, y + 0.14, 0.72, 0.72, 34, 1, 4) + cylinder(x + 0.5, y + 0.5, 0.24, 26, "#7b8cff", 34) + sign(x + 0.5, y + 0.5, 82, "📱", 30); },
    govt: function (x, y) { return box(x + 0.06, y + 0.1, 0.88, 0.7, 36, "#f1faee") + columns(x + 0.2, y + 0.1, 0.6, 0.7, 36) + box(x + 0.02, y + 0.06, 0.96, 0.78, 7, "#c9d6c3", 36) + cylinder(x + 0.5, y + 0.45, 0.22, 16, "#f8fafc", 43) + roof(x + 0.3, y + 0.25, 0.4, 0.4, 59, 36, "#a8b5a0") + sign(x + 0.5, y + 0.45, 108, "🏛️", 20); },
    companies: function (x, y) { return box(x + 0.08, y + 0.1, 0.36, 0.4, 86, "#118ab2") + windows(x + 0.08, y + 0.1, 0.36, 0.4, 86, 5, 2) + box(x + 0.54, y + 0.18, 0.36, 0.4, 62, "#06a77d") + windows(x + 0.54, y + 0.18, 0.36, 0.4, 62, 3, 2) + box(x + 0.3, y + 0.62, 0.36, 0.3, 40, "#f77f00") + windows(x + 0.3, y + 0.62, 0.36, 0.3, 40, 2, 2); },
    plaza: function (x, y) { return cylinder(x + 0.5, y + 0.5, 0.42, 6, "#e9d8a6") + cylinder(x + 0.5, y + 0.5, 0.26, 10, "#48cae4", 6) + cylinder(x + 0.5, y + 0.5, 0.05, 34, "#f8fafc", 16) + sign(x + 0.5, y + 0.5, 62, "🔗") + tree(x + 0.1, y + 0.85) + tree(x + 0.85, y + 0.15); }
  };

  /* Position in the 4x4 grid: [drawing, topic, label [en, hi, mr], column, row] */
  CC.PLACES = [
    ["gate", "introduction", ["Welcome Gate", "स्वागत द्वार", "स्वागत द्वार"], 0, 0],
    ["factory", "production", ["Factory", "कारखाना", "कारखाना"], 1, 0],
    ["warehouse", "warehousing", ["Warehouse", "गोदाम", "गोदाम"], 2, 0],
    ["transport", "transportation", ["Transport Hub", "परिवहन केंद्र", "वाहतूक केंद्र"], 3, 0],
    ["tower", "communication", ["Communication Tower", "संचार टावर", "संदेशवहन टॉवर"], 0, 1],
    ["bank", "banking", ["Bank", "बैंक", "बँक"], 1, 1],
    ["market", "trade", ["Trade Market", "व्यापार मंडी", "व्यापार पेठ"], 2, 1],
    ["mall", "shopping-mall", ["Shopping Mall", "शॉपिंग मॉल", "शॉपिंग मॉल"], 3, 1],
    ["hospital", "service-sector", ["Hospital", "अस्पताल", "रुग्णालय"], 0, 2],
    ["plaza", "commerce-network", ["Connection Plaza", "संपर्क चौक", "जोडणी चौक"], 1, 2],
    ["insurance", "insurance", ["Insurance Office", "बीमा कार्यालय", "विमा कार्यालय"], 2, 2],
    ["digital", "digital-commerce", ["Digital Hub", "डिजिटल केंद्र", "डिजिटल केंद्र"], 3, 2],
    ["school", "service-sector", ["School", "विद्यालय", "शाळा"], 0, 3],
    ["govt", "taxation", ["Government Building", "सरकारी भवन", "सरकारी इमारत"], 1, 3],
    ["exchange", "stock-market", ["Stock Exchange", "शेयर बाज़ार", "शेअर बाजार"], 2, 3],
    ["companies", "companies", ["Company Towers", "कंपनी टावर", "कंपनी टॉवर"], 3, 3]
  ];

  CC.city = function () {
    var step = 1.5, art = "", labels = "", i;
    var ground = box(-0.45, -0.45, 6.4, 6.4, 22, "#8fce8f", -22);
    for (i = 0; i < 3; i++) {   // roads between the lots, with moving lane markings
      var m = i * step + 1.25, a, b;
      ground += poly([P(m - 0.17, -0.45), P(m + 0.17, -0.45), P(m + 0.17, 5.95), P(m - 0.17, 5.95)], "#56616f");
      ground += poly([P(-0.45, m - 0.17), P(5.95, m - 0.17), P(5.95, m + 0.17), P(-0.45, m + 0.17)], "#56616f");
      a = P(m, -0.45); b = P(m, 5.95);
      ground += '<path class="lane" d="M' + a[0] + " " + a[1] + "L" + b[0] + " " + b[1] + '"/>';
      a = P(-0.45, m); b = P(5.95, m);
      ground += '<path class="lane" d="M' + a[0] + " " + a[1] + "L" + b[0] + " " + b[1] + '"/>';
    }
    CC.PLACES.slice().sort(function (p, q) { return (p[3] + p[4]) - (q[3] + q[4]); }).forEach(function (place) {
      var x = place[3] * step, y = place[4] * step, name = CC.esc(CC.pick(place[2]));
      var href = CC.topicUrl(place[1]);
      var pos = P(x + 1.02, y + 1.02), width = Math.max(70, name.length * 8.4 + 18);
      art += '<a class="building" data-key="' + place[0] + '" href="' + href + '" aria-label="' + name + '"><title>' + name + "</title>" +
        poly([P(x, y), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1)], "#e7ecf2") + ART[place[0]](x, y) + "</a>";
      labels += '<a class="tag" data-key="' + place[0] + '" href="' + href + '" tabindex="-1" aria-hidden="true"><rect x="' + (pos[0] - width / 2) + '" y="' + (pos[1] - 13) + '" width="' + width + '" height="24" rx="12"/><text x="' + pos[0] + '" y="' + (pos[1] + 4) + '" text-anchor="middle">' + name + "</text></a>";
    });
    return '<svg class="city" viewBox="-600 -130 1200 760" role="group" aria-label="' + CC.esc(CC.t("cityAlt")) + '">' + ground + art + labels + "</svg>";
  };

  /* ---------- home page ---------- */
  CC.register("home", function (main) {
    var t = CC.t;
    var sims = [["production", "simProduction", "🏭"], ["transportation", "simTransport", "🚚"], ["digital-commerce", "simPay", "📱"], ["stock-market", "simStock", "📈"], ["commerce-network", "simChain", "🍪"]];
    main.innerHTML =
      '<section class="hero"><div class="wrap"><p class="eyebrow">Commerce City 360° · ' + t("tagline") + "</p><h1>" + t("welcome") + "</h1><p class='lead'>" + t("heroText") + "</p>" +
      '<p class="actions"><a class="btn" href="dashboard.html">' + t("startLearning") + '</a><a class="btn ghost" href="pages/commerce-network.html">🍪 ' + t("seeChain") + "</a></p></div></section>" +
      '<section class="wrap"><div class="city-frame" tabindex="0">' + CC.city() + '</div><p class="hint">' + t("cityHint") + "</p></section>" +
      '<section class="wrap stats">' + [[15, "statTopics"], [3, "statLangs"], [5, "statSims"], [CC.QUIZ_COUNT, "statQs"]].map(function (s) {
        return '<div class="stat reveal"><strong data-count="' + s[0] + '">' + s[0] + "</strong><span>" + t(s[1]) + "</span></div>";
      }).join("") + "</section>" +
      '<section class="wrap"><h2>' + t("tryTitle") + '</h2><div class="grid">' + sims.map(function (s) {
        return '<a class="card reveal" href="pages/' + s[0] + '.html#demo"><span class="icon" aria-hidden="true">' + s[2] + "</span><h3>" + t(s[1]) + "</h3></a>";
      }).join("") + "</div></section>" +
      '<section class="wrap"><h2>' + t("allPlaces") + '</h2><div class="chips">' + CC.PLACES.map(function (p) {
        return '<a class="chip" href="' + CC.topicUrl(p[1]) + '">' + CC.esc(CC.pick(p[2])) + "</a>";
      }).join("") + "</div></section>";
    var frame = CC.$(".city-frame");
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
    /* hovering a label highlights its building and the other way round */
    CC.$$(".city a").forEach(function (a) {
      var pair = CC.$$('.city a[data-key="' + a.dataset.key + '"]');
      a.addEventListener("mouseenter", function () { pair.forEach(function (e) { e.classList.add("hover"); }); });
      a.addEventListener("mouseleave", function () { pair.forEach(function (e) { e.classList.remove("hover"); }); });
    });
  });

  /* Card reveal and animated counters. */
  function effects() {
    if (CC.reduced || !("IntersectionObserver" in window)) return;
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target, num = CC.$("[data-count]", el);
        seen.unobserve(el);
        el.classList.add("shown");
        if (num) {
          var end = +num.dataset.count, start = null;
          requestAnimationFrame(function tick(now) {
            start = start || now;
            var k = Math.min(1, (now - start) / 900);
            num.textContent = Math.round(end * k);
            if (k < 1) requestAnimationFrame(tick);
          });
        }
      });
    });
    CC.$$(".reveal:not(.shown)").forEach(function (el) { el.classList.add("waiting"); seen.observe(el); });
  }

  function render() {
    header();
    CC.applyI18n();
    if (renderers[page]) renderers[page](CC.$("#main"));
    effects();
  }
  document.addEventListener("cc:language", render);
  document.addEventListener("DOMContentLoaded", function () {
    render();
    var first = true;
    FB.onUser(function () {
      header();
      if (first) { first = false; }
      document.dispatchEvent(new Event("cc:user"));
    });
  });
})();
