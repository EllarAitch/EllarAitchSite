/* Runs the app's real games (version 1.1) on the page. A game loads only when someone presses Play, so the page stays
   quick and a thumb can scroll past the picture. The frame is sandboxed, silent, and nothing is saved or sent. */
(function () {
  var box = document.getElementById("play"); if (!box) return;
  var screen = box.querySelector(".screen"), go = box.querySelector(".go"), more = box.querySelector(".more");
  var tabs = box.querySelectorAll(".pick button"), game = "blocks", frame, won = 0, LEVELS = 3;
  function close() { if (frame) frame.remove(); frame = null; won = 0; more.hidden = true; go.hidden = false; }
  function pick(b) {
    game = b.dataset.g; close();
    tabs.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    go.querySelector("img").src = "./assets/itty/play/" + game + ".webp"; go.querySelector("b").textContent = b.textContent;
  }
  function play() {
    close(); go.hidden = true;
    frame = document.createElement("iframe"); frame.title = "Play " + go.querySelector("b").textContent;
    frame.setAttribute("sandbox", "allow-scripts"); frame.src = "./assets/itty/play/" + game + ".html";
    frame.onload = function () { if (frame) frame.focus({ preventScroll: true }); };
    screen.insertBefore(frame, more);
  }
  addEventListener("message", function (e) {
    if (!frame || e.source !== frame.contentWindow || !e.data) return;
    if (e.data.tp === "home") close();
    if (e.data.tp === "level" && ++won === LEVELS) { var f = frame; setTimeout(function () { if (f === frame) { f.remove(); frame = null; more.hidden = false; } }, 3200); }
  });
  tabs.forEach(function (b) { b.onclick = function () { pick(b); }; });
  go.onclick = play; box.querySelector(".re").onclick = play;
})();
