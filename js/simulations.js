/* The five interactive demonstrations. Each is drawn inside its topic page.
   State is kept in variables so changing the language does not reset it. */
(function () {
  "use strict";
  var CC = window.CC;
  CC.demos = {};
  var L = CC.pick;

  function steps(items, current) {
    return '<ol class="flow">' + items.map(function (s, i) {
      return '<li class="' + (i === current ? "now" : i < current ? "past" : "") + '"' + (i === current ? ' aria-current="step"' : "") + '><span aria-hidden="true">' + s[0] + "</span>" + CC.esc(L(s[1])) + "</li>";
    }).join("") + "</ol>";
  }
  function choices(names, current, label) {
    return '<div class="chips" role="group">' + names.map(function (n, i) {
      return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === current) + '">' + label(n) + "</button>";
    }).join("") + "</div>";
  }

  /* ---------- 1. Production ---------- */
  var PRODUCTS = [
    { name: ["Cotton → Clothes", "कपास → कपड़े", "कापूस → कपडे"], steps: [
      ["🌱", ["Raw cotton", "कच्चा कपास", "कच्चा कापूस"], ["The factory purchases cotton picked by farmers.", "कारखाना किसानों का कपास खरीदता है।", "कारखाना शेतकऱ्यांचा कापूस विकत घेतो."]],
      ["🧹", ["Processing", "सफ़ाई (प्रसंस्करण)", "प्रक्रिया"], ["Ginning removes seeds and dirt.", "जिनिंग से बीज और गंदगी अलग होती है।", "जिनिंगमध्ये बिया आणि कचरा वेगळा होतो."]],
      ["🧵", ["Spinning", "कताई", "सूत कताई"], ["Clean fibres are twisted into yarn.", "साफ़ रेशों को बटकर धागा बनता है।", "स्वच्छ तंतू पिळून सूत बनते."]],
      ["🪡", ["Weaving", "बुनाई", "विणकाम"], ["Looms weave the yarn into cloth.", "करघे धागे से कपड़ा बुनते हैं।", "माग सुतापासून कापड विणतात."]],
      ["👕", ["Finished clothes", "तैयार कपड़े", "तयार कपडे"], ["Cloth is dyed, cut, stitched, checked and packed.", "कपड़ा रंगकर, काटकर, सिलकर, जाँचकर पैक होता है।", "कापड रंगवून, कापून, शिवून, तपासून पॅक होते."]]] },
    { name: ["Sugarcane → Sugar", "गन्ना → चीनी", "ऊस → साखर"], steps: [
      ["🎋", ["Sugarcane", "गन्ना", "ऊस"], ["Mills buy freshly cut cane from farmers.", "मिल किसानों से ताज़ा गन्ना खरीदती है।", "कारखाना शेतकऱ्यांकडून ताजा ऊस घेतो."]],
      ["⚙️", ["Crushing", "पेराई", "गाळप"], ["Rollers squeeze out the juice.", "रोलर गन्ने का रस निकालते हैं।", "रोलर उसाचा रस काढतात."]],
      ["🔥", ["Boiling", "उबालना", "उकळणे"], ["The juice is cleaned and thickened by heat.", "रस साफ़ करके गर्मी से गाढ़ा किया जाता है।", "रस स्वच्छ करून उष्णतेने घट्ट करतात."]],
      ["❄️", ["Crystallising", "क्रिस्टल बनना", "स्फटिकीकरण"], ["Sugar crystals form and are separated and dried.", "चीनी के दाने बनते, अलग होकर सुखाए जाते हैं।", "साखरेचे दाणे तयार होतात, वेगळे करून वाळवतात."]],
      ["🛍️", ["Packed sugar", "पैक चीनी", "पॅक साखर"], ["Sugar is quality-checked and packed in bags.", "चीनी जाँचकर बोरियों में भरी जाती है।", "साखर तपासून पोत्यांत भरतात."]]] },
    { name: ["Wheat → Flour", "गेहूँ → आटा", "गहू → पीठ"], steps: [
      ["🌾", ["Wheat", "गेहूँ", "गहू"], ["The mill purchases wheat grain.", "मिल गेहूँ खरीदती है।", "गिरणी गहू विकत घेते."]],
      ["🧹", ["Cleaning", "सफ़ाई", "साफसफाई"], ["Stones, husk and dust are removed.", "कंकड़, भूसी और धूल हटाते हैं।", "खडे, भुसा आणि धूळ काढतात."]],
      ["⚙️", ["Grinding", "पिसाई", "दळणे"], ["Machines grind the grain.", "मशीनें अनाज पीसती हैं।", "यंत्रे धान्य दळतात."]],
      ["🔬", ["Quality check", "गुणवत्ता जाँच", "गुणवत्ता तपासणी"], ["Fineness and hygiene are tested.", "बारीकी और स्वच्छता जाँची जाती है।", "बारीकपणा आणि स्वच्छता तपासतात."]],
      ["📦", ["Packed flour", "पैक आटा", "पॅक पीठ"], ["Flour is packed and sent for distribution.", "आटा पैक होकर वितरण के लिए जाता है।", "पीठ पॅक होऊन वितरणासाठी जाते."]]] }
  ];
  var prod = 0, stage = 0;
  CC.demos.production = function (el) {
    var p = PRODUCTS[prod], last = stage === p.steps.length - 1;
    el.innerHTML = "<h2>" + CC.t("simProduction") + "</h2>" + choices(PRODUCTS, prod, function (x) { return L(x.name); }) +
      steps(p.steps, stage) + '<div class="big" role="status"><span aria-hidden="true">' + p.steps[stage][0] + "</span><p><b>" + CC.t("stepOf", { a: stage + 1, b: p.steps.length }) + "</b><br>" + L(p.steps[stage][2]) + "</p></div>" +
      '<button type="button" class="btn" id="prodNext">' + CC.t(last ? "restart" : "nextStep") + "</button>";
    CC.$$("[data-i]", el).forEach(function (b) { b.onclick = function () { prod = +b.dataset.i; stage = 0; CC.demos.production(el); }; });
    CC.$("#prodNext", el).onclick = function () { stage = last ? 0 : stage + 1; CC.demos.production(el); CC.$("#prodNext", el).focus(); };
  };

  /* ---------- 2. Transportation ---------- */
  var MODES = [
    { icon: "🚚", ground: "#6b7280", name: ["Road", "सड़क", "रस्ता"], speed: ["Medium", "मध्यम", "मध्यम"], cost: ["Medium", "मध्यम", "मध्यम"], best: ["Short and medium distances, door-to-door delivery", "कम और मध्यम दूरी, दरवाज़े तक पहुँच", "कमी व मध्यम अंतर, दारापर्यंत पोहोच"], how: ["A truck collects biscuit cartons at the factory gate and drops them at the warehouse or shop.", "ट्रक कारखाने से बिस्कुट के डिब्बे लेकर गोदाम या दुकान पर उतारता है।", "ट्रक कारखान्यातून बिस्किटांची खोकी घेऊन गोदाम किंवा दुकानात पोहोचवतो."] },
    { icon: "🚆", ground: "#8d6e63", name: ["Rail", "रेल", "रेल्वे"], speed: ["Medium to fast", "मध्यम से तेज़", "मध्यम ते जलद"], cost: ["Low for bulk goods", "भारी माल के लिए कम", "मोठ्या मालासाठी कमी"], best: ["Heavy goods over long distances: coal, grain, cement", "लंबी दूरी का भारी माल: कोयला, अनाज, सीमेंट", "लांब अंतराचा जड माल: कोळसा, धान्य, सिमेंट"], how: ["Goods are loaded into wagons at one station; trucks complete the last part of the journey.", "एक स्टेशन पर माल डिब्बों में लदता है; आखिरी दूरी ट्रक पूरी करता है।", "एका स्थानकावर माल वाघिणीत भरतात; शेवटचा टप्पा ट्रक पूर्ण करतो."] },
    { icon: "✈️", ground: "#90caf9", name: ["Air", "हवाई", "हवाई"], speed: ["Fastest", "सबसे तेज़", "सर्वात जलद"], cost: ["High", "अधिक", "जास्त"], best: ["Urgent, light or costly goods: medicines, electronics, flowers", "ज़रूरी, हल्का या महँगा माल: दवाएँ, इलेक्ट्रॉनिक्स, फूल", "तातडीचा, हलका किंवा महाग माल: औषधे, इलेक्ट्रॉनिक्स, फुले"], how: ["Cargo is checked at the airport, flown to another city or country, then delivered by road.", "हवाई अड्डे पर जाँच के बाद माल उड़कर जाता है, फिर सड़क से पहुँचता है।", "विमानतळावर तपासणीनंतर माल विमानाने जातो, मग रस्त्याने पोहोचतो."] },
    { icon: "🚢", ground: "#1e88e5", name: ["Water", "जल", "जल"], speed: ["Slow", "धीमा", "संथ"], cost: ["Lowest for very large loads", "बहुत बड़े माल के लिए सबसे कम", "प्रचंड मालासाठी सर्वात कमी"], best: ["International trade in containers, oil and ores", "कंटेनर, तेल और खनिज का अंतरराष्ट्रीय व्यापार", "कंटेनर, तेल व खनिजांचा आंतरराष्ट्रीय व्यापार"], how: ["Containers are lifted onto a ship at one port and unloaded at another.", "एक बंदरगाह पर कंटेनर जहाज़ पर चढ़ते और दूसरे पर उतरते हैं।", "एका बंदरावर कंटेनर जहाजावर चढतात आणि दुसऱ्यावर उतरतात."] }
  ];
  var mode = 0;
  CC.demos.transportation = function (el) {
    var m = MODES[mode];
    el.innerHTML = "<h2>" + CC.t("simTransport") + "</h2>" + choices(MODES, mode, function (x) { return x.icon + " " + L(x.name); }) +
      '<div class="track" aria-hidden="true" style="border-color:' + m.ground + '"><span class="end">🏭</span><span class="vehicle' + (mode === 2 ? " fly" : "") + '"><i>' + m.icon + '</i></span><span class="end">🏬</span></div>' +
      '<div role="status"><p>' + L(m.how) + "</p><dl class='facts'><div><dt>" + CC.t("speed") + "</dt><dd>" + L(m.speed) + "</dd></div><div><dt>" + CC.t("cost") + "</dt><dd>" + L(m.cost) + "</dd></div><div><dt>" + CC.t("bestFor") + "</dt><dd>" + L(m.best) + "</dd></div></dl></div>";
    CC.$$("[data-i]", el).forEach(function (b) { b.onclick = function () { mode = +b.dataset.i; CC.demos.transportation(el); }; });
  };

  /* ---------- 3. QR payment (nothing is sent anywhere) ---------- */
  var payTimers = [], paid = null;
  function fakeQR() {
    var cells = "", x, y;
    for (x = 0; x < 21; x++) for (y = 0; y < 21; y++) {
      var corner = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (!corner && (x * 7 + y * 13 + x * y) % 5 < 2) cells += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    [[0, 0], [14, 0], [0, 14]].forEach(function (c) {
      cells += '<path fill-rule="evenodd" d="M' + c[0] + " " + c[1] + "h7v7h-7zm1 1v5h5v-5zm1 1h3v3h-3z\"/>";
    });
    return '<svg class="qr" viewBox="-1 -1 23 23" role="img" aria-label="Demo QR (not scannable)"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#0b2545">' + cells + '</g><rect x="4" y="8.5" width="13" height="4" fill="#e76f51"/><text x="10.5" y="11.6" font-size="3" text-anchor="middle" fill="#fff" font-weight="700">DEMO</text></svg>';
  }
  CC.demos["digital-commerce"] = function (el) {
    payTimers.forEach(clearTimeout);
    el.innerHTML = "<h2>" + CC.t("simPay") + '</h2><p class="notice">' + CC.t("demoOnly") + '</p><div class="two"><div class="center">' + fakeQR() + "<p><b>" + CC.t("shop") + '</b></p></div><form id="payForm" novalidate><label for="amt">' + CC.t("amount") + '</label><input id="amt" type="number" min="1" max="100000" inputmode="numeric" autocomplete="off"><button class="btn">' + CC.t("payNow") + '</button><ol class="paysteps"><li>' + CC.t("pay1") + "</li><li>" + CC.t("pay2") + "</li><li>" + CC.t("pay3") + '</li></ol><div id="payResult" role="status"></div></form></div><p class="hint">' + CC.t("safety") + "</p>";
    var result = CC.$("#payResult", el), items = CC.$$(".paysteps li", el);
    function success() {
      result.innerHTML = '<div class="success-box"><span class="tick">✓</span><b>' + CC.t("paySuccess", { a: paid.toLocaleString("en-IN") }) + "</b></div>";
      items.forEach(function (li) { li.classList.add("past"); });
    }
    CC.$("#payForm", el).onsubmit = function (e) {
      e.preventDefault();
      payTimers.forEach(clearTimeout);
      var value = Number(CC.$("#amt", el).value);
      items.forEach(function (li) { li.classList.remove("past"); });
      if (!Number.isInteger(value) || value < 1 || value > 100000) { paid = null; result.innerHTML = '<p class="error">' + CC.t("badAmount") + "</p>"; return; }
      paid = value;
      result.textContent = CC.t("wait");
      payTimers = items.map(function (li, i) { return setTimeout(function () { li.classList.add("past"); }, 500 * (i + 1)); });
      payTimers.push(setTimeout(success, 2000));
    };
    if (paid) success();
  };

  /* ---------- 4. Virtual stock market ---------- */
  var START = 10000, timer = null, note = null, running = !CC.reduced, market;
  function newMarket() {
    market = { cash: START, shares: [["SunRay Solar", 250], ["GreenLeaf Foods", 120], ["SwiftWheel Logistics", 480], ["BrightByte Tech", 900]].map(function (c) { return { name: c[0], price: c[1], last: 0, owned: 0 }; }) };
  }
  newMarket();
  function money(n) { return (n < 0 ? "-₹" : "₹") + Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: 2 }); }
  CC.demos["stock-market"] = function (el) {
    clearInterval(timer);
    el.innerHTML = "<h2>" + CC.t("simStock") + '</h2><p class="notice">' + CC.t("stockNote") + '</p><dl class="facts"><div><dt>' + CC.t("cash") + '</dt><dd id="cash"></dd></div><div><dt>' + CC.t("worth") + '</dt><dd id="worth"></dd></div><div><dt>' + CC.t("pl") + '</dt><dd id="pl"></dd></div></dl>' +
      '<div class="scroll"><table><thead><tr><th>' + CC.t("company") + "</th><th>" + CC.t("price") + "</th><th>" + CC.t("change") + "</th><th>" + CC.t("owned") + "</th><th>" + CC.t("trade_") + "</th></tr></thead><tbody>" +
      market.shares.map(function (s, i) { return "<tr><th scope='row'>" + s.name + '</th><td data-f="price"></td><td data-f="last"></td><td data-f="owned"></td><td><button type="button" class="btn small" data-buy="' + i + '">' + CC.t("buy") + '</button> <button type="button" class="btn small ghost" data-sell="' + i + '">' + CC.t("sell") + "</button></td></tr>"; }).join("") +
      '</tbody></table></div><p role="status" id="tradeMsg"></p><button type="button" class="btn ghost" id="toggle"></button> <button type="button" class="btn ghost" id="resetMarket">' + CC.t("reset") + "</button>";
    function paint() {
      var total = market.cash;
      CC.$$("tbody tr", el).forEach(function (row, i) {
        var s = market.shares[i];
        total += s.price * s.owned;
        CC.$('[data-f="price"]', row).textContent = money(s.price);
        var c = CC.$('[data-f="last"]', row);
        c.textContent = (s.last > 0 ? "▲ " : s.last < 0 ? "▼ " : "") + money(Math.abs(s.last));
        c.className = s.last > 0 ? "up" : s.last < 0 ? "down" : "";
        CC.$('[data-f="owned"]', row).textContent = s.owned;
      });
      var diff = Math.round((total - START) * 100) / 100;
      CC.$("#cash", el).textContent = money(market.cash);
      CC.$("#worth", el).textContent = money(total);
      CC.$("#pl", el).textContent = money(diff);
      CC.$("#pl", el).className = diff > 0 ? "up" : diff < 0 ? "down" : "";
      CC.$("#toggle", el).textContent = CC.t(running ? "pause" : "resume");
      CC.$("#tradeMsg", el).textContent = note ? CC.t(note[0], { a: note[1] }) : "";
    }
    function tick() {
      market.shares.forEach(function (s) {
        var next = Math.max(10, Math.round(s.price * (1 + (Math.random() - 0.49) * 0.06) * 100) / 100);
        s.last = Math.round((next - s.price) * 100) / 100;
        s.price = next;
      });
      paint();
    }
    function start() { clearInterval(timer); if (running) timer = setInterval(tick, 3000); }
    CC.$$("[data-buy]", el).forEach(function (b) {
      b.onclick = function () {
        var s = market.shares[+b.dataset.buy];
        if (market.cash < s.price) note = ["noCash"];
        else { market.cash = Math.round((market.cash - s.price) * 100) / 100; s.owned++; note = ["bought", s.name]; }
        paint();
      };
    });
    CC.$$("[data-sell]", el).forEach(function (b) {
      b.onclick = function () {
        var s = market.shares[+b.dataset.sell];
        if (!s.owned) note = ["noShare"];
        else { market.cash = Math.round((market.cash + s.price) * 100) / 100; s.owned--; note = ["sold", s.name]; }
        paint();
      };
    });
    CC.$("#toggle", el).onclick = function () { running = !running; start(); paint(); };
    CC.$("#resetMarket", el).onclick = function () { newMarket(); note = null; paint(); };
    paint();
    start();
  };

  /* ---------- 5. Biscuit supply chain ---------- */
  var SUPPORT = [
    ["🏦", ["Banking", "बैंकिंग", "बँकिंग"]], ["📱", ["Digital payments", "डिजिटल भुगतान", "डिजिटल पेमेंट"]], ["🛡️", ["Insurance", "बीमा", "विमा"]],
    ["📡", ["Communication", "संचार", "संदेशवहन"]], ["📜", ["Government rules", "सरकारी नियम", "सरकारी नियम"]], ["🧾", ["Taxation", "कर", "कर"]]];
  var CHAIN = [
    ["🏭", ["Factory", "कारखाना", "कारखाना"], ["Flour, sugar and oil become biscuits. A bank loan helps buy machines and food-safety rules are followed.", "आटा, चीनी और तेल से बिस्कुट बनते हैं। बैंक ऋण से मशीनें आती हैं और खाद्य सुरक्षा नियम माने जाते हैं।", "पीठ, साखर व तेलापासून बिस्किटे बनतात. बँक कर्जातून यंत्रे येतात आणि अन्न सुरक्षा नियम पाळले जातात."], [0, 2, 4]],
    ["🚚", ["Transport", "परिवहन", "वाहतूक"], ["Insured trucks carry the cartons. Phones and GPS track them.", "बीमित ट्रक डिब्बे ले जाते हैं। फ़ोन और GPS से नज़र रखी जाती है।", "विमा असलेले ट्रक खोकी नेतात. फोन व GPS ने त्यांचा मागोवा ठेवतात."], [2, 3, 4]],
    ["📦", ["Warehouse", "गोदाम", "गोदाम"], ["Cartons are stored safely until orders arrive. Stock is insured against fire.", "ऑर्डर आने तक डिब्बे सुरक्षित रहते हैं। स्टॉक का आग बीमा होता है।", "ऑर्डर येईपर्यंत खोकी सुरक्षित ठेवतात. साठ्याचा आग विमा असतो."], [2, 3]],
    ["🏪", ["Wholesaler", "थोक विक्रेता", "घाऊक विक्रेता"], ["The wholesaler buys in bulk, pays through the bank and receives a GST invoice.", "थोक विक्रेता बड़ी मात्रा में खरीदकर बैंक से भुगतान करता और GST बिल पाता है।", "घाऊक विक्रेता मोठ्या प्रमाणात खरेदी करून बँकेतून पैसे देतो आणि GST बिल घेतो."], [0, 3, 5]],
    ["🛒", ["Retailer", "खुदरा दुकानदार", "किरकोळ दुकानदार"], ["The local shop orders by phone, pays digitally and displays the packets.", "स्थानीय दुकान फ़ोन से ऑर्डर देती, डिजिटल भुगतान करती और पैकेट सजाती है।", "स्थानिक दुकान फोनवर ऑर्डर देते, डिजिटल पेमेंट करते आणि पुडे मांडते."], [1, 3, 5]],
    ["🧒", ["Consumer", "उपभोक्ता", "ग्राहक"], ["You buy one packet, maybe by scanning a QR code. The price (MRP) already includes tax.", "आप एक पैकेट खरीदते हैं, शायद QR स्कैन करके। कीमत (MRP) में कर शामिल है।", "तुम्ही एक पुडा घेता, कदाचित QR स्कॅन करून. किंमतीत (MRP) कर समाविष्ट असतो."], [1, 4, 5]]];
  var at = 0, playing = false, chainTimer = null;
  CC.demos["commerce-network"] = function (el) {
    clearInterval(chainTimer);
    el.innerHTML = "<h2>" + CC.t("simChain") + "</h2>" + steps(CHAIN, at) +
      '<div class="rail" aria-hidden="true"><span class="packet">🍪</span></div><div class="big"><span aria-hidden="true">' + CHAIN[0][0] + '</span><p role="status"></p></div><h3>' + CC.t("supports") + '</h3><ul class="support">' +
      SUPPORT.map(function (s) { return "<li><span aria-hidden='true'>" + s[0] + "</span> " + L(s[1]) + "</li>"; }).join("") +
      '</ul><button type="button" class="btn" id="chainPlay"></button> <button type="button" class="btn ghost" id="chainNext">' + CC.t("nextStep") + '</button> <button type="button" class="btn ghost" id="chainReset">' + CC.t("restart") + "</button>";
    function paint() {
      CC.$$(".flow li", el).forEach(function (li, i) { li.className = i === at ? "now" : i < at ? "past" : ""; });
      CC.$(".packet", el).style.left = (at / (CHAIN.length - 1) * 100) + "%";
      CC.$(".big span", el).textContent = CHAIN[at][0];
      CC.$(".big p", el).innerHTML = "<b>" + CC.t("stepOf", { a: at + 1, b: CHAIN.length }) + ": " + L(CHAIN[at][1]) + "</b><br>" + L(CHAIN[at][2]);
      CC.$$(".support li", el).forEach(function (li, i) { li.classList.toggle("on", CHAIN[at][3].indexOf(i) >= 0); });
      CC.$("#chainPlay", el).textContent = CC.t(playing ? "pause" : "play");
    }
    function run() {
      clearInterval(chainTimer);
      if (playing) chainTimer = setInterval(function () {
        at++;
        if (at >= CHAIN.length - 1) { at = CHAIN.length - 1; playing = false; clearInterval(chainTimer); }
        paint();
      }, 2800);
    }
    CC.$("#chainPlay", el).onclick = function () { playing = !playing; if (playing && at === CHAIN.length - 1) at = 0; paint(); run(); };
    CC.$("#chainNext", el).onclick = function () { playing = false; run(); at = (at + 1) % CHAIN.length; paint(); };
    CC.$("#chainReset", el).onclick = function () { playing = false; run(); at = 0; paint(); };
    paint();
    run();
  };
})();
