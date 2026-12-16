/* Quiz. Each entry: topic, question, 4 options, explanation (all [en, hi, mr]).
   The FIRST option is the correct one; options are shuffled on screen. */
(function () {
  "use strict";
  var CC = window.CC;
  var Q = [
    ["introduction", ["What does commerce include?", "वाणिज्य में क्या शामिल है?", "वाणिज्यात काय येते?"],
      [["Trade and its helping services", "व्यापार और उसकी सहायक सेवाएँ", "व्यापार आणि त्याच्या सहाय्यक सेवा"], ["Only manufacturing", "केवल निर्माण", "फक्त निर्मिती"], ["Only farming", "केवल खेती", "फक्त शेती"], ["Only advertising", "केवल विज्ञापन", "फक्त जाहिरात"]],
      ["Commerce is trade plus transport, banking, insurance, warehousing and communication.", "वाणिज्य = व्यापार + परिवहन, बैंकिंग, बीमा, भंडारण और संचार।", "वाणिज्य = व्यापार + वाहतूक, बँकिंग, विमा, गोदाम व संदेशवहन."]],
    ["production", ["Which is a raw material for flour?", "आटे का कच्चा माल कौन-सा है?", "पिठाचा कच्चा माल कोणता?"],
      [["Wheat", "गेहूँ", "गहू"], ["Bread", "ब्रेड", "पाव"], ["Biscuit", "बिस्कुट", "बिस्किट"], ["Cloth", "कपड़ा", "कापड"]],
      ["Mills grind wheat to make flour.", "मिल गेहूँ पीसकर आटा बनाती है।", "गिरणी गहू दळून पीठ बनवते."]],
    ["trade", ["Importing goods in order to export them again is called…", "दोबारा निर्यात के लिए आयात करना कहलाता है…", "पुन्हा निर्यात करण्यासाठी आयात करणे म्हणजे…"],
      [["Entrepot trade", "एंट्रेपो व्यापार", "एंट्रेपो व्यापार"], ["Retail trade", "खुदरा व्यापार", "किरकोळ व्यापार"], ["Internal trade", "आंतरिक व्यापार", "अंतर्गत व्यापार"], ["Wholesale trade", "थोक व्यापार", "घाऊक व्यापार"]],
      ["Entrepot trade means re-exporting imported goods.", "एंट्रेपो यानी आयात किए माल का पुनर्निर्यात।", "एंट्रेपो म्हणजे आयात मालाची पुनर्निर्यात."]],
    ["banking", ["Which is India's central bank?", "भारत का केंद्रीय बैंक कौन-सा है?", "भारताची मध्यवर्ती बँक कोणती?"],
      [["Reserve Bank of India", "भारतीय रिज़र्व बैंक", "भारतीय रिझर्व्ह बँक"], ["HDFC Bank", "HDFC बैंक", "HDFC बँक"], ["A cooperative bank", "सहकारी बैंक", "सहकारी बँक"], ["SEBI", "SEBI", "SEBI"]],
      ["RBI issues notes and regulates banks.", "RBI नोट जारी करता और बैंकों का नियमन करता है।", "RBI नोटा जारी करते व बँकांचे नियमन करते."]],
    ["transportation", ["Which mode is usually fastest?", "सबसे तेज़ साधन आम तौर पर कौन-सा है?", "सहसा सर्वात जलद साधन कोणते?"],
      [["Air", "हवाई", "हवाई"], ["Water", "जल", "जल"], ["Road", "सड़क", "रस्ता"], ["Rail", "रेल", "रेल्वे"]],
      ["Air transport is fastest but costly.", "हवाई परिवहन सबसे तेज़ पर महँगा है।", "हवाई वाहतूक जलद पण महाग असते."]],
    ["warehousing", ["Where can imported goods wait before import duty is paid?", "आयात शुल्क चुकाने से पहले माल कहाँ रखा जा सकता है?", "आयात शुल्क भरण्यापूर्वी माल कुठे ठेवता येतो?"],
      [["Bonded warehouse", "बॉन्डेड गोदाम", "बॉन्डेड गोदाम"], ["Retail shop", "खुदरा दुकान", "किरकोळ दुकान"], ["Shopping mall", "शॉपिंग मॉल", "शॉपिंग मॉल"], ["Private house", "निजी घर", "खाजगी घर"]],
      ["Bonded warehouses work under customs control.", "बॉन्डेड गोदाम कस्टम के नियंत्रण में होते हैं।", "बॉन्डेड गोदाम कस्टमच्या नियंत्रणात असतात."]],
    ["insurance", ["What is the payment made to an insurer called?", "बीमा कंपनी को दिया जाने वाला भुगतान क्या कहलाता है?", "विमा कंपनीला दिल्या जाणाऱ्या रकमेला काय म्हणतात?"],
      [["Premium", "प्रीमियम", "प्रीमियम"], ["Dividend", "लाभांश", "लाभांश"], ["Tax", "कर", "कर"], ["Deposit", "जमा", "ठेव"]],
      ["The premium buys protection against covered risks.", "प्रीमियम से बीमित जोखिम की सुरक्षा मिलती है।", "प्रीमियममुळे विमा असलेल्या जोखमीचे संरक्षण मिळते."]],
    ["communication", ["A nod of the head is which kind of communication?", "सिर हिलाना किस प्रकार का संचार है?", "मान हलवणे हे कोणत्या प्रकारचे संदेशवहन?"],
      [["Non-verbal", "गैर-मौखिक", "अशाब्दिक"], ["Written", "लिखित", "लेखी"], ["Verbal", "मौखिक", "तोंडी"], ["Electronic", "इलेक्ट्रॉनिक", "इलेक्ट्रॉनिक"]],
      ["It shares meaning without words.", "इसमें बिना शब्दों के अर्थ पहुँचता है।", "यात शब्दांशिवाय अर्थ पोहोचतो."]],
    ["shopping-mall", ["Who usually sells single items to consumers in a mall?", "मॉल में उपभोक्ता को एक-एक वस्तु आम तौर पर कौन बेचता है?", "मॉलमध्ये ग्राहकाला एकेक वस्तू सहसा कोण विकतो?"],
      [["Retailer", "खुदरा विक्रेता", "किरकोळ विक्रेता"], ["Importer", "आयातक", "आयातदार"], ["RBI", "RBI", "RBI"], ["Insurer", "बीमा कंपनी", "विमा कंपनी"]],
      ["Retailers sell small quantities to final users.", "खुदरा विक्रेता अंतिम उपभोक्ता को थोड़ी मात्रा में बेचते हैं।", "किरकोळ विक्रेते अंतिम ग्राहकाला थोड्या प्रमाणात विकतात."]],
    ["service-sector", ["Which of these is a service?", "इनमें से सेवा कौन-सी है?", "यांपैकी सेवा कोणती?"],
      [["Teaching a class", "कक्षा पढ़ाना", "वर्गात शिकवणे"], ["A bicycle", "साइकिल", "सायकल"], ["A bag of sugar", "चीनी की बोरी", "साखरेचे पोते"], ["A shirt", "कमीज़", "शर्ट"]],
      ["A service is an activity, not a physical object.", "सेवा एक काम है, कोई ठोस वस्तु नहीं।", "सेवा ही क्रिया आहे, भौतिक वस्तू नाही."]],
    ["stock-market", ["Who regulates India's securities market?", "भारत के प्रतिभूति बाज़ार का नियामक कौन है?", "भारतातील प्रतिभूती बाजाराचा नियामक कोण?"],
      [["SEBI", "SEBI", "SEBI"], ["NPCI", "NPCI", "NPCI"], ["NABARD", "NABARD", "NABARD"], ["GST Council", "GST परिषद", "GST परिषद"]],
      ["SEBI makes rules and protects investors.", "SEBI नियम बनाता और निवेशकों की रक्षा करता है।", "SEBI नियम करते व गुंतवणूकदारांचे रक्षण करते."]],
    ["digital-commerce", ["When do you need to enter your UPI PIN?", "UPI PIN कब डालना पड़ता है?", "UPI PIN केव्हा टाकावा लागतो?"],
      [["When sending money", "पैसा भेजते समय", "पैसे पाठवताना"], ["When receiving money", "पैसा पाते समय", "पैसे मिळताना"], ["When a stranger asks for it", "कोई अजनबी माँगे तब", "अनोळखी व्यक्तीने मागितल्यावर"], ["To win a prize", "इनाम जीतने के लिए", "बक्षीस जिंकण्यासाठी"]],
      ["Receiving money never needs a PIN. Never tell it to anyone.", "पैसा पाने के लिए PIN नहीं लगता। किसी को न बताएँ।", "पैसे मिळवण्यासाठी PIN लागत नाही. कोणालाही सांगू नका."]],
    ["taxation", ["Which is a direct tax?", "प्रत्यक्ष कर कौन-सा है?", "प्रत्यक्ष कर कोणता?"],
      [["Income tax", "आयकर", "आयकर"], ["GST", "GST", "GST"], ["Customs duty", "सीमा शुल्क", "सीमाशुल्क"], ["None of these three", "इन तीनों में से कोई नहीं", "या तिन्हींपैकी नाही"]],
      ["Income tax is paid directly by the person who earns.", "आयकर कमाने वाला सीधे देता है।", "आयकर कमावणारा थेट भरतो."]],
    ["companies", ["Amul is closely linked with which kind of organisation?", "अमूल किस प्रकार के संगठन से जुड़ा है?", "अमूल कोणत्या प्रकारच्या संघटनेशी जोडलेले आहे?"],
      [["Cooperative", "सहकारी", "सहकारी"], ["Government department", "सरकारी विभाग", "सरकारी विभाग"], ["Central bank", "केंद्रीय बैंक", "मध्यवर्ती बँक"], ["Stock exchange", "शेयर बाज़ार", "शेअर बाजार"]],
      ["Amul grew from a dairy cooperative movement in Gujarat.", "अमूल गुजरात के डेयरी सहकारी आंदोलन से बना।", "अमूल गुजरातमधील दुग्ध सहकारी चळवळीतून उभे राहिले."]],
    ["commerce-network", ["Which is the usual path of a biscuit packet?", "बिस्कुट के पैकेट का सामान्य रास्ता क्या है?", "बिस्किट पुड्याचा नेहमीचा मार्ग कोणता?"],
      [["Factory → Warehouse → Wholesaler → Retailer", "कारखाना → गोदाम → थोक → खुदरा", "कारखाना → गोदाम → घाऊक → किरकोळ"], ["Retailer → Factory → Wholesaler", "खुदरा → कारखाना → थोक", "किरकोळ → कारखाना → घाऊक"], ["Consumer → Factory → Retailer", "उपभोक्ता → कारखाना → खुदरा", "ग्राहक → कारखाना → किरकोळ"], ["Warehouse → Consumer → Factory", "गोदाम → उपभोक्ता → कारखाना", "गोदाम → ग्राहक → कारखाना"]],
      ["Goods move forward from the producer to the consumer, carried by transport.", "वस्तुएँ परिवहन के सहारे उत्पादक से उपभोक्ता की ओर जाती हैं।", "वस्तू वाहतुकीच्या मदतीने उत्पादकाकडून ग्राहकाकडे जातात."]]
  ];
  CC.QUIZ_COUNT = Q.length;

  var state = null; // {index, score, chosen, order[], finished, saveStatus}
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  function begin() {
    state = { index: 0, score: 0, chosen: null, finished: false, saveStatus: "", order: Q.map(function () { return shuffle([0, 1, 2, 3]); }) };
  }
  function save() {
    if (!window.FB || !FB.user) { state.saveStatus = "loginToSave"; return; }
    var run = state;
    run.saveStatus = "wait";
    FB.userDoc().collection("quizResults").add({
      score: run.score, totalQuestions: Q.length, percentage: Math.round(run.score * 100 / Q.length), completedAt: FB.now()
    }).then(function () { run.saveStatus = "saved"; draw(); }).catch(function () { run.saveStatus = "errGeneric"; draw(); });
  }

  function draw() {
    var box = CC.$("#quizBox");
    if (!box) return;
    var t = CC.t, L = CC.pick;
    if (!state) {
      box.innerHTML = "<p>" + t("quizIntro", { n: Q.length }) + '</p><button type="button" class="btn" id="go">' + t("startQuiz") + "</button>";
      CC.$("#go").onclick = function () { begin(); draw(); };
      return;
    }
    if (state.finished) {
      var pct = Math.round(state.score * 100 / Q.length);
      box.innerHTML = '<div class="center"><div class="score" style="--p:' + pct + '"><b>' + pct + "%</b></div><h2>" + t("result", { a: state.score, b: Q.length, c: pct }) + "</h2><p>" + t(pct >= 75 ? "great" : pct >= 40 ? "good" : "retry") +
        '</p><p role="status">' + (state.saveStatus ? t(state.saveStatus) : "") + '</p><button type="button" class="btn" id="again">' + t("restart") + '</button> <a class="btn ghost" href="notes.html">' + t("notes") + "</a></div>";
      CC.$("#again").onclick = function () { begin(); draw(); };
      return;
    }
    var q = Q[state.index], answered = state.chosen !== null, last = state.index === Q.length - 1;
    box.innerHTML = '<p class="eyebrow">' + t("question", { a: state.index + 1, b: Q.length }) + " · " + CC.esc(CC.topic(q[0]).t) + '</p><progress max="' + Q.length + '" value="' + (state.index + (answered ? 1 : 0)) + '"></progress><h2 tabindex="-1" id="qText">' + L(q[1]) + '</h2><div class="options">' +
      state.order[state.index].map(function (o) {
        var cls = !answered ? "" : o === 0 ? " right" : o === state.chosen ? " wrong" : "";
        var mark = !answered ? "" : o === 0 ? "✓ " : o === state.chosen ? "✗ " : "";
        return '<button type="button" class="option' + cls + '" data-o="' + o + '"' + (answered ? " disabled" : "") + ">" + mark + L(q[2][o]) + "</button>";
      }).join("") + "</div>" +
      '<div role="status">' + (answered ? '<div class="explain-box ' + (state.chosen === 0 ? "right" : "wrong") + '"><b>' + t(state.chosen === 0 ? "correct" : "wrong") + "</b> " + L(q[3]) + "</div>" : "") + "</div>" +
      (answered ? '<button type="button" class="btn" id="nextQ">' + t(last ? "seeResult" : "nextStep") + "</button>" : "");
    CC.$$(".option", box).forEach(function (b) {
      b.onclick = function () {
        state.chosen = +b.dataset.o;
        if (state.chosen === 0) state.score++;
        draw();
        CC.$("#nextQ").focus();
      };
    });
    var next = CC.$("#nextQ");
    if (next) next.onclick = function () {
      if (last) { state.finished = true; save(); draw(); return; }
      state.index++; state.chosen = null; draw(); CC.$("#qText").focus();
    };
  }
  CC.register("quiz", draw);
})();
