/* VROQO media: hero video loop, in-action video, and free code-built "rain demo" */
(function () {
  var RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var SAVE = navigator.connection && navigator.connection.saveData;
  var portrait = function () { return innerHeight > innerWidth; };

  /* ---------- real videos (activate only if files exist) ---------- */
  function pick(v) { return portrait() ? v.getAttribute('data-m') : v.getAttribute('data-d'); }
  var hv = document.querySelector('.hvid');
  if (hv && !RM && !SAVE) {
    var load = function () { hv.src = pick(hv); hv.play().catch(function () { }); hv.addEventListener('playing', function () { hv.classList.add('on') }, { once: true }) };
    if (document.readyState === 'complete') setTimeout(load, 600); else addEventListener('load', function () { setTimeout(load, 600) });
  }
  document.querySelectorAll('.vact video').forEach(function (v) {
    var box = v.closest('.vbox'), snd = box.querySelector('.vsnd'), loaded = false;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { if (!loaded) { v.src = pick(v); loaded = true } v.play().catch(function () { }); box.classList.add('play') }
        else v.pause();
      })
    }, { threshold: .35 });
    io.observe(v);
    var pg = box.querySelector('.vprog'), pi = pg && pg.firstChild;
    if (pg) { v.addEventListener('timeupdate', function () { if (v.duration) pi.style.transform = 'scaleX(' + (v.currentTime / v.duration) + ')'; });
      pg.addEventListener('click', function (e) { var r = pg.getBoundingClientRect(); if (v.duration) v.currentTime = (e.clientX - r.left) / r.width * v.duration; }); }
    if (snd) snd.onclick = function () { v.muted = !v.muted; snd.textContent = v.muted ? '🔇' : '🔊'; snd.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); if (!v.muted) v.play() };
  });



  /* ---------- "Inside the blade" hotspot explorer ---------- */
  document.querySelectorAll('.hsx').forEach(function (el) {
    var dots = el.querySelectorAll('.hs-dot'), cards = el.querySelectorAll('.hs-card'), pg = el.querySelectorAll('.hs-pager i'), n = dots.length, cur = -1, timer = null, user = false;
    function show(i) { cur = (i + n) % n; [dots, cards, pg].forEach(function (L) { L.forEach(function (x, k) { x.classList.toggle('on', k === cur) }) }); }
    function tour() { clearInterval(timer); timer = setInterval(function () { if (!user) show(cur + 1) }, 2800); }
    dots.forEach(function (d, k) { d.onclick = function () { user = true; clearInterval(timer); show(k) } });
    pg.forEach(function (d, k) { d.onclick = function () { user = true; clearInterval(timer); show(k) } });
    var sx = null, box = el.querySelector('.hs-cards');
    box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX }, { passive: true });
    box.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { user = true; clearInterval(timer); show(cur + (dx < 0 ? 1 : -1)) } sx = null });
    show(0);
    if (!RM) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !user) tour(); else clearInterval(timer) }) }, { threshold: .4 }).observe(el);
  });

  /* ---------- premium real-photo before/after (wiper divider) ---------- */
  document.querySelectorAll('.ba').forEach(function (el) {
    var set = function (p) { p = Math.max(0, Math.min(100, p)); el.style.setProperty('--x', p + '%'); };
    var played = false, drag = false, raf;
    function auto() { if (played || RM) { set(50); return } played = true; var t0 = performance.now(), D = 1700, E = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 };
      (function f(n) { var t = Math.min(1, (n - t0) / D); set(100 - E(t) * 100); if (t < 1 && !drag) raf = requestAnimationFrame(f); else if (!drag) setTimeout(function () { var s0 = performance.now(); (function g(m) { var u = Math.min(1, (m - s0) / 700); set(E(u) * 50); if (u < 1 && !drag) requestAnimationFrame(g); else el.classList.add('ready') })(s0) }, 350) })(t0) }
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) auto() }) }, { threshold: .55 }).observe(el);
    function pos(e) { var r = el.getBoundingClientRect(), x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; set(x / r.width * 100); }
    el.addEventListener('pointerdown', function (e) { drag = true; cancelAnimationFrame(raf); el.classList.add('ready', 'drag'); el.setPointerCapture && el.setPointerCapture(e.pointerId); pos(e) });
    el.addEventListener('pointermove', function (e) { if (drag) pos(e) });
    var up = function () { drag = false; el.classList.remove('drag') }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });

  /* ---------- free code-built demo ---------- */
  var box = document.querySelector('.vdemo'); if (!box) return;
  var cv = box.querySelector('canvas'), tag = box.querySelector('.vtag'), ctx = cv.getContext('2d');
  var W, H, dpr, sharp, blurC, mask, mctx, drops = [], spr = [], wiperImg = new Image(), running = false, t0 = 0, raf = 0;
  wiperImg.src = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 1000' preserveAspectRatio='none'><defs><linearGradient id='a' x1='0' x2='1'><stop offset='0' stop-color='#121413'/><stop offset='.42' stop-color='#5a615c'/><stop offset='.58' stop-color='#1c1f1d'/><stop offset='1' stop-color='#080909'/></linearGradient><linearGradient id='b' x1='0' x2='1'><stop offset='0' stop-color='#030404'/><stop offset='.3' stop-color='#2e3330'/><stop offset='.47' stop-color='#7a817c'/><stop offset='.6' stop-color='#1a1c1b'/><stop offset='1' stop-color='#000'/></linearGradient></defs><path d='M13 1000 L27 1000 L23.5 345 L16.5 345 Z' fill='url(#a)'/><path d='M15 28 C5 120 3 300 5 470 C5 560 10 622 15 654 L25 654 C30 622 35 560 35 470 C37 300 35 120 25 28 Z' fill='url(#b)' stroke='rgba(235,240,237,.42)' stroke-width='1'/><path d='M33.4 44 L34.2 640' stroke='#000' stroke-width='3.4'/><rect x='10' y='298' width='20' height='60' rx='5' fill='#141615' stroke='rgba(230,235,232,.35)' stroke-width='.9'/><rect x='11' y='322' width='18' height='4' fill='#D9A843'/></svg>");

  function scene(c) {
    var g = c.getContext('2d'), w = c.width, h = c.height, u = dpr;
    var sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#05070c'); sky.addColorStop(.5, '#121a28'); sky.addColorStop(1, '#090c11');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    var hz = h * .5, rnd = (function () { var x = 7; return function () { x = (x * 9301 + 49297) % 233280; return x / 233280; }; })();
    for (var i = 0; i < 16; i++) { var bw = w * (.05 + rnd() * .07), bh = h * (.14 + rnd() * .26), bx = i * w / 15 - bw / 2;
      g.fillStyle = i % 2 ? '#0a0e15' : '#080b11'; g.fillRect(bx, hz - bh, bw, bh);
      for (var yy = hz - bh + 6 * u; yy < hz - 6 * u; yy += 9 * u) for (var xx = bx + 4 * u; xx < bx + bw - 4 * u; xx += 8 * u) if (rnd() < .35) { g.fillStyle = rnd() < .7 ? 'rgba(255,205,120,.85)' : 'rgba(150,200,255,.7)'; g.fillRect(xx, yy, 3 * u, 4 * u); } }
    g.fillStyle = '#0c0f15'; g.beginPath(); g.moveTo(w * .43, hz); g.lineTo(w * .57, hz); g.lineTo(w * 1.15, h); g.lineTo(-w * .15, h); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2.5 * u; g.beginPath(); g.moveTo(w * .43, hz); g.lineTo(-w * .15, h); g.moveTo(w * .57, hz); g.lineTo(w * 1.15, h); g.stroke();
    g.strokeStyle = 'rgba(255,214,110,.95)'; g.lineWidth = 3.5 * u; g.setLineDash([14 * u, 18 * u]); g.beginPath(); g.moveTo(w * .5, hz); g.lineTo(w * .5, h); g.stroke(); g.setLineDash([]);
    [[.18, .62], [.82, .62], [.3, .55], [.7, .55]].forEach(function (p) { var x = p[0] * w, y = p[1] * h; g.strokeStyle = '#2a2f36'; g.lineWidth = 3 * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h * .32); g.stroke(); var gr = g.createRadialGradient(x, y - h * .32, 0, x, y - h * .32, 16 * u); gr.addColorStop(0, '#fff6d8'); gr.addColorStop(.35, 'rgba(255,214,140,.9)'); gr.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y - h * .32, 16 * u, 0, 6.283); g.fill(); });
    function car(cx, cy, sc, front) { g.fillStyle = '#05070a'; g.fillRect(cx - 30 * sc, cy - 14 * sc, 60 * sc, 16 * sc); var col = front ? '#fffbe8' : '#ff2a2a';
      [[-20, -6], [20, -6]].forEach(function (o) { var x = cx + o[0] * sc, y = cy + o[1] * sc, gr = g.createRadialGradient(x, y, 0, x, y, 9 * sc); gr.addColorStop(0, '#fff'); gr.addColorStop(.3, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 9 * sc, 0, 6.283); g.fill(); }); }
    car(w * .46, h * .63, 1.1 * u, false); car(w * .54, h * .58, .8 * u, true); car(w * .38, h * .72, 1.5 * u, false); car(w * .62, h * .54, .6 * u, true);
  }
  function setup() {
    dpr = Math.min(2, devicePixelRatio || 1); W = Math.round(box.clientWidth * dpr); H = Math.round(W * .62);
    cv.width = W; cv.height = H; cv.style.height = (H / dpr) + 'px';
    sharp = document.createElement('canvas'); sharp.width = W; sharp.height = H; scene(sharp);
    var sm = document.createElement('canvas'); sm.width = Math.max(8, W / 22 | 0); sm.height = Math.max(5, H / 22 | 0); var sg = sm.getContext('2d'); sg.imageSmoothingEnabled = true; sg.drawImage(sharp, 0, 0, sm.width, sm.height);
    blurC = document.createElement('canvas'); blurC.width = W; blurC.height = H; var bg = blurC.getContext('2d'); bg.imageSmoothingEnabled = true; bg.drawImage(sm, 0, 0, W, H); bg.fillStyle = 'rgba(190,200,210,.16)'; bg.fillRect(0, 0, W, H);
    mask = document.createElement('canvas'); mask.width = W; mask.height = H; mctx = mask.getContext('2d');
    spr = [1.6, 2.4, 3.3, 4.6].map(function (r) { r *= dpr; var s = document.createElement('canvas'), k = Math.ceil(r * 2 + 4); s.width = s.height = k; var g = s.getContext('2d'), c = k / 2, gr = g.createRadialGradient(c - r * .35, c - r * .4, r * .1, c, c, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(.4, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(255,255,255,.06)'); g.fillStyle = gr; g.beginPath(); g.arc(c, c, r, 0, 6.283); g.fill(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = .7; g.stroke(); return { c: s, k: k }; });
    drops = [];
  }
  var PX, PY, R;
  function wedge(g, a1, a2) { g.beginPath(); g.moveTo(PX, PY); g.arc(PX, PY, R * 1.1, Math.PI + a1 * Math.PI / 180, Math.PI + a2 * Math.PI / 180); g.closePath(); g.fill(); }
  function addDrops(n) { for (var i = 0; i < n; i++) drops.push({ x: Math.random() * W, y: Math.random() * H, s: Math.random() < .5 ? 0 : Math.random() < .6 ? 1 : Math.random() < .7 ? 2 : 3, tr: Math.random() < .12 }); }
  function clearDrops(a1, a2) { drops = drops.filter(function (d) { var ang = Math.atan2(d.y - PY, d.x - PX) * 180 / Math.PI + 180; return !(ang >= a1 && ang <= a2); }); }
  var E = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 };
  var LOOP = 9000, lastA = 0, phase = '';
  var CAP = { old: '✕  Ordinary wiper: streaks & judder', vroqo: '✓  VROQO frameless: one clean, silent wipe', rain: '' };
  function setTag(k) { if (phase === k) return; phase = k; tag.textContent = CAP[k] || ''; tag.className = 'vtag' + (k === 'old' ? ' bad show' : k === 'vroqo' ? ' good show' : ''); }
  function frame(now) {
    if (!running) return;
    var t = (now - t0) % LOOP; PX = W / 2; PY = H; R = Math.hypot(W / 2, H);
    if (t < 40) { mctx.clearRect(0, 0, W, H); drops = []; lastA = 0 }
    var clean = t >= 5100 && t < 8300; if (Math.random() < (clean ? .06 : .55)) addDrops(clean ? 1 : 2);
    var a = null, kind = null;
    if (t >= 900 && t < 2300) { kind = 'old'; var u = (t - 900) / 1400; a = u < .5 ? E(u * 2) * 180 : 180 - E((u - .5) * 2) * 180; setTag('old'); }
    else if (t >= 2300 && t < 4000) { setTag('rain'); mctx.globalCompositeOperation = 'destination-out'; mctx.fillStyle = 'rgba(0,0,0,.035)'; mctx.fillRect(0, 0, W, H); mctx.globalCompositeOperation = 'source-over'; }
    else if (t >= 4000 && t < 5100) { kind = 'new'; a = E((t - 4000) / 1100) * 180; setTag('vroqo'); }
    else if (t >= 5100 && t < 8300) { setTag('vroqo'); }
    else if (t >= 8300) { setTag('rain'); mctx.globalCompositeOperation = 'destination-out'; mctx.fillStyle = 'rgba(0,0,0,.06)'; mctx.fillRect(0, 0, W, H); mctx.globalCompositeOperation = 'source-over'; }
    if (kind) {
      var lo = Math.min(lastA, a), hi = Math.max(lastA, a);
      if (kind === 'new') { mctx.fillStyle = 'rgba(0,0,0,1)'; wedge(mctx, lo - 1, hi + 1); clearDrops(lo, hi + 2); }
      else { mctx.fillStyle = 'rgba(0,0,0,.22)'; wedge(mctx, lo, hi + 1); clearDrops(lo, hi + 1); drops.length > 260 && drops.splice(0, 40); }
      lastA = a;
    } else lastA = (t >= 5100 && t < 8300) ? 180 : 0;
    if (t >= 5100 && t < 8300 && Math.random() < .6) { /* light new drizzle on clean glass */ }
    ctx.drawImage(blurC, 0, 0);
    var tmp = frame.tmp || (frame.tmp = document.createElement('canvas')); if (tmp.width !== W) { tmp.width = W; tmp.height = H; }
    var tg = tmp.getContext('2d'); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(sharp, 0, 0); tg.globalCompositeOperation = 'destination-in'; tg.drawImage(mask, 0, 0); ctx.drawImage(tmp, 0, 0);
    if (phase === 'old' || (t > 2300 && t < 4000)) {
      ctx.save(); ctx.globalAlpha = .18; ctx.strokeStyle = '#dfe6ee'; ctx.lineWidth = 2 * dpr;
      for (var k = 0; k < 7; k++) { var rr = R * (.35 + k * .09); ctx.beginPath(); ctx.arc(PX, PY, rr, Math.PI, Math.PI + Math.min(lastA || 180, 180) * Math.PI / 180); ctx.stroke(); }
      ctx.restore();
    }
    for (var i = 0; i < drops.length; i++) { var d = drops[i]; if (d.tr) d.y += .6 * dpr; var sp = spr[d.s]; ctx.drawImage(sp.c, d.x - sp.k / 2, d.y - sp.k / 2); }
    if (drops.length > 320) drops.splice(0, drops.length - 320);
    if (kind) {
      ctx.save(); ctx.translate(PX, PY); ctx.rotate((a - 90) * Math.PI / 180);
      var L = R * .98, bw = 26 * dpr;
      if (kind === 'new' && wiperImg.complete) {
        var sh = ctx.createLinearGradient(-bw / 2 - 150 * dpr, 0, -bw / 2, 0); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(255,255,255,.28)'); ctx.fillStyle = sh; ctx.fillRect(-bw / 2 - 150 * dpr, -L, 150 * dpr, L * .8);
        ctx.drawImage(wiperImg, -bw / 2, -L, bw, L);
      } else { ctx.fillStyle = '#4a4f55'; ctx.fillRect(-3 * dpr, -L * .6, 6 * dpr, L * .6); ctx.fillStyle = '#6d737a'; ctx.fillRect(-5 * dpr, -L, 10 * dpr, L * .62); ctx.fillStyle = '#2a2d31'; for (var q = 0; q < 6; q++) ctx.fillRect(-8 * dpr, -L + q * L * .11, 16 * dpr, 4 * dpr); }
      ctx.restore();
      ctx.fillStyle = '#1b1d1c'; ctx.beginPath(); ctx.arc(PX, PY, 16 * dpr, 0, 6.283); ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (running) return; running = true; t0 = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  setup();
  if (RM) { ctx.drawImage(sharp, 0, 0); tag.textContent = CAP.vroqo; tag.className = 'vtag good show'; return; }
  new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? start() : stop() }) }, { threshold: .25 }).observe(box);
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { var was = running; stop(); setup(); if (was) start() }, 200) });
})();
