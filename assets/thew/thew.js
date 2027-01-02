// Wallpapers shown on /thew: [file, name, l = dark words / h = quote sits high, crop %]. Small copies only (480 px); full size is in the app.
const ROWS = [
 ["Pirates", [
  ["pirate-bow-01", "Land Ahead", "lh", 50],
  ["pirate-chase-01", "The Chase", "h", 95],
  ["pirate-aground-01", "All Hands", "h", 50],
  ["pirate-ship-fog-01", "Out of the Fog", "h", 50],
  ["pirate-wheel-01", "Lash the Helm", "h", 0],
  ["pirate-mast-01", "Aloft", "", 50],
  ["pirate-anchor-01", "Old Anchor", "h", 0],
  ["pirate-horizon-01", "Fair Winds", "lh", 50]]],
 ["Point and shoot", [
  ["candid-night-road-01", "Passenger Side", "h", 0],
  ["candid-servo-01", "Servo Stop", "h", 15],
  ["candid-friends-beach-01", "Last One In", "h", 25],
  ["candid-plane-window-01", "Window Seat", "", 50],
  ["candid-morning-after-01", "The Morning After", "", 20],
  ["candid-beach-shack-01", "Salt Air", "lh", 0],
  ["candid-gym-floor-01", "Last Set", "h", 15],
  ["candid-dog-01", "Good Dog", "h", 0]]],
 ["Sunsets", [
  ["sunset-savanna-01", "Big Sun", "", 20],
  ["sunset-desertcoast-01", "Sand and Sea", "h", 50],
  ["sunset-swell-01", "Golden Swell", "h", 50],
  ["sunset-campfire-01", "Keep the Fire", "", 50],
  ["sunset-stormbeach-01", "Storm Front", "", 50],
  ["sunset-saltlake-01", "Walking on Sky", "", 15],
  ["sunset-balloon-01", "Drift", "", 30]]],
 ["Strength and night", [
  ["night-ridge-stars-01", "Nightwatch", "", 50],
  ["legionary-closeup-01", "Before the Crossing", "h", 50],
  ["boxer-stool-01", "Between Rounds", "", 50],
  ["candle-desk-01", "The Late Hour", "", 50],
  ["window-city-01", "City Asleep", "h", 50],
  ["rain-street-01", "The Long Way Home", "h", 50],
  ["barbell-chalk-01", "Chalk and Iron", "", 50],
  ["hood-rain-01", "Weatherproof", "h", 50],
  ["storm-top-01", "First Strike", "", 50],
  ["windscreen-nyc-01", "Red Light", "", 50]]],
 ["Sunrises", [
  ["sunrise-ranges-01", "Distant Ranges", "h", 50],
  ["sunrise-surfer-01", "Dawn Patrol", "h", 10],
  ["sunrise-rower-01", "First Stroke", "", 15],
  ["sunrise-peak-01", "First Light", "h", 50],
  ["sunrise-sea-01", "New Day", "", 50],
  ["sunrise-gumleaves-01", "Gum Country", "", 50]]],
 ["Tropical", [
  ["tropic-palms-01", "Golden Palms", "", 0],
  ["tropic-jungle-falls-01", "Hidden Falls", "", 50],
  ["tropic-bluewaves-01", "Sea of Stars", "", 50],
  ["tropic-islands-01", "Slow Boat", "lh", 85],
  ["tropic-lagoon-01", "Clear Water", "", 50],
  ["tropic-palmshadow-01", "Palm Shade", "", 50]]],
 ["Sea and stillness", [
  ["jetty-01", "Last Light", "h", 50],
  ["waves-aerial-01", "Where It Breaks", "", 50],
  ["beach-wind-01", "Salt Wind", "", 50],
  ["moon-sea-01", "Moon Road", "", 50],
  ["waist-deep-01", "All In", "h", 50],
  ["underwater-light-01", "Come Up for Air", "", 50],
  ["storm-sea-teal-01", "Head On", "h", 50],
  ["sea-cliffs-teal-01", "Unmoved", "h", 50]]],
 ["Statues and stone", [
  ["statue-sea-god-01", "Sea God", "", 50],
  ["statue-rain-garden-01", "Rain on Stone", "h", 50],
  ["statue-woman-reaching-01", "Reach", "h", 50],
  ["statue-veiled-woman-01", "Quiet Strength", "h", 50],
  ["statue-warrior-woman-01", "Stand Guard", "h", 50]]],
 ["Nature and growth", [
  ["forest-canopy-01", "Look Up", "", 50],
  ["olive-branch-01", "Olive Branch", "", 50],
  ["hiker-closeup-01", "Above the Fog", "", 50],
  ["rain-window-green-01", "Steady Rain", "", 50],
  ["lake-aerial-01", "Stillwater", "h", 50],
  ["rain-leaf-01", "After Rain", "h", 50],
  ["pine-forest-teal-01", "Deep Pines", "", 50]]],
 ["Fire and discipline", [
  ["legionary-shield-01", "Hold the Line", "", 50],
  ["sparks-top-01", "Sparks Fly", "", 50],
  ["canyon-aerial-01", "Patient Water", "", 50],
  ["smoke-texture-01", "Slow Smoke", "", 50],
  ["boxer-taping-01", "Wrapped Tight", "h", 50],
  ["embers-top-01", "Embers", "", 50],
  ["match-flame-01", "One Spark", "", 50]]],
 ["Calm and warmth", [
  ["wheat-tips-01", "Harvest", "l", 50],
  ["linen-curtain-01", "Morning Linen", "l", 50],
  ["unmade-bed-01", "Sunday", "l", 50],
  ["coffee-hands-01", "First Cup", "l", 50],
  ["dunes-aerial-01", "Shifting Sands", "l", 50],
  ["pampas-sky-01", "Golden Hour", "l", 50]]]];
const $ = (s) => document.querySelector(s), W = './assets/thew/w/', H = './assets/thew/h/';

// Apple's badge comes from Apple; if it can't load, show the same words in its place.
for (const i of document.querySelectorAll('.badge img')) {
  const f = () => { const a = i.parentNode; if (!a) return; a.classList.add('txt'); a.textContent = 'Download on the App Store'; };
  if (i.complete && !i.naturalWidth) f(); else i.addEventListener('error', f, { once: true });
}

// First screen: habit, quotes and Fortuna's coin side by side; a tap swaps what shows above them
const DOC = document.documentElement.dataset;
// Counts a tap by name (no one is identified). Taps from a paid ad carry where the ad ran: -ad-ig, -ad-tiktok
const SRC = /[?&]utm_source=(ig|fb|tiktok)\b/i.exec(location.search), AD = DOC.ad ? '-ad' + (SRC ? '-' + SRC[1].toLowerCase() : '') : '', told = new Set();
const tell = (name, title) => {
  if (told.has(name)) return; told.add(name);
  const go = (n) => { if (window.goatcounter?.count) window.goatcounter.count({ path: name + AD, title: title + (AD ? ' (from ad)' : ''), event: true }); else if (n) setTimeout(go, 500, n - 1); };
  go(20);
};
{
  const bs = [...$('#tabs').children], show = (t) => { DOC.tab = t; for (const b of bs) b.setAttribute('aria-pressed', b.dataset.tab === t); };
  for (const b of bs) b.addEventListener('click', () => { show(b.dataset.tab); tell(`tap-thew-tab-${b.dataset.tab}`, `THEW page: ${b.dataset.tab} tab`); });
  show(DOC.tab);
  if (DOC.android) tell('android-thew', 'THEW page: opened on Android');
  // App Store taps from a paid ad are counted separately
  if (DOC.ad) for (const a of document.querySelectorAll('[data-goatcounter-click="click-app-store-thew"]')) { a.dataset.goatcounterClick += AD; a.dataset.goatcounterTitle += ' (from ad)'; }
}

// First screen: tap for a new quote and wallpaper
const HERO = [
  ['sunrise-ranges-01', 'You are not behind. You are beginning.'],
  ['pirate-chase-01', 'Scared and doing it anyway still counts as doing it.'],
  ['night-ridge-stars-01', 'Strong is a practice, not a finish line.'],
  ['sunset-savanna-01', 'Miss a day, not a direction.'],
  ['tropic-palms-01', 'Unclench your jaw. There you go.'],
  ['jetty-01', 'Not everything loud is urgent.'],
  ['candid-night-road-01', 'Slow is still moving.'],
];
{
  let n = 0, busy = false, timer;
  const top = $('#top'), q = $('#nq'), pics = [top.querySelector('.bgpic')];
  const pic = (k) => {
    if (!pics[k]) { const i = pics[0].cloneNode(); i.classList.remove('on'); i.srcset = `${H}${HERO[k][0]}-900.webp 900w, ${H}${HERO[k][0]}-1350.webp 1350w`; i.src = `${H}${HERO[k][0]}-900.webp`; top.prepend(i); pics[k] = i; }
    return pics[k];
  };
  const go = async () => {
    if (busy) return; busy = true; clearTimeout(timer);
    const old = pics[n]; n = (n + 1) % HERO.length; const i = pic(n);
    try { await i.decode(); } catch (e) { /* show the words anyway */ }
    q.classList.add('out'); old.classList.remove('on'); i.classList.add('on');
    setTimeout(() => { q.textContent = HERO[n][1]; q.classList.remove('out'); busy = false; pic((n + 1) % HERO.length); }, 350);
  };
  $('#next').addEventListener('click', () => { go(); tell('tap-thew-quote', 'THEW page: tapped for a new quote'); });
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setTimeout(() => { if (DOC.tab === 'quotes') go(); }, 5500); // moves once by itself, so people see it can
  window.addEventListener('load', () => pic(1));
}

// Try a wallpaper and a font on
{
  const FONTS = [['Cinzel', 'Cinzel', 1], ['Anton', 'Anton', 1.12, 1], ['Courier Prime', 'Typewriter', .86], ['Permanent Marker', 'Marker', .95], ['Cardo', 'Cardo', 1.1], ['Cormorant Italic', 'Cormorant', 1.2], ['Reenie Beanie', 'Pencil', 1.45], ['Unbounded', 'Unbounded', .8, 1]];
  const QS = ['The river cuts the stone by staying.', 'Trees grow slowly and stand for centuries.', 'Ordinary days, repeated, become extraordinary years.', 'Rest is part of the work.', 'Brave is a small step taken while your knees shake.', 'You don\'t need a perfect week. You need another week.', 'Bread knows something about waiting.', 'Today is done. Let it be done.'];
  const scr = $('#scr'), sq = $('#sq'); let n = 0;
  const pick = (w, b) => {
    scr.style.backgroundImage = `url(${W}${w[0]}.webp)`; scr.style.backgroundPosition = `${w[3]}% 50%`;
    scr.className = `scr${w[2].includes('l') ? ' lt' : ''}${w[2].includes('h') ? ' hi' : ''}`;
    sq.textContent = QS[n++ % QS.length]; $('#wname').textContent = w[1];
    $('#rows .on')?.classList.remove('on'); b.classList.add('on');
  };
  for (const [name, list] of ROWS) {
    const row = document.createElement('div'); row.className = 'row';
    const h = document.createElement('h3'); h.textContent = name;
    const strip = document.createElement('div'); strip.className = 'strip';
    for (const w of list) {
      const b = document.createElement('button'), i = document.createElement('img');
      b.type = 'button'; b.setAttribute('aria-label', `Try ${w[1]}`);
      i.loading = 'lazy'; i.decoding = 'async'; i.width = 104; i.height = 185; i.alt = ''; i.src = `${W}${w[0]}.webp`;
      b.append(i); b.addEventListener('click', () => {
        pick(w, b);
        const r = scr.getBoundingClientRect(); // on a phone, bring the preview back into view if most of it is hidden
        if (r.top < -r.height * .35) scr.parentNode.scrollIntoView({ block: 'start' });
      }); strip.append(b);
      if (w[0] === 'pirate-bow-01') setTimeout(() => { if (!$('#rows .on')) pick(w, b); }, 0);
    }
    row.append(h, strip); $('#rows').append(row);
    const c = document.createElement('button'); c.type = 'button'; c.textContent = name; // on a phone these swap the row; on a computer every row shows
    const open = () => { for (const [sel, el] of [['#cats .on', c], ['#rows .now', row]]) { $(sel)?.classList.remove(el === c ? 'on' : 'now'); el.classList.add(el === c ? 'on' : 'now'); } };
    c.addEventListener('click', open); $('#cats').append(c); if (name === 'Pirates') open();
  }
  FONTS.forEach(([f, label, k, caps], x) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.style.fontFamily = `"${f}"`;
    b.addEventListener('click', () => {
      sq.style.cssText = `font-family:"${f}";font-size:${23 * k}px;text-transform:${caps ? 'uppercase' : 'none'}`;
      $('#fonts .on')?.classList.remove('on'); b.classList.add('on');
    });
    $('#fonts').append(b); if (!x) b.click();
  });
}

// The habit button: three presses fill the week
for (const box of document.querySelectorAll('.press')) {
  const days = [...box.querySelector('.week').children], img = box.querySelector('.pb img'), say = box.querySelector('.say'), on = [0, 2, 4]; let n = 0;
  const SAY = ['1 of 3. Off you go.', '2 of 3. One more.', DOC.ad ? 'Week one done, and bronze is yours. Now do it for real.' : '3 of 3. Bronze earned, and the rest are rest days.'];
  new Image().src = './assets/thew/btn-bronze.webp';
  box.querySelector('.pb').addEventListener('click', () => {
    tell('tap-thew-habit', 'THEW page: pressed the habit button');
    box.classList.toggle('won', n === 2);
    if (n === 3) { n = 0; days.forEach((d) => { d.className = ''; }); img.src = './assets/thew/btn-own.webp'; say.textContent = 'New week. Same one thing.'; return; }
    days[on[n]].className = 'y'; say.textContent = SAY[n++];
    if (n === 3) { img.src = './assets/thew/btn-bronze.webp'; days.forEach((d) => { if (!d.className) d.className = 'r'; }); }
  });
}

// Fortuna's coin
for (const box of document.querySelectorAll('.dare')) {
  const D = [['Courage', 'Make the call', 'Make the phone call you’ve been putting off.'], ['Honesty', 'Keep your word', 'Do one thing you told someone you’d do.'], ['Courage', 'Be a beginner', 'Try something you might be bad at.'], ['Honesty', 'Real answer', 'When someone asks how you are, tell them the truth.'], ['Courage', 'Ask for help', 'Let one person help you with something you’ve been doing alone.'], ['Honesty', 'Give the credit', 'Tell people whose idea or work it really was.']];
  let n = 0, turn = 0, busy = false; const card = box.querySelector('.card'), coin = box.querySelector('.cn');
  coin.addEventListener('click', () => {
    if (busy) return; busy = true; turn += 900; tell('tap-thew-coin', 'THEW page: flipped the coin'); coin.style.transform = `rotateY(${turn}deg)`; card.style.opacity = 0;
    setTimeout(() => {
      const [v, t, d] = D[n++ % D.length]; card.textContent = '';
      for (const [tag, x] of [['i', v], ['b', t], ['span', d]]) { const e = document.createElement(tag); e.textContent = x; card.append(e); }
      card.style.opacity = 1; busy = false;
    }, 1000);
  });
}

// The download bar shows once the first button has scrolled away, and hides at the last one
{
  const seen = new Set(), bar = $('#bar');
  const io = new IntersectionObserver((es) => { for (const e of es) seen[e.isIntersecting ? 'add' : 'delete'](e.target); bar.classList.toggle('show', !seen.size); });
  io.observe($('.get')); io.observe($('.last .badge'));
}
