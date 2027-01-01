/* A small playable taste of Bloxstalgia. Drag a piece, or tap a piece and then a square. Nothing is saved or sent. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, N = 8;
  var game = $("game"), grid = $("grid"), tray = $("tray"), tip = $("tip"), shout = $("shout"), over = $("over");
  var S = ["11/11", "111", "1/1/1", "11", "1/1", "10/11", "01/11", "11/10", "1111", "1/1/1/1", "111/111", "100/100/111", "1", "010/111", "110/011"]
    .map(function (s) { var r = []; s.split("/").forEach(function (l, y) { l.split("").forEach(function (v, x) { if (v === "1") r.push([x, y]); }); }); return r; });
  var SHOUTS = { golden: ["Sweet!", "Nice one!"], splash: ["Splash!", "Nice one!"], surf: ["Heaps good!", "Sweet!"] };
  var theme = "golden", cells = [], board, hand, score, mult, sel = -1, busy = false, lines = 0;

  for (var i = 0; i < N * N; i++) {
    var b = document.createElement("button"); b.type = "button"; b.dataset.i = i; b.tabIndex = i ? -1 : 0;
    grid.appendChild(b); cells.push(b);
  }
  function size(p) { return [0, 1].map(function (k) { return 1 + Math.max.apply(0, p.map(function (c) { return c[k]; })); }); }
  function fits(p, x, y) { return p.every(function (c) { var a = x + c[0], d = y + c[1]; return a >= 0 && d >= 0 && a < N && d < N && board[d * N + a] < 0; }); }
  function room(p) { for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) if (fits(p, x, y)) return true; return false; }
  function deal() {
    do { hand = [0, 1, 2].map(function () { return { p: S[Math.random() * S.length | 0], k: Math.random() * 5 | 0 }; }); }
    while (!hand.some(function (h) { return room(h.p); }) && board.some(function (v) { return v < 0; }));
  }
  function el(h, s) {
    var d = document.createElement("span"), z = size(h.p); d.className = "pc"; d.style.cssText = "--s:" + s + "px;--k:var(--c" + h.k + ");grid-template-columns:repeat(" + z[0] + "," + s + "px)";
    h.p.forEach(function (c) { var q = document.createElement("i"); q.style.gridArea = (c[1] + 1) + "/" + (c[0] + 1); d.appendChild(q); });
    return d;
  }
  function draw() {
    cells.forEach(function (c, i) {
      var v = board[i]; c.className = v < 0 ? "" : "f"; c.style.setProperty("--k", "var(--c" + Math.max(v, 0) + ")");
      c.setAttribute("aria-label", "Row " + ((i / N | 0) + 1) + ", column " + (i % N + 1) + (v < 0 ? ", empty" : ", filled"));
    });
    tray.textContent = "";
    hand.forEach(function (h, n) {
      var b = document.createElement("button"); b.type = "button"; b.dataset.n = n; b.disabled = !h; b.className = n === sel ? "sel" : "";
      b.setAttribute("aria-label", h ? "Piece " + (n + 1) + ", " + h.p.length + (h.p.length > 1 ? " squares" : " square") : "Used");
      if (h) { b.setAttribute("aria-pressed", n === sel); b.appendChild(el(h, 18)); }
      tray.appendChild(b);
    });
    $("score").textContent = score.toLocaleString("en-AU"); $("mult").textContent = mult;
  }
  function start(first) {
    board = Array(N * N).fill(-1); score = 0; mult = 1; sel = -1; lines = 0; over.hidden = true;
    if (first) { // one good move waiting: the square fills two rows at once
      for (var x = 0; x < N; x++) if (x !== 3 && x !== 4) { board[6 * N + x] = (x * 2 + 1) % 5; board[7 * N + x] = (x + 3) % 5; }
      [[0, 5, 3], [1, 5, 3], [6, 5, 0], [7, 5, 0], [7, 4, 0], [2, 2, 1], [3, 2, 1]].forEach(function (c) { board[c[1] * N + c[0]] = c[2]; });
      hand = [{ p: S[1], k: 2 }, { p: S[0], k: 4 }, { p: S[5], k: 3 }];
    } else deal();
    draw();
  }
  function place(n, x, y) {
    var h = hand[n]; if (busy || !h || !fits(h.p, x, y)) return false;
    h.p.forEach(function (c) { board[(y + c[1]) * N + x + c[0]] = h.k; });
    hand[n] = null; sel = -1; score += h.p.length * mult;
    var full = {}, count = 0;
    for (var a = 0; a < N; a++) {
      var r = [], c = []; for (var d = 0; d < N; d++) { r.push(a * N + d); c.push(d * N + a); }
      [r, c].forEach(function (l) { if (l.every(function (i) { return board[i] >= 0; })) { count++; l.forEach(function (i) { full[i] = 1; }); } });
    }
    if (hand.every(function (q) { return !q; }) && !count) deal();
    draw();
    if (!count) { end(); return true; }
    lines += count; score += count * count * 100 * mult; mult = Math.min(50, mult + count); busy = true;
    var o = SHOUTS[theme]; shout.textContent = o[count > 1 ? 0 : 1]; shout.classList.remove("go"); void shout.offsetWidth; shout.classList.add("go");
    tip.textContent = count + (count > 1 ? " lines" : " line") + " cleared. Your multiplier is now ×" + mult + ".";
    Object.keys(full).forEach(function (i) { cells[i].classList.add("pop"); });
    setTimeout(function () {
      Object.keys(full).forEach(function (i) { board[i] = -1; });
      if (hand.every(function (q) { return !q; })) deal();
      busy = false; draw(); end();
    }, 360);
    return true;
  }
  function end() {
    if (hand.some(function (h) { return h && room(h.p); })) return;
    over.hidden = false; tip.textContent = "You scored " + score.toLocaleString("en-AU") + ".";
  }
  function ghost(p, x, y) { cells.forEach(function (c) { c.classList.remove("g"); }); if (p && fits(p, x, y)) p.forEach(function (c) { cells[(y + c[1]) * N + x + c[0]].classList.add("g"); }); }

  // drag
  var drag = null;
  tray.addEventListener("pointerdown", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled || busy || e.button || drag) return;
    drag = { n: +b.dataset.n, b: b, x: e.clientX, y: e.clientY, id: e.pointerId, lift: e.pointerType === "touch" ? 64 : 0, el: null };
    try { b.setPointerCapture(e.pointerId); } catch (x) {}
  });
  tray.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var h = hand[drag.n];
    if (!drag.el) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
      drag.s = cells[0].getBoundingClientRect().width; drag.el = el(h, drag.s); drag.el.classList.add("drag"); game.appendChild(drag.el); drag.b.style.opacity = .35;
    }
    var z = size(h.p), st = drag.s + 3, w = z[0] * st - 3, t = z[1] * st - 3, l = e.clientX - w / 2, top = e.clientY - t / 2 - drag.lift, g = cells[0].getBoundingClientRect();
    drag.el.style.transform = "translate(" + l + "px," + top + "px)";
    drag.cx = Math.round((l - g.left) / st); drag.cy = Math.round((top - g.top) / st); ghost(h.p, drag.cx, drag.cy);
  });
  function drop(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null; ghost();
    if (!d.el) return;
    d.el.remove(); d.b.style.opacity = ""; d.moved = true; dragged = Date.now();
    if (e.type === "pointerup") place(d.n, d.cx, d.cy);
  }
  var dragged = 0;
  tray.addEventListener("pointerup", drop); tray.addEventListener("pointercancel", drop);

  // tap or keyboard: choose a piece, then a square for its top-left corner
  tray.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled || Date.now() - dragged < 300) return;
    var n = +b.dataset.n; sel = sel === n ? -1 : n; draw(); tray.children[n].focus({ preventScroll: true });
    if (sel >= 0) tip.textContent = "Now tap the board where its top left corner goes.";
  });
  grid.addEventListener("click", function (e) {
    var i = e.target.dataset.i; if (i === undefined || sel < 0) return;
    var n = sel, z = size(hand[n].p), x = Math.min(i % N, N - z[0]), y = Math.min(i / N | 0, N - z[1]);
    if (!place(n, x, y)) tip.textContent = "It doesn't fit there. Try another square.";
  });
  grid.addEventListener("keydown", function (e) {
    var i = +e.target.dataset.i, m = { ArrowLeft: i % N ? -1 : 0, ArrowRight: i % N < N - 1 ? 1 : 0, ArrowUp: i >= N ? -N : 0, ArrowDown: i < N * (N - 1) ? N : 0 }[e.key];
    if (m === undefined) return; e.preventDefault(); cells[i].tabIndex = -1; cells[i + m].tabIndex = 0; cells[i + m].focus();
  });
  $("again").addEventListener("click", function () { start(false); tip.textContent = "Fresh board. Off you go."; tray.firstChild.focus({ preventScroll: true }); });

  // themes
  document.querySelector(".chips").addEventListener("click", function (e) {
    var t = e.target.dataset.t; if (!t) return; theme = t; game.className = "game " + t; $("rem").textContent = { golden: "this room", splash: "these summers", surf: "beach days" }[t];
    this.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.t === t); });
    document.querySelectorAll(".top .bg").forEach(function (g) { if (g.dataset.t === t && !g.src) g.src = "./assets/bloxstalgia/" + t + ".webp"; g.classList.toggle("on", g.dataset.t === t); });
  });
  // plain button if Apple's badge picture can't load
  document.querySelectorAll(".badge img").forEach(function (im) {
    function bad() { var a = im.parentNode; if (a) { a.classList.add("txt"); a.textContent = "Get it on the App Store"; } }
    if (im.complete && !im.naturalWidth) bad(); else im.addEventListener("error", bad);
  });
  start(true);
})();
