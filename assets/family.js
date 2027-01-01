/* A way back, only for people who came from another page of this site. Visitors from an ad or a post don't see it. */
(function () {
  var who = document.querySelector(".top .who"), from = "";
  try { from = new URL(document.referrer).origin; } catch (e) {}
  if (!who || from !== location.origin) return;
  var a = document.createElement("a");
  a.className = "home-link"; a.href = "./"; a.textContent = "All apps";
  a.setAttribute("data-goatcounter-click", "click-back-home"); a.setAttribute("data-goatcounter-title", "App page: back to all apps");
  who.parentNode.insertBefore(a, who);
})();
