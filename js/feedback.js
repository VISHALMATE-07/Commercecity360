/* Visitor feedback: saved to the Firestore "feedback" collection. */
(function () {
  "use strict";
  var CC = window.CC;
  var message = null, sending = false;

  CC.register("feedback", function () {
    var form = CC.$("#feedbackForm");
    function show(key) { message = key; CC.$("#formMsg").textContent = key ? CC.t(key) : ""; }
    function status() {
      var ok = FB.configured && !!FB.db;
      CC.$("button", form).disabled = !ok || sending;
      if (!FB.configured) show("notConfigured");
      else if (FB.failed) show("offline");
      else show(message);
    }
    if (!form.dataset.ready) {
      form.dataset.ready = "1";
      form.onsubmit = function (e) {
        e.preventDefault();
        var text = CC.$("#message").value.trim();
        var picked = CC.$('input[name="rating"]:checked');
        if (!picked || text.length < 5) return show("fbBad");
        sending = true; status(); show("wait");
        FB.db.collection("feedback").add({
          name: CC.$("#name").value.trim().slice(0, 60),
          message: text.slice(0, 1000),
          suggestions: CC.$("#suggestions").value.trim().slice(0, 1000),
          rating: Number(picked.value),
          createdAt: FB.now()
        }).then(function () { form.reset(); sending = false; status(); show("fbThanks"); })
          .catch(function (err) { console.warn(err.message); sending = false; status(); show("errGeneric"); });
      };
      document.addEventListener("cc:user", status);
    }
    status();
  });
})();
