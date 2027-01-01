/* Phones: the apps stack like cards in a wallet. All start closed. Tapping one brings it up; on the open card
   the icon, name and panel go to the app's page. Without this script, every card is simply open. */
(function () {
  var box = document.querySelector(".apps"), small = matchMedia("(max-width:640px)");
  if (!box) return;
  var cards = [].slice.call(box.querySelectorAll(".app"));
  function sync() {
    box.classList.toggle("wallet", small.matches);
    cards.forEach(function (c) {
      var open = !small.matches || c.classList.contains("open"), id = c.querySelector(".id");
      c.querySelector(".more").inert = !open;
      if (small.matches && !open) { id.setAttribute("role", "button"); id.setAttribute("aria-expanded", "false"); }
      else { id.removeAttribute("role"); id.removeAttribute("aria-expanded"); }
    });
  }
  // Capture phase, so opening a card isn't counted as a visit to its page.
  box.addEventListener("click", function (e) {
    var c = e.target.closest(".app");
    if (!c || !small.matches || c.classList.contains("open")) return;
    e.preventDefault(); e.stopPropagation();
    cards.forEach(function (x) { x.classList.toggle("open", x === c); });
    sync();
  }, true);
  box.addEventListener("keydown", function (e) {
    if (e.key === " " && e.target.getAttribute("role") === "button") { e.preventDefault(); e.target.click(); }
  });
  small.addEventListener("change", sync);
  sync();
  requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add("ready"); }); });
})();
