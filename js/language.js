/* Languages: every interface text is stored once as [English, Hindi, Marathi].
   Use CC.t("key") in JavaScript or data-i18n="key" in HTML. */
(function () {
  "use strict";
  var LANGS = ["en", "hi", "mr"];
  var S = {
    skip: ["Skip to content", "मुख्य सामग्री पर जाएँ", "मुख्य मजकुराकडे जा"],
    home: ["City", "शहर", "शहर"],
    dashboard: ["Learn", "सीखें", "शिका"],
    quiz: ["Quiz", "क्विज़", "प्रश्नमंजुषा"],
    notes: ["Notes", "नोट्स", "टिपणे"],
    feedback: ["Feedback", "प्रतिक्रिया", "अभिप्राय"],
    profile: ["Profile", "प्रोफ़ाइल", "प्रोफाइल"],
    login: ["Log in", "लॉग इन", "लॉग इन"],
    register: ["Register", "पंजीकरण", "नोंदणी"],
    logout: ["Log out", "लॉग आउट", "लॉग आउट"],
    admin: ["Admin", "एडमिन", "ॲडमिन"],
    menu: ["Menu", "मेनू", "मेनू"],
    language: ["Language", "भाषा", "भाषा"],
    welcome: ["Welcome to Commerce City", "कॉमर्स सिटी में आपका स्वागत है", "कॉमर्स सिटीमध्ये आपले स्वागत आहे"],
    tagline: ["One City. Countless Connections.", "एक शहर। अनगिनत संबंध।", "एक शहर. असंख्य नाती."],
    heroText: ["Explore an imaginary modern city where factories, banks, roads, shops and services work together. Click any building to learn what it does.", "एक काल्पनिक आधुनिक शहर देखें जहाँ कारखाने, बैंक, सड़कें, दुकानें और सेवाएँ मिलकर काम करती हैं। जानने के लिए किसी भी इमारत पर क्लिक करें।", "एक काल्पनिक आधुनिक शहर पाहा, जिथे कारखाने, बँका, रस्ते, दुकाने आणि सेवा एकत्र काम करतात. माहितीसाठी कोणत्याही इमारतीवर क्लिक करा."],
    startLearning: ["Start learning", "सीखना शुरू करें", "शिकायला सुरुवात करा"],
    seeChain: ["Watch a biscuit travel", "बिस्कुट की यात्रा देखें", "बिस्किटाचा प्रवास पाहा"],
    cityHint: ["Click or tap a building. On a phone, swipe the city sideways.", "किसी इमारत पर क्लिक या टैप करें। फ़ोन पर शहर को बाएँ-दाएँ खिसकाएँ।", "इमारतीवर क्लिक किंवा टॅप करा. फोनवर शहर डावी-उजवीकडे सरकवा."],
    cityAlt: ["Isometric map of Commerce City with clickable buildings", "क्लिक करने योग्य इमारतों वाला कॉमर्स सिटी का नक्शा", "क्लिक करता येणाऱ्या इमारती असलेला कॉमर्स सिटीचा नकाशा"],
    allPlaces: ["All places in the city", "शहर की सभी जगहें", "शहरातील सर्व ठिकाणे"],
    statTopics: ["learning topics", "सीखने के विषय", "शिकण्याचे विषय"],
    statLangs: ["languages", "भाषाएँ", "भाषा"],
    statSims: ["interactive demos", "इंटरैक्टिव डेमो", "परस्परसंवादी प्रात्यक्षिके"],
    statQs: ["quiz questions", "क्विज़ प्रश्न", "प्रश्न"],
    tryTitle: ["Try it yourself", "खुद करके देखें", "स्वतः करून पाहा"],
    simProduction: ["Production line", "उत्पादन प्रक्रिया", "उत्पादन प्रक्रिया"],
    simTransport: ["Transport explorer", "परिवहन खोज", "वाहतूक शोधक"],
    simPay: ["QR payment demo", "QR भुगतान डेमो", "QR पेमेंट डेमो"],
    simStock: ["Virtual stock market", "आभासी शेयर बाज़ार", "आभासी शेअर बाजार"],
    simChain: ["Biscuit supply chain", "बिस्कुट की आपूर्ति शृंखला", "बिस्किटाची पुरवठा साखळी"],
    footer: ["An educational science exhibition project. Company names are used only for learning; no affiliation or endorsement is implied.", "शैक्षणिक विज्ञान प्रदर्शनी परियोजना। कंपनियों के नाम केवल सीखने के लिए हैं; किसी संबंध या समर्थन का दावा नहीं है।", "शैक्षणिक विज्ञान प्रदर्शन प्रकल्प. कंपन्यांची नावे फक्त शिकण्यासाठी आहेत; कोणताही संबंध किंवा समर्थन सूचित होत नाही."],
    dashTitle: ["Learning dashboard", "सीखने का डैशबोर्ड", "शिक्षण डॅशबोर्ड"],
    search: ["Search topics", "विषय खोजें", "विषय शोधा"],
    searchPh: ["Try: bank, GST, export…", "जैसे: बैंक, GST, निर्यात…", "उदा.: बँक, GST, निर्यात…"],
    all: ["All", "सभी", "सर्व"],
    catBasics: ["Basics", "मूल बातें", "मूलभूत"],
    catGoods: ["Goods and movement", "वस्तुएँ और आवागमन", "वस्तू आणि वाहतूक"],
    catMoney: ["Money and protection", "धन और सुरक्षा", "पैसा आणि संरक्षण"],
    catServices: ["Services and society", "सेवाएँ और समाज", "सेवा आणि समाज"],
    noResults: ["No topic matches. Try a shorter word.", "कोई विषय नहीं मिला। छोटा शब्द आज़माएँ।", "विषय सापडला नाही. लहान शब्द वापरून पाहा."],
    open: ["Open", "खोलें", "उघडा"],
    done: ["Completed", "पूरा हुआ", "पूर्ण"],
    yourProgress: ["Your progress", "आपकी प्रगति", "तुमची प्रगती"],
    loginForProgress: ["Log in to save your progress. All lessons are free to read without an account.", "प्रगति सहेजने के लिए लॉग इन करें। सभी पाठ बिना खाते के पढ़े जा सकते हैं।", "प्रगती जतन करण्यासाठी लॉग इन करा. सर्व धडे खात्याशिवाय वाचता येतात."],
    explanation: ["Explanation", "विस्तार से समझें", "सविस्तर माहिती"],
    functions: ["Important functions", "मुख्य कार्य", "महत्त्वाची कार्ये"],
    examples: ["Real-life examples", "रोज़मर्रा के उदाहरण", "रोजच्या जीवनातील उदाहरणे"],
    keyPoints: ["Key points", "मुख्य बिंदु", "महत्त्वाचे मुद्दे"],
    diagram: ["How it flows", "प्रक्रिया का चित्र", "प्रक्रियेची आकृती"],
    related: ["Related topics", "संबंधित विषय", "संबंधित विषय"],
    prev: ["Previous", "पिछला", "मागील"],
    next: ["Next", "अगला", "पुढील"],
    markDone: ["Mark as completed", "पूरा हुआ चिह्नित करें", "पूर्ण म्हणून नोंदवा"],
    unmark: ["Completed ✓ (click to undo)", "पूरा हुआ ✓ (हटाने के लिए क्लिक करें)", "पूर्ण ✓ (रद्द करण्यासाठी क्लिक करा)"],
    loginToMark: ["Log in to mark this topic as completed", "विषय पूरा चिह्नित करने के लिए लॉग इन करें", "विषय पूर्ण नोंदवण्यासाठी लॉग इन करा"],
    conclusion: ["Conclusion", "निष्कर्ष", "निष्कर्ष"],
    conclusionText: ["No activity in Commerce City works alone. Industry makes goods, trade sells them, and transport, warehousing, banking, insurance and communication support every step. Services improve our lives, and government makes rules and builds public facilities. Together they create jobs and income, help the economy grow and bring what we need to our homes.", "कॉमर्स सिटी में कोई भी गतिविधि अकेले नहीं चलती। उद्योग वस्तुएँ बनाता है, व्यापार उन्हें बेचता है, और परिवहन, भंडारण, बैंकिंग, बीमा व संचार हर कदम पर साथ देते हैं। सेवाएँ जीवन बेहतर बनाती हैं और सरकार नियम व सार्वजनिक सुविधाएँ देती है। ये मिलकर रोज़गार और आय बनाते हैं, अर्थव्यवस्था बढ़ाते हैं और ज़रूरत की चीज़ें हमारे घर तक पहुँचाते हैं।", "कॉमर्स सिटीतील कोणतीही क्रिया एकटी चालत नाही. उद्योग वस्तू बनवतो, व्यापार त्या विकतो आणि वाहतूक, गोदाम, बँकिंग, विमा व संदेशवहन प्रत्येक टप्प्यावर मदत करतात. सेवा जीवन सुधारतात आणि सरकार नियम व सार्वजनिक सुविधा देते. या सर्वांमुळे रोजगार व उत्पन्न निर्माण होते, अर्थव्यवस्था वाढते आणि गरजेच्या वस्तू आपल्या घरी पोहोचतात."],
    /* production, transport */
    nextStep: ["Next step", "अगला चरण", "पुढचा टप्पा"],
    restart: ["Restart", "फिर से शुरू करें", "पुन्हा सुरू करा"],
    stepOf: ["Step {a} of {b}", "चरण {a} / {b}", "टप्पा {a} / {b}"],
    speed: ["Speed", "गति", "वेग"], cost: ["Cost", "लागत", "खर्च"], bestFor: ["Best for", "किसके लिए अच्छा", "कशासाठी उत्तम"],
    /* payment */
    demoOnly: ["DEMONSTRATION ONLY: no real money moves. Never type a UPI PIN, card number or password here.", "केवल प्रदर्शन: कोई असली पैसा नहीं जाता। यहाँ UPI PIN, कार्ड नंबर या पासवर्ड कभी न लिखें।", "फक्त प्रात्यक्षिक: खरे पैसे जात नाहीत. येथे UPI PIN, कार्ड क्रमांक किंवा पासवर्ड कधीही लिहू नका."],
    shop: ["Demo Book Stall (fictional)", "डेमो बुक स्टॉल (काल्पनिक)", "डेमो बुक स्टॉल (काल्पनिक)"],
    amount: ["Pretend amount (₹1 to ₹1,00,000)", "काल्पनिक राशि (₹1 से ₹1,00,000)", "काल्पनिक रक्कम (₹1 ते ₹1,00,000)"],
    payNow: ["Pay (simulation)", "भुगतान करें (सिमुलेशन)", "पेमेंट करा (सिम्युलेशन)"],
    badAmount: ["Enter a whole amount from 1 to 100000.", "1 से 100000 तक पूरी संख्या लिखें।", "1 ते 100000 मधील पूर्ण संख्या लिहा."],
    pay1: ["You scan the QR code to get the shop's details.", "आप QR कोड स्कैन करके दुकान की जानकारी पाते हैं।", "तुम्ही QR कोड स्कॅन करून दुकानाची माहिती मिळवता."],
    pay2: ["You check the name and amount, then approve with a secret PIN in your own app.", "आप नाम और राशि जाँचकर अपने ऐप में गुप्त PIN से मंज़ूरी देते हैं।", "तुम्ही नाव आणि रक्कम तपासून तुमच्या ॲपमध्ये गुप्त PIN ने मंजुरी देता."],
    pay3: ["The banks securely move the money through the UPI network.", "बैंक UPI नेटवर्क से पैसा सुरक्षित भेजते हैं।", "बँका UPI नेटवर्कमधून पैसे सुरक्षितपणे पाठवतात."],
    paySuccess: ["Demo payment of ₹{a} successful", "₹{a} का डेमो भुगतान सफल", "₹{a} चे डेमो पेमेंट यशस्वी"],
    safety: ["Safety tip: you need a UPI PIN to send money, never to receive it.", "सुरक्षा: पैसा भेजने के लिए UPI PIN लगता है, पाने के लिए कभी नहीं।", "सुरक्षितता: पैसे पाठवण्यासाठी UPI PIN लागतो, मिळवण्यासाठी कधीही नाही."],
    /* stock */
    stockNote: ["Learning game with made-up companies and random prices. It is not investment advice.", "काल्पनिक कंपनियों और यादृच्छिक भावों वाला सीखने का खेल। यह निवेश सलाह नहीं है।", "काल्पनिक कंपन्या आणि यादृच्छिक भाव असलेला शिकण्याचा खेळ. हा गुंतवणूक सल्ला नाही."],
    cash: ["Virtual cash", "आभासी नकद", "आभासी रोख"], worth: ["Total value", "कुल मूल्य", "एकूण मूल्य"], pl: ["Profit / loss", "लाभ / हानि", "नफा / तोटा"],
    company: ["Company", "कंपनी", "कंपनी"], price: ["Price", "भाव", "भाव"], change: ["Last change", "पिछला बदलाव", "शेवटचा बदल"], owned: ["Owned", "आपके पास", "तुमच्याकडे"], trade_: ["Trade", "लेन-देन", "व्यवहार"],
    buy: ["Buy 1", "1 खरीदें", "1 विकत घ्या"], sell: ["Sell 1", "1 बेचें", "1 विका"],
    pause: ["Pause", "रोकें", "थांबवा"], resume: ["Resume", "चालू करें", "सुरू करा"], reset: ["Reset", "रीसेट", "रीसेट"],
    noCash: ["Not enough virtual cash.", "आभासी नकद कम है।", "आभासी रोख पुरेशी नाही."],
    noShare: ["You do not own this share yet.", "आपके पास यह शेयर अभी नहीं है।", "हा शेअर तुमच्याकडे अजून नाही."],
    bought: ["Bought 1 share of {a}.", "{a} का 1 शेयर खरीदा।", "{a} चा 1 शेअर घेतला."],
    sold: ["Sold 1 share of {a}.", "{a} का 1 शेयर बेचा।", "{a} चा 1 शेअर विकला."],
    /* supply chain */
    play: ["Play", "चलाएँ", "चालू करा"],
    supports: ["Support working at this step", "इस चरण पर मदद करने वाली सेवाएँ", "या टप्प्यावर मदत करणाऱ्या सेवा"],
    /* quiz */
    quizTitle: ["Commerce City quiz", "कॉमर्स सिटी क्विज़", "कॉमर्स सिटी प्रश्नमंजुषा"],
    quizIntro: ["{n} multiple-choice questions with explanations.", "व्याख्या के साथ {n} बहुविकल्पी प्रश्न।", "स्पष्टीकरणासह {n} बहुपर्यायी प्रश्न."],
    startQuiz: ["Start quiz", "क्विज़ शुरू करें", "प्रश्नमंजुषा सुरू करा"],
    question: ["Question {a} of {b}", "प्रश्न {a} / {b}", "प्रश्न {a} / {b}"],
    correct: ["Correct!", "सही!", "बरोबर!"], wrong: ["Not quite.", "सही नहीं।", "चूक."],
    seeResult: ["See result", "परिणाम देखें", "निकाल पाहा"],
    result: ["You scored {a} out of {b} ({c}%)", "आपका स्कोर {b} में से {a} ({c}%)", "तुमचे गुण {b} पैकी {a} ({c}%)"],
    great: ["Excellent! You know Commerce City well.", "शानदार! आप कॉमर्स सिटी को अच्छे से जानते हैं।", "उत्तम! तुम्हाला कॉमर्स सिटी चांगली माहीत आहे."],
    good: ["Good work. Revise a few topics and try again.", "अच्छा प्रयास। कुछ विषय दोहराकर फिर कोशिश करें।", "छान. काही विषयांची उजळणी करून पुन्हा प्रयत्न करा."],
    retry: ["Read the notes, then try once more.", "नोट्स पढ़ें, फिर एक बार कोशिश करें।", "टिपणे वाचा आणि पुन्हा एकदा प्रयत्न करा."],
    saved: ["Result saved to your profile.", "परिणाम आपकी प्रोफ़ाइल में सहेजा गया।", "निकाल तुमच्या प्रोफाइलमध्ये जतन झाला."],
    loginToSave: ["Log in before finishing a quiz to save your score.", "स्कोर सहेजने के लिए क्विज़ पूरी करने से पहले लॉग इन करें।", "गुण जतन करण्यासाठी प्रश्नमंजुषा संपवण्यापूर्वी लॉग इन करा."],
    /* accounts and forms */
    name: ["Name", "नाम", "नाव"], email: ["Email", "ईमेल", "ईमेल"], password: ["Password (at least 6 characters)", "पासवर्ड (कम से कम 6 अक्षर)", "पासवर्ड (किमान 6 अक्षरे)"],
    createAccount: ["Create account", "खाता बनाएँ", "खाते तयार करा"],
    haveAccount: ["Already registered? Log in", "पहले से पंजीकृत? लॉग इन करें", "आधीच नोंदणी केली आहे? लॉग इन करा"],
    noAccount: ["New here? Register", "नए हैं? पंजीकरण करें", "नवीन आहात? नोंदणी करा"],
    notConfigured: ["This feature needs Firebase, which is not set up on this copy of the website yet. See README.md. All lessons and demos still work.", "इस सुविधा के लिए Firebase चाहिए, जो अभी सेट नहीं है। README.md देखें। सभी पाठ और डेमो फिर भी चलते हैं।", "या सुविधेसाठी Firebase लागते, ते अजून सेट केलेले नाही. README.md पाहा. सर्व धडे आणि प्रात्यक्षिके तरीही चालतात."],
    offline: ["Could not connect to Firebase. Check your internet and reload.", "Firebase से संपर्क नहीं हुआ। इंटरनेट जाँचकर पेज दोबारा खोलें।", "Firebase शी जोडणी झाली नाही. इंटरनेट तपासून पान पुन्हा उघडा."],
    wait: ["Please wait…", "कृपया प्रतीक्षा करें…", "कृपया थांबा…"],
    errEmail: ["Enter a valid email address.", "सही ईमेल पता लिखें।", "योग्य ईमेल पत्ता लिहा."],
    errCred: ["Email or password is incorrect.", "ईमेल या पासवर्ड गलत है।", "ईमेल किंवा पासवर्ड चुकीचा आहे."],
    errUsed: ["An account already exists for this email.", "इस ईमेल से खाता पहले से है।", "या ईमेलचे खाते आधीच आहे."],
    errWeak: ["Password is too weak.", "पासवर्ड बहुत कमज़ोर है।", "पासवर्ड फार कमकुवत आहे."],
    errGeneric: ["Something went wrong. Please try again.", "कुछ गलत हुआ। फिर कोशिश करें।", "काहीतरी चुकले. पुन्हा प्रयत्न करा."],
    errName: ["Enter your name.", "अपना नाम लिखें।", "तुमचे नाव लिहा."],
    loginNeeded: ["Please log in to see your profile.", "प्रोफ़ाइल देखने के लिए लॉग इन करें।", "प्रोफाइल पाहण्यासाठी लॉग इन करा."],
    memberSince: ["Member since", "सदस्य बने", "सदस्य झाल्याची तारीख"],
    completedTopics: ["Completed topics", "पूरे किए विषय", "पूर्ण केलेले विषय"],
    quizHistory: ["Quiz results", "क्विज़ परिणाम", "प्रश्नमंजुषा निकाल"],
    none: ["Nothing yet.", "अभी कुछ नहीं।", "अजून काही नाही."],
    /* feedback */
    fbTitle: ["Tell us what you think", "अपनी राय बताएँ", "तुमचे मत सांगा"],
    fbName: ["Name (optional)", "नाम (वैकल्पिक)", "नाव (ऐच्छिक)"],
    fbMsg: ["Your feedback (5 to 1000 characters)", "आपकी प्रतिक्रिया (5 से 1000 अक्षर)", "तुमचा अभिप्राय (5 ते 1000 अक्षरे)"],
    fbSug: ["Suggestions (optional)", "सुझाव (वैकल्पिक)", "सूचना (ऐच्छिक)"],
    rating: ["Rating", "रेटिंग", "रेटिंग"],
    send: ["Send feedback", "प्रतिक्रिया भेजें", "अभिप्राय पाठवा"],
    fbBad: ["Choose a rating and write at least 5 characters.", "रेटिंग चुनें और कम से कम 5 अक्षर लिखें।", "रेटिंग निवडा आणि किमान 5 अक्षरे लिहा."],
    fbThanks: ["Thank you! Your feedback was sent.", "धन्यवाद! आपकी प्रतिक्रिया भेज दी गई।", "धन्यवाद! तुमचा अभिप्राय पाठवला."],
    fbPrivacy: ["Please do not write phone numbers, addresses or other private details.", "फ़ोन नंबर, पता या निजी जानकारी न लिखें।", "फोन नंबर, पत्ता किंवा खाजगी माहिती लिहू नका."],
    /* admin */
    adminTitle: ["Admin dashboard", "एडमिन डैशबोर्ड", "ॲडमिन डॅशबोर्ड"],
    adminOnly: ["This page is only for the administrator. Log in with an admin account.", "यह पेज केवल एडमिन के लिए है। एडमिन खाते से लॉग इन करें।", "हे पान फक्त ॲडमिनसाठी आहे. ॲडमिन खात्याने लॉग इन करा."],
    total: ["Feedback received", "कुल प्रतिक्रियाएँ", "एकूण अभिप्राय"],
    average: ["Average rating", "औसत रेटिंग", "सरासरी रेटिंग"],
    week: ["In the last 7 days", "पिछले 7 दिनों में", "मागील 7 दिवसांत"],
    withSug: ["With suggestions", "सुझाव वाली", "सूचना असलेले"],
    date: ["Date", "तारीख", "तारीख"], message: ["Message", "संदेश", "संदेश"], suggestions: ["Suggestions", "सुझाव", "सूचना"],
    remove: ["Delete", "हटाएँ", "हटवा"],
    confirmDel: ["Delete this feedback permanently?", "यह प्रतिक्रिया हमेशा के लिए हटाएँ?", "हा अभिप्राय कायमचा हटवायचा?"],
    adminNote: ["Activity shown here comes from feedback submissions (latest 500). The website does not track visitors.", "यहाँ की गतिविधि प्रतिक्रियाओं (नवीनतम 500) पर आधारित है। वेबसाइट आगंतुकों को ट्रैक नहीं करती।", "येथील माहिती अभिप्रायांवर (नवीनतम 500) आधारित आहे. वेबसाइट अभ्यागतांचा मागोवा घेत नाही."],
    /* notes */
    notesTitle: ["Revision notes", "पुनरावृत्ति नोट्स", "उजळणी टिपणे"],
    print: ["Print / Save as PDF", "प्रिंट करें / PDF सहेजें", "प्रिंट करा / PDF जतन करा"],
    printHint: ["In the print window choose “Save as PDF” as the printer.", "प्रिंट विंडो में प्रिंटर की जगह “Save as PDF” चुनें।", "प्रिंट विंडोमध्ये प्रिंटर म्हणून “Save as PDF” निवडा."],
    topicSelect: ["Topic", "विषय", "विषय"], allTopics: ["All topics", "सभी विषय", "सर्व विषय"]
  };

  var stored = null;
  try { stored = localStorage.getItem("cc_lang"); } catch (e) { /* storage blocked */ }

  var CC = window.CC = window.CC || {};
  CC.LANGS = LANGS;
  CC.lang = LANGS.indexOf(stored) >= 0 ? stored : "en";
  CC.pick = function (arr) { return arr[LANGS.indexOf(CC.lang)]; };
  CC.t = function (key, values) {
    var text = S[key] ? CC.pick(S[key]) : key;
    Object.keys(values || {}).forEach(function (k) { text = text.split("{" + k + "}").join(values[k]); });
    return text;
  };
  CC.applyI18n = function () {
    document.documentElement.lang = CC.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = CC.t(el.getAttribute("data-i18n")); });
  };
  CC.setLang = function (lang) {
    if (LANGS.indexOf(lang) < 0) return;
    CC.lang = lang;
    try { localStorage.setItem("cc_lang", lang); } catch (e) { /* ignore */ }
    if (window.FB && FB.user && FB.db) FB.userDoc().update({ preferredLanguage: lang }).catch(function () { });
    document.dispatchEvent(new Event("cc:language"));
  };
})();
