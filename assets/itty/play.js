/* Small playable tastes of Pour Pals and Sunset Pairs, with the app's own critters, colours and rules (version 1.0).
   Nothing is saved or sent. */
(function () {
  var box = document.getElementById("play"); if (!box) return;
  var stage = box.querySelector(".stage"), tip = box.querySelector(".tip"), again = box.querySelector(".again"), undo = box.querySelector(".undo");
  var CAP = 4, mode = "pour", run = 0;
  var COL = [["#ff5a6e", "red"], ["#ffd23f", "yellow"], ["#2fbf71", "green", "radial-gradient(circle,rgba(255,255,255,.55) 22%,transparent 26%) 0 0/9px 9px,"], ["#5ac8fa", "blue", "repeating-linear-gradient(0deg,rgba(255,255,255,.45) 0 3px,transparent 3px 8px),"]];
  var FACES = {"owl": "<path d=\"M24 30 L30 12 L42 26 Z M76 30 L70 12 L58 26 Z\" fill=\"#8b5e3c\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"32\" ry=\"34\" fill=\"#8b5e3c\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"70\" rx=\"18\" ry=\"16\" fill=\"#e8c79a\"/><circle cx=\"37\" cy=\"44\" r=\"13\" fill=\"#f6e3c2\"/><circle cx=\"63\" cy=\"44\" r=\"13\" fill=\"#f6e3c2\"/><circle cx=\"37\" cy=\"44\" r=\"8\" fill=\"#ffc93c\"/><circle cx=\"63\" cy=\"44\" r=\"8\" fill=\"#ffc93c\"/><circle cx=\"37\" cy=\"44\" r=\"5\" fill=\"#2b2140\"/><circle cx=\"38.75\" cy=\"42.25\" r=\"1.9\" fill=\"#fff\"/><circle cx=\"63\" cy=\"44\" r=\"5\" fill=\"#2b2140\"/><circle cx=\"64.75\" cy=\"42.25\" r=\"1.9\" fill=\"#fff\"/><path d=\"M45 53 L55 53 L50 61Z\" fill=\"#ff8a1f\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/>", "fox": "<path d=\"M20 18 L40 34 L26 46 Z M80 18 L60 34 L74 46 Z\" fill=\"#ff8a3d\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M50 84 L18 44 Q20 28 50 28 Q80 28 82 44 Z\" fill=\"#ff8a3d\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M50 84 L30 56 Q40 62 50 58 Q60 62 70 56 Z\" fill=\"#fff4e6\"/><circle cx=\"38\" cy=\"48\" r=\"6\" fill=\"#2b2140\"/><circle cx=\"40.1\" cy=\"45.9\" r=\"2.2800000000000002\" fill=\"#fff\"/><circle cx=\"62\" cy=\"48\" r=\"6\" fill=\"#2b2140\"/><circle cx=\"64.1\" cy=\"45.9\" r=\"2.2800000000000002\" fill=\"#fff\"/><ellipse cx=\"50\" cy=\"76\" rx=\"6\" ry=\"4.5\" fill=\"#2b2140\"/>", "hedgehog": "<path d=\"M50 8 L56 20 L68 12 L68 26 L82 24 L76 36 L90 42 L78 50 L88 62 L74 64 L76 78 L62 72 L56 86 L50 74 L44 86 L38 72 L24 78 L26 64 L12 62 L22 50 L10 42 L24 36 L18 24 L32 26 L32 12 L44 20 Z\" fill=\"#7a5236\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"24\" fill=\"#f2d2a6\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"50\" r=\"6\" fill=\"#2b2140\"/><circle cx=\"43.1\" cy=\"47.9\" r=\"2.2800000000000002\" fill=\"#fff\"/><circle cx=\"59\" cy=\"50\" r=\"6\" fill=\"#2b2140\"/><circle cx=\"61.1\" cy=\"47.9\" r=\"2.2800000000000002\" fill=\"#fff\"/><circle cx=\"50\" cy=\"62\" r=\"4.5\" fill=\"#2b2140\"/><ellipse cx=\"36\" cy=\"62\" rx=\"6\" ry=\"3.5\" fill=\"rgba(255,110,140,.45)\"/><ellipse cx=\"64\" cy=\"62\" rx=\"6\" ry=\"3.5\" fill=\"rgba(255,110,140,.45)\"/>", "bat": "<path d=\"M30 52 Q14 34 4 46 Q12 50 10 58 Q18 56 20 64 Q26 60 32 64 Z M70 52 Q86 34 96 46 Q88 50 90 58 Q82 56 80 64 Q74 60 68 64 Z\" fill=\"#5a4a96\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M30 40 L28 14 L44 30 Z M70 40 L72 14 L56 30 Z\" fill=\"#7a68c0\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"52\" r=\"24\" fill=\"#7a68c0\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"48\" r=\"6\" fill=\"#2b2140\"/><circle cx=\"43.1\" cy=\"45.9\" r=\"2.2800000000000002\" fill=\"#fff\"/><circle cx=\"59\" cy=\"48\" r=\"6\" fill=\"#2b2140\"/><circle cx=\"61.1\" cy=\"45.9\" r=\"2.2800000000000002\" fill=\"#fff\"/><path d=\"M43 60 Q50 65.6 57 60\" fill=\"none\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M44 62 L46 67 L48 62 M52 62 L54 67 L56 62\" fill=\"#fff\" stroke=\"none\"/>", "frog": "<circle cx=\"32\" cy=\"32\" r=\"13\" fill=\"#5cc85a\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"68\" cy=\"32\" r=\"13\" fill=\"#5cc85a\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"58\" rx=\"36\" ry=\"28\" fill=\"#5cc85a\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"32\" r=\"11.5\" fill=\"#5cc85a\"/><circle cx=\"68\" cy=\"32\" r=\"11.5\" fill=\"#5cc85a\"/><circle cx=\"32\" cy=\"31\" r=\"6\" fill=\"#2b2140\"/><circle cx=\"34.1\" cy=\"28.9\" r=\"2.2800000000000002\" fill=\"#fff\"/><circle cx=\"68\" cy=\"31\" r=\"6\" fill=\"#2b2140\"/><circle cx=\"70.1\" cy=\"28.9\" r=\"2.2800000000000002\" fill=\"#fff\"/><ellipse cx=\"26\" cy=\"62\" rx=\"6\" ry=\"3.5\" fill=\"rgba(255,110,140,.45)\"/><ellipse cx=\"74\" cy=\"62\" rx=\"6\" ry=\"3.5\" fill=\"rgba(255,110,140,.45)\"/><path d=\"M32 60 Q50 76 68 60\" fill=\"none\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "possum": "<circle cx=\"24\" cy=\"30\" r=\"15\" fill=\"#9aa0ab\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"76\" cy=\"30\" r=\"15\" fill=\"#9aa0ab\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"24\" cy=\"30\" r=\"8\" fill=\"#ffb3c7\"/><circle cx=\"76\" cy=\"30\" r=\"8\" fill=\"#ffb3c7\"/><circle cx=\"50\" cy=\"56\" r=\"30\" fill=\"#9aa0ab\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"66\" rx=\"16\" ry=\"14\" fill=\"#f1f1f4\"/><circle cx=\"38\" cy=\"50\" r=\"7\" fill=\"#2b2140\"/><circle cx=\"40.45\" cy=\"47.55\" r=\"2.66\" fill=\"#fff\"/><circle cx=\"62\" cy=\"50\" r=\"7\" fill=\"#2b2140\"/><circle cx=\"64.45\" cy=\"47.55\" r=\"2.66\" fill=\"#fff\"/><ellipse cx=\"50\" cy=\"62\" rx=\"5\" ry=\"4\" fill=\"#ff7fa1\"/>", "wombat": "<circle cx=\"28\" cy=\"30\" r=\"9\" fill=\"#a07850\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"72\" cy=\"30\" r=\"9\" fill=\"#a07850\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"34\" ry=\"30\" fill=\"#a07850\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"38\" cy=\"48\" r=\"5\" fill=\"#2b2140\"/><circle cx=\"39.75\" cy=\"46.25\" r=\"1.9\" fill=\"#fff\"/><circle cx=\"62\" cy=\"48\" r=\"5\" fill=\"#2b2140\"/><circle cx=\"63.75\" cy=\"46.25\" r=\"1.9\" fill=\"#fff\"/><ellipse cx=\"50\" cy=\"64\" rx=\"13\" ry=\"10\" fill=\"#4a3528\"/><ellipse cx=\"30\" cy=\"64\" rx=\"6\" ry=\"3.5\" fill=\"rgba(255,110,140,.45)\"/><ellipse cx=\"70\" cy=\"64\" rx=\"6\" ry=\"3.5\" fill=\"rgba(255,110,140,.45)\"/>", "koala": "<circle cx=\"20\" cy=\"36\" r=\"17\" fill=\"#9aa0ab\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"80\" cy=\"36\" r=\"17\" fill=\"#9aa0ab\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"36\" r=\"9\" fill=\"#eceef2\"/><circle cx=\"80\" cy=\"36\" r=\"9\" fill=\"#eceef2\"/><circle cx=\"50\" cy=\"56\" r=\"30\" fill=\"#aab0bb\" stroke=\"#2b2140\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"38\" cy=\"50\" r=\"5\" fill=\"#2b2140\"/><circle cx=\"39.75\" cy=\"48.25\" r=\"1.9\" fill=\"#fff\"/><circle cx=\"62\" cy=\"50\" r=\"5\" fill=\"#2b2140\"/><circle cx=\"63.75\" cy=\"48.25\" r=\"1.9\" fill=\"#fff\"/><ellipse cx=\"50\" cy=\"64\" rx=\"9\" ry=\"12\" fill=\"#3c3c46\"/><ellipse cx=\"32\" cy=\"66\" rx=\"6\" ry=\"3.5\" fill=\"rgba(255,110,140,.45)\"/><ellipse cx=\"68\" cy=\"66\" rx=\"6\" ry=\"3.5\" fill=\"rgba(255,110,140,.45)\"/>"};
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function say(t) { tip.textContent = t; }
  function later(f, ms) { var r = run; setTimeout(function () { if (r === run) f(); }, ms); }
  function cheer() { box.querySelectorAll(".crits button").forEach(function (b, i) { setTimeout(function () { hop(b, "spin"); }, i * 120); }); }
  function hop(b, k) { b.classList.remove("hop", "spin"); void b.offsetWidth; b.classList.add(k); }

  /* Pour Pals */
  var T, sel, hist, busy, level = 0;
  function done(t) { return t.length === CAP && t.every(function (c) { return c === t[0]; }); }
  function can(T, a, b) { var s = T[a], d = T[b]; return a !== b && s.length && d.length < CAP && (!d.length || d[d.length - 1] === s[s.length - 1]); }
  function move(T, a, b) { var n = 0, s = T[a], d = T[b], c = s[s.length - 1]; while (s.length && s[s.length - 1] === c && d.length < CAP) { d.push(s.pop()); n++; } return n; }
  function copy(T) { return T.map(function (t) { return t.slice(); }); }
  function solved(T) { return T.every(function (t) { return !t.length || done(t); }); }
  function solvable(S) {
    var seen = {}, stack = [S], n = 0;
    while (stack.length && ++n < 20000) {
      var X = stack.pop(); if (solved(X)) return true;
      var k = X.map(String).sort().join("|"); if (seen[k]) continue; seen[k] = 1;
      for (var a = 0; a < X.length; a++) for (var b = 0; b < X.length; b++) if (!done(X[a]) && can(X, a, b)) { var N = copy(X); move(N, a, b); stack.push(N); }
    }
    return false;
  }
  function pour() {
    if (!level) T = [[0, 0, 1, 1], [1, 1, 3, 3], [3, 3, 0, 0], [], []];
    else {
      var n = level > 1 ? 4 : 3;
      do {
        var p = []; for (var c = 0; c < n * CAP; c++) p.push(n === 3 ? [0, 1, 3][c % 3] : c % 4);
        shuffle(p); T = []; for (var i = 0; i < n; i++) T.push(p.slice(i * CAP, i * CAP + CAP)); T.push([], []);
      } while (T.some(done) || !solvable(T));
    }
    sel = -1; hist = []; busy = false; draw(); say("Tap a tube, then tap where to pour.");
  }
  function draw(focus) {
    stage.textContent = "";
    var d = document.createElement("div"); d.className = "tubes";
    T.forEach(function (t, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "tube" + (i === sel ? " sel" : "") + (done(t) ? " full" : "");
      b.setAttribute("aria-label", "Tube " + (i + 1) + ", " + (t.length ? "from the top: " + t.slice().reverse().map(function (c) { return COL[c][1]; }).join(", ") : "empty"));
      b.setAttribute("aria-pressed", i === sel);
      t.forEach(function (c) { var s = document.createElement("i"); s.style.background = (COL[c][2] || "") + COL[c][0]; b.appendChild(s); });
      b.onclick = function () { tap(i); }; d.appendChild(b);
    });
    stage.appendChild(d); undo.disabled = !hist.length;
    if (focus !== undefined) d.children[focus].focus({ preventScroll: true });
  }
  function tap(i) {
    if (busy || solved(T)) return;
    if (sel < 0) { if (T[i].length && !done(T[i])) { sel = i; draw(i); say("Now tap where to pour it."); } return; }
    if (sel === i) { sel = -1; draw(i); return; }
    if (!can(T, sel, i)) { if (T[i].length && !done(T[i])) { sel = i; draw(i); } say("That colour can only go on the same colour, or into an empty tube."); return; }
    hist.push(copy(T)); busy = true;
    var a = stage.querySelectorAll(".tube")[sel], b = stage.querySelectorAll(".tube")[i], r = a.getBoundingClientRect(), q = b.getBoundingClientRect(), dir = q.left >= r.left ? 1 : -1;
    a.style.transform = "translate(" + (q.left - r.left - dir * 80) + "px," + (q.top - r.top - 18 - 73) + "px) rotate(" + dir * 72 + "deg)"; a.style.zIndex = 3;
    var from = sel; sel = -1;
    later(function () {
      var n = move(T, from, i); draw(i); busy = false;
      var s = stage.querySelectorAll(".tube")[i].querySelectorAll("i"); for (var k = s.length - n; k < s.length; k++) s[k].className = "in-pour";
      if (solved(T)) { say("All sorted! Want a trickier one?"); again.textContent = "Next level"; level++; cheer(); }
      else say(done(T[i]) ? "That tube's done!" : "Nice pour. Keep going.");
    }, 340);
  }
  undo.onclick = function () { if (busy || !hist.length) return; T = hist.pop(); sel = -1; again.textContent = "New game"; draw(); say("Back a step."); };

  /* Sunset Pairs */
  var cards, up, lock, pairs = 3;
  function deal() {
    var k = shuffle(Object.keys(FACES)).slice(0, pairs); cards = shuffle(k.concat(k)); up = []; lock = true; stage.textContent = "";
    var g = document.createElement("div"), left = pairs; g.className = "cards n" + cards.length;
    cards.forEach(function (c, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "card up"; b.setAttribute("aria-label", c);
      b.innerHTML = '<span><i class="back"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M64 14a38 38 0 1 0 24 60A31 31 0 0 1 64 14z" fill="#ffd27a"/></svg></i><i class="front"><svg viewBox="0 0 100 100" aria-hidden="true">' + FACES[c] + "</svg></i></span>";
      b.onclick = function () {
        if (lock === true) { lock = false; g.querySelectorAll(".card").forEach(function (x, n) { x.classList.remove("up"); x.setAttribute("aria-label", "Card " + (n + 1) + ", face down"); }); say("Now find the matching pairs."); return; }
        if (lock || b.classList.contains("up")) return;
        b.classList.add("up"); b.setAttribute("aria-label", c); up.push(b); b.dataset.k = c; if (up.length < 2) return;
        var x = up[0], y = up[1]; up = [];
        if (x.dataset.k === y.dataset.k) {
          x.classList.add("got"); y.classList.add("got"); left--; say(left ? "A pair of " + c + "s!" : "You found them all!");
          if (!left) { pairs = Math.min(6, pairs + 1); again.textContent = "Next level"; cheer(); }
        } else { lock = "wait"; say("Not a match. Remember those two."); later(function () { [x, y].forEach(function (z) { z.classList.remove("up"); z.setAttribute("aria-label", "Card, face down"); }); lock = false; }, 950); }
      };
      g.appendChild(b);
    });
    stage.appendChild(g); say("Take a good look, then tap a card to start.");
  }

  function start() { run++; again.textContent = "New game"; undo.hidden = mode !== "pour"; box.classList.toggle("pairs", mode !== "pour"); mode === "pour" ? pour() : deal(); }
  again.onclick = start;
  box.querySelectorAll(".pick button").forEach(function (b) { b.onclick = function () { mode = b.dataset.g; box.querySelectorAll(".pick button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); start(); }; });
  box.querySelectorAll(".crits button").forEach(function (b) { b.onclick = function () { hop(b, Math.random() < .5 ? "hop" : "spin"); }; });
  start();
})();
