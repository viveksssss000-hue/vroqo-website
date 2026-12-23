/* ==== 00-core.js ==== */
/* Shared helpers for every module (window.V). Files in js/src are joined in name order into /assets/app.js. */
window.V = (function () {
  'use strict';
  var D = document;
  var V = {
    D: D, R: D.documentElement, CARS: window.CARS || [],
    MM: { "12": 300, "14": 350, "16": 400, "17": 425, "18": 450, "19": 475, "20": 500, "21": 525, "22": 550, "24": 600, "26": 650 },
    RM: matchMedia('(prefers-reduced-motion: reduce)').matches,
    $: function (s, el) { return (el || D).querySelector(s); },
    $$: function (s, el) { return [].slice.call((el || D).querySelectorAll(s)); },
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); },
    short: function (b) { return b.replace('Maruti Suzuki', 'Maruti'); },
    sizeTxt: function (c) { return c.single ? c.d + '″ single blade' : c.d + '″ + ' + c.p + '″'; },
    car: function (url) { return V.CARS.filter(function (c) { return c.url === url; })[0]; },
    remember: function (url) { try { localStorage.setItem('vroqo_car', url); } catch (e) { } },
    /* open a car page: the smooth photo transition when available (15-car-transition.js), else a normal load */
    go: function (url, src) { V.remember(url); if (V.warp) V.warp(url, src); else location.href = url; }
  };
  V.AMZ_SVG = '<svg class="amzi" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#232F3E"/><text x="20" y="25" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="22" fill="#fff">a</text><path d="M9 28.5c7 4.2 15.5 4.3 22 .6" fill="none" stroke="#FF9900" stroke-width="2.6" stroke-linecap="round"/><path d="M27.6 27.2l4 1.8-2.4 3.6" fill="none" stroke="#FF9900" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  V.GO_SVG = '<svg class="ic ic-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  V.amzBtn = function (asin, label) { return '<a class="btn btn-amz btn-lg" href="https://www.amazon.in/dp/' + asin + '" target="_blank" rel="noopener" aria-label="' + label + '">' + V.AMZ_SVG + '<span>' + label + '</span>' + V.GO_SVG + '</a>'; };
  return V;
})();
/* ==== 10-intro.js ==== */
/* Every page load: the logo drives in from the left and brakes, kicking up gold dust, and the
   'PREMIUM CAR WIPERS' tag is wiped in (css/12-header-tag.css). The <head> script adds html.v-intro
   (skipped only for reduced motion). The drive itself is CSS (css/75-transitions.css); this draws the dust. */
(function (V) {
  'use strict';
  var D = V.D;
  if (!V.R.classList.contains('v-intro')) return;
  var im = V.$('.site-header .brand img'); if (!im || !im.getAnimations) return;
  requestAnimationFrame(function () {
    var an = im.getAnimations()[0]; if (!an || an.playState === 'finished') return;
    var hd = V.$('.site-header'), hr = hd.getBoundingClientRect(), w = im.offsetWidth, h = im.offsetHeight,
      dpr = Math.min(2, devicePixelRatio || 1), W = Math.min(innerWidth, 760), H = 130, top = Math.max(0, hr.top),
      base = hr.top + hr.height / 2 + h * .42 - top, left = im.parentNode.getBoundingClientRect().left;
    var c = D.createElement('canvas'); c.id = 'vdust'; c.width = W * dpr; c.height = H * dpr;
    c.style.cssText = 'position:absolute;left:0;top:' + (top + scrollY) + 'px;width:' + W + 'px;height:' + H + 'px;pointer-events:none;z-index:60';
    D.body.appendChild(c);
    var g = c.getContext('2d'); g.scale(dpr, dpr);
    var cols = ['#E8C98A', '#D9B77A', '#C9A063', '#F0DDB4', '#B88E50'], P = [], last = 0, lx = null, puff = false;
    function add(x, y, vx, vy, s, l) { P.push({ x: x, y: y, vx: vx, vy: vy, s: s, l: l, a: 0, c: cols[Math.random() * 5 | 0] }); }
    requestAnimationFrame(function f(t) {
      var dt = last ? Math.min(.034, (t - last) / 1000) : .016; last = t;
      var fin = an.playState === 'finished', x = im.getBoundingClientRect().left + 4, v = lx === null ? 0 : (x - lx) / dt; lx = x;
      if (!fin && v > 60) for (var i = 0, n = Math.min(5, Math.ceil(v / 260)); i < n; i++) add(x + Math.random() * w * .3, base - Math.random() * 5, -40 - Math.random() * 90, -12 - Math.random() * 46, .6 + Math.random() * 1.5, .5 + Math.random() * .45);
      if (!puff && lx > left - 6) { puff = true; for (i = 0; i < 34; i++) { var a2 = Math.random() * Math.PI; add(left + w * (.1 + Math.random() * .75), base, Math.cos(a2) * (30 + Math.random() * 95) + 26, -Math.sin(a2) * (14 + Math.random() * 62), .7 + Math.random() * 1.9, .55 + Math.random() * .5); } }
      g.clearRect(0, 0, W, H); P = P.filter(function (p) { p.a += dt; return p.a < p.l; });
      P.forEach(function (p) { var k = p.a / p.l, q = Math.exp(-2.6 * dt); p.vx *= q; p.vy = p.vy * q + 26 * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = (k < .15 ? k / .15 : 1 - (k - .15) / .85) * .85; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.s * (1 + k * .7), 0, 6.283); g.fill(); });
      if ((fin && !P.length) || window.__vgo) c.remove(); else requestAnimationFrame(f);
    });
  });
})(window.V);
/* ==== 15-car-transition.js ==== */
/* Opening a car page smoothly.
   1. A copy of the car page's top (header, breadcrumb, gallery, title) fades in over the current page.
   2. The photo you tapped flies into the gallery spot; the car's own photo sharpens in.
   3. The real page is fetched meanwhile; its price, buttons and thumbnails slide into the copy.
   4. The browser then opens the real page, which looks exactly the same, so the hand-over is invisible.
   Falls back to a normal page load when anything is missing (old browser, reduced motion). */
(function (V) {
  'use strict';
  var D = V.D, R = V.R, $ = V.$, esc = V.esc;
  var EZ = 'cubic-bezier(.3,.1,.1,1)', SO = 'cubic-bezier(.2,.7,.2,1)', T = 580;
  var tiny = function (u) { return u.replace('/assets/m/cars/', '/assets/t/cars/'); };
  var visible = function (x) { if (!x) return 0; var r = x.getBoundingClientRect(); return r.width > 20 && r.bottom > 90 && r.top < innerHeight - 40 && r.right > 20 && r.left < innerWidth - 20 ? r.width : 0; };
  var wait = function (ms) { return new Promise(function (z) { setTimeout(z, ms); }); };

  function photo(car, u) {
    var im = '<img src="' + u + '" width="800" height="800" alt="">';
    return car.ws ? '<span class="wsw" style="--wx:' + car.ws[0] + '%;--wy:' + car.ws[1] + '%">' + im + '<i class="wsm">VROQO</i></span>' : im;
  }

  function skeleton(car) {
    var name = car.b + ' ' + car.m, model = car.m.replace(/\s*\(.*\)/, ''), brandSlug = car.url.split('/')[2];
    var tick = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    var swap = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg>';
    return '<main><section class="pdp container"><nav class="crumbs"><a>Home</a><i>/</i><a>All cars</a><i>/</i><a>' + esc(car.b) + '</a><i>/</i><span>' + esc(model) + '</span></nav>' +
      '<div class="pdp-grid"><div class="gal"><div class="gal-main"><div class="gtrack"><div class="slide">' + (car.img ? photo(car, tiny(car.img)) : '') + '</div></div><span class="gcount" hidden></span></div><div class="gthumbs"></div></div>' +
      '<div class="pdp-info"><p class="kicker">' + esc(car.b) + ' · Frameless wiper ' + (car.single ? 'blade' : 'pair') + '</p><h1 class="h1-pdp">' + esc(name) + ' wiper blades</h1>' +
      '<div class="pdp-meta"><span class="fitpill">' + tick + 'Exact fit · ' + V.sizeTxt(car) + '</span><button type="button" class="linkbtn" tabindex="-1">' + swap + 'Wrong car? Change</button></div></div></div></section></main>';
  }

  V.warp = function (url, src) {
    var car = V.car(url), hd = $('.site-header'), an = $('.announce');
    if (window.__vgo) return;
    if (!car || !hd || !D.body.animate || !window.fetch || !window.Promise || V.RM) { location.href = url; return; }
    window.__vgo = 1;
    try { sessionStorage.setItem('vwarp', '1'); } catch (e) { }
    if (!car.img || !visible(src)) src = null;
    var t0 = performance.now(), run = [], fly = null;
    var add = function (el, k, o) { o.fill = 'both'; var a = el.animate(k, o); run.push(a); return a; };

    var o = D.createElement('div'); o.id = 'vgo'; o.setAttribute('aria-hidden', 'true');
    o.innerHTML = '<div class="vgo-in">' + (an ? an.outerHTML : '') + '</div>';
    var h2 = hd.cloneNode(true); h2.classList.remove('scrolled'); o.firstChild.appendChild(h2);
    o.firstChild.insertAdjacentHTML('beforeend', skeleton(car));
    D.body.appendChild(o); R.classList.add('v-go');

    var slide = $('.slide', o), slideImg = $('.slide img', o), to = slide.getBoundingClientRect();
    add(o, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    [].forEach.call(o.querySelectorAll('.crumbs,.pdp-info>*'), function (x, i) { add(x, [{ opacity: 0, transform: 'translate3d(0,12px,0)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 130 + i * 45, easing: SO }); });

    if (src) {
      var r = src.getBoundingClientRect(), w = Math.min(r.width, r.height), x = r.left + (r.width - w) / 2, y = r.top + (r.height - w) / 2, sc = w / to.width;
      fly = D.createElement('div'); fly.id = 'vfly';
      fly.style.cssText = 'left:' + to.left + 'px;top:' + to.top + 'px;width:' + to.width + 'px;height:' + to.height + 'px';
      fly.innerHTML = photo(car, tiny(car.img)); D.body.appendChild(fly);
      slide.style.visibility = 'hidden'; src.style.visibility = 'hidden';
      add(fly, [{ transform: 'translate3d(' + (x - to.left) + 'px,' + (y - to.top) + 'px,0) scale(' + sc + ')', borderRadius: '18px' }, { transform: 'translate3d(0,0,0) scale(1)', borderRadius: '30px' }], { duration: T, easing: EZ });
    } else if (slideImg) add(slide, [{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EZ });

    /* the sharp photo replaces the tiny one as soon as it has loaded */
    var sharp = new Promise(function (res) {
      if (!car.img) return res();
      var big = new Image(); big.onerror = res;
      big.onload = function () { (big.decode ? big.decode() : Promise.resolve()).catch(function () { }).then(function () { if (slideImg) slideImg.src = car.img; if (fly) $('img', fly).src = car.img; res(); }); };
      big.src = car.img;
    });

    /* the real page: its details fill in, and the browser then opens it from cache */
    var page = fetch(url, { credentials: 'same-origin' }).then(function (q) { return q.ok ? q.text() : ''; }).then(function (t) {
      if (!t) return;
      var d = new DOMParser().parseFromString(t, 'text/html'), th = d.querySelector('.pdp .gthumbs'), info = d.querySelector('.pdp .pdp-info'), cnt = d.querySelector('.pdp .gcount');
      if (!th || !info) return;
      var oth = $('.gthumbs', o), oinfo = $('.pdp-info', o), had = oinfo.children.length;
      oth.innerHTML = th.innerHTML;
      [].slice.call(info.children).slice(had).forEach(function (n) { oinfo.appendChild(D.importNode(n, true)); });
      if (cnt) { var oc = $('.gcount', o); oc.textContent = cnt.textContent; oc.hidden = false; }
      [oth, oinfo].forEach(function (z) { [].forEach.call(z.querySelectorAll('[id]'), function (q) { q.removeAttribute('id'); }); [].forEach.call(z.querySelectorAll('img'), function (q) { q.loading = 'eager'; }); });
      var st = Math.max(0, 230 - (performance.now() - t0));
      [oth].concat([].slice.call(oinfo.children, had)).forEach(function (x, i) { add(x, [{ opacity: 0, transform: 'translate3d(0,14px,0)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: st + i * 45, easing: SO }); });
    }).catch(function () { });

    var landed = wait(T + 30).then(function () { if (fly) { slide.style.visibility = ''; requestAnimationFrame(function () { requestAnimationFrame(function () { if (fly) fly.remove(); }); }); } });
    landed.then(function () { return Promise.race([Promise.all([page, sharp]).then(function () { return Promise.all(run.map(function (a) { return a.finished; })); }), wait(1100)]); })
      .then(function () { return wait(40); }).then(function () { location.href = url; });

    window.__vgoClear = function () {
      window.__vgo = 0; R.classList.remove('v-go'); o.remove(); if (fly) fly.remove(); if (src) src.style.visibility = '';
      run.forEach(function (a) { try { a.cancel(); } catch (e) { } });
    };
    setTimeout(function () { if (window.__vgo && D.visibilityState === 'visible') window.__vgoClear(); }, 12000);
  };

  /* coming back with the Back button: remove the copy */
  addEventListener('pageshow', function (e) { if (e.persisted && window.__vgoClear) window.__vgoClear(); });
  try { sessionStorage.removeItem('vwarp'); } catch (e) { }
  setTimeout(function () { R.classList.remove('v-arr'); }, 900);

  /* company chosen: fetch that company's tiny photos now, so the next tap is instant */
  V.warm = function (b) { V.CARS.forEach(function (c) { if (c.b === b && c.img) new Image().src = tiny(c.img); }); };

  /* links to car pages anywhere on the site use the smooth transition */
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    var h = a.getAttribute('href') || ''; if (!/^\/cars\/[^\/#]+\/[^\/#]+\/$/.test(h) || !V.car(h)) return;
    e.preventDefault(); var img = a.querySelector('img'); V.go(h, img);
  });
})(window.V);
/* ==== 16-hero-wipe.js ==== */
(function (V) {
  'use strict';
  /* ---------- hero wipe: the wiper sweeps the rain off the hero photo (css/20-home.css) ---------- */
  var R = V.R, rain = V.$('.hero-rain'), blade = V.$('.hero-blade');
  if (!rain || !blade || !R.classList.contains('v-wipe')) return;
  try { sessionStorage.setItem('vwiped', '1'); } catch (e) { }
  var box = rain.parentNode;
  function size() { var w = box.clientWidth, h = box.clientHeight; blade.style.setProperty('--wl', Math.ceil(Math.sqrt(w * w / 4 + h * h)) + 'px'); }
  size();
  rain.style.animation = blade.style.animation = 'none';           /* JS is here: it runs the show, not the CSS safety fade */
  var set = function (a) { rain.style.setProperty('--wa', a + 'deg'); blade.style.setProperty('--wa', a + 'deg'); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var DELAY = 650, DUR = 1500, t0 = null;
  function step(ts) {
    if (t0 === null) t0 = ts;
    var t = Math.min(1, Math.max(0, (ts - t0 - DELAY) / DUR));
    set(ease(t) * 183);
    if (t < 1) requestAnimationFrame(step);
    else { rain.classList.add('done'); blade.classList.add('done'); setTimeout(function () { R.classList.remove('v-wipe'); }, 600); }
  }
  set(0); requestAnimationFrame(step);
})(window.V);
/* ==== 20-header.js ==== */
(function (V) {
  'use strict';
  var D = V.D, R = V.R, CARS = V.CARS, MM = V.MM, RM = V.RM, $ = V.$, $$ = V.$$, esc = V.esc, short = V.short, sizeTxt = V.sizeTxt, amzBtn = V.amzBtn, remember = V.remember, go = V.go;
  /* ---------- 1. header shadow once the page scrolls ---------- */
  var hd = $('.site-header');
  if (hd) {
    /* page height is measured once (and again on load/resize), never inside the scroll handler */
    var max = 0, vh = 0, tick = 0, was = null, sp0 = null;
    var measure = function () { vh = innerHeight; max = D.documentElement.scrollHeight - vh; paint(); };
    var paint = function () {
      tick = 0; var y = scrollY, on = y > 8, sp = max > vh * 1.5 ? Math.min(1, y / max).toFixed(3) : '0';
      if (on !== was) { was = on; hd.classList.toggle('scrolled', on); }
      if (sp !== sp0) { sp0 = sp; hd.style.setProperty('--sp', sp); }
    };
    addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(paint); }, { passive: true });
    addEventListener('load', measure); addEventListener('resize', measure);
    if (window.ResizeObserver) new ResizeObserver(measure).observe(D.body);
    measure();
  }
  /* ---------- phone menu ---------- */
  var mb = $('.hd-menu'), mm = $('#mmenu');
  if (mb && mm) {
    var set = function (on) { mb.setAttribute('aria-expanded', on ? 'true' : 'false'); mm.hidden = !on; };
    mb.addEventListener('click', function () { set(mm.hidden); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mm.hidden) { set(false); mb.focus(); } });
    D.addEventListener('click', function (e) { if (!mm.hidden && !e.target.closest('.site-header')) set(false); });
    addEventListener('resize', function () { if (innerWidth > 899 && !mm.hidden) set(false); });
  }
})(window.V);
/* ==== 30-picker.js ==== */
(function (V) {
  'use strict';
  var D = V.D, R = V.R, CARS = V.CARS, MM = V.MM, RM = V.RM, $ = V.$, $$ = V.$$, esc = V.esc, short = V.short, sizeTxt = V.sizeTxt, amzBtn = V.amzBtn, remember = V.remember, go = V.go;
  /* ---------- 2. car picker (search + brand -> model) ---------- */
  (function () {
    var bg = D.createElement('div'); bg.className = 'sheet-bg';
    var sh = D.createElement('div'); sh.className = 'sheet'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', 'Choose your car');
    sh.innerHTML = '<div class="grab"></div><div class="sh"><h3>Choose your car</h3><button class="x" type="button" aria-label="Close">&times;</button></div><div class="search"><input type="search" placeholder="Type car name, e.g. Swift, Creta, Nexon" autocomplete="off" aria-label="Search car"></div><div class="body"></div>';
    D.body.appendChild(bg); D.body.appendChild(sh);
    var inp = $('input', sh), list = $('.body', sh), title = $('h3', sh), cur = null, opener = null;
    var brands = []; CARS.forEach(function (c) { if (brands.indexOf(c.b) < 0) brands.push(c.b); }); brands.sort();
    function opt(c, withBrand) { return '<button type="button" class="opt" data-i="' + CARS.indexOf(c) + '">' + esc((withBrand ? short(c.b) + ' ' : '') + c.m) + '<span>' + sizeTxt(c) + '</span></button>'; }
    function showBrands() { cur = null; title.textContent = 'Choose your car company'; list.innerHTML = brands.map(function (b) { var n = CARS.filter(function (c) { return c.b === b; }).length; return '<button type="button" class="opt" data-b="' + esc(b) + '">' + esc(b) + '<span>' + n + ' models &rsaquo;</span></button>'; }).join(''); }
    function showModels(b) { cur = b; title.textContent = b + ': choose model'; list.innerHTML = '<button type="button" class="back">&larr; All companies</button>' + CARS.filter(function (c) { return c.b === b; }).map(function (c) { return opt(c, false); }).join(''); list.scrollTop = 0; }
    /* forgiving search: exact text first, then typos ("swfit", "cretta"), joined words ("wagonr"), short names */
    function lev(a, b) {
      if (Math.abs(a.length - b.length) > 2) return 9;
      var d = [], i, j;
      for (i = 0; i <= a.length; i++) { d[i] = [i]; }
      for (j = 1; j <= b.length; j++) d[0][j] = j;
      for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
      return d[a.length][b.length];
    }
    function words(c) { return (c.b + ' ' + c.m).toLowerCase().replace(/maruti suzuki/, 'maruti suzuki maruti').split(/[^a-z0-9]+/).filter(Boolean); }
    function tokOk(t, ws) {
      return ws.some(function (w) {
        if (w.indexOf(t) === 0) return true;                       /* start of a word: "cre" -> creta */
        if (t.length < 4 || /\d/.test(t) || /\d/.test(w)) return false;   /* never guess model numbers: xuv700 is not xuv500 */
        var lim = t.length >= 7 ? 2 : 1;
        return lev(t, w.slice(0, Math.max(t.length, Math.min(w.length, t.length + 1)))) <= lim || lev(t, w) <= lim;
      });
    }
    function search(q) {
      q = q.trim().toLowerCase(); if (!q) { cur ? showModels(cur) : showBrands(); return; }
      /* names people actually type */
      q = (' ' + q + ' ').replace(/ swift dzire /, ' dzire ').replace(/ (xuv )?3xo /, ' xuv3xo ').replace(/ xuv 3 xo /, ' xuv3xo ')
        .replace(/ wagon ?r /, ' wagon r ').replace(/ s ?presso /, ' s presso ').replace(/ alto ?k ?10 /, ' alto k10 ').replace(/ nios /, ' grand i10 nios ').trim();
      var k = q.replace(/[^a-z0-9]/g, '');
      var r = CARS.filter(function (c) {
        var s = ' ' + (c.b + ' ' + c.m).toLowerCase().replace(/[^a-z0-9]+/g, ' '), ws = s.trim().split(' ');
        if (s.indexOf(' ' + q.replace(/[^a-z0-9]+/g, ' ').trim()) >= 0) return true;          /* typed text starts a word */
        for (var i = 0; i < ws.length; i++) { if (ws.slice(i).join('').indexOf(k) === 0) return true; }   /* joined words: wagonr, hondacity */
        return false;
      });
      var fuzzy = false;
      if (!r.length) {
        var toks = q.split(/[^a-z0-9]+/).filter(Boolean);
        r = CARS.filter(function (c) { var ws = words(c); return toks.length && toks.every(function (t) { return tokOk(t, ws); }); });
        fuzzy = r.length > 0;
      }
      title.textContent = r.length ? (fuzzy ? 'Did you mean' : r.length + ' match' + (r.length > 1 ? 'es' : '')) : 'No match';
      var wa = 'https://wa.me/919625775563?text=' + encodeURIComponent('Hi VROQO, what is the wiper size for my car: ' + inp.value.trim() + '?');
      list.innerHTML = r.length ? r.map(function (c) { return opt(c, true); }).join('')
        : '<div class="none"><p>We don’t have “' + esc(inp.value.trim()) + '” listed yet. Send us your car name and year on WhatsApp and we’ll tell you the exact size, usually within minutes.</p>'
          + '<a class="btn btn-wa" href="' + wa + '" target="_blank" rel="noopener">Ask on WhatsApp</a>'
          + '<button type="button" class="back none-back">Browse all car companies</button></div>';
    }
    /* phones: keep the sheet inside the visible area when the keyboard opens */
    var vv = window.visualViewport;
    function fit() { if (!R.classList.contains('open')) return; if (!vv || innerWidth > 879) { sh.style.height = sh.style.bottom = ''; return; } var full = R.clientHeight, kb = full - vv.height > 120; sh.style.bottom = Math.max(0, Math.round(full - vv.offsetTop - vv.height)) + 'px'; sh.style.height = Math.round(kb ? vv.height - 8 : vv.height * .88) + 'px'; }
    if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
    function open(brand, from) { opener = from || D.activeElement; R.classList.add('open'); fit(); inp.value = ''; brand ? showModels(brand) : showBrands(); setTimeout(function () { if (innerWidth > 879) inp.focus(); }, 200); }
    function close() { R.classList.remove('open'); inp.blur(); if (opener && opener.focus) opener.focus({ preventScroll: true }); }
    bg.onclick = close; $('.x', sh).onclick = close;
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && R.classList.contains('open')) close(); });
    inp.oninput = function () { search(inp.value); };
    list.onclick = function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.classList.contains('back')) { inp.value = ''; showBrands(); return; }
      if (t.dataset.b) { showModels(t.dataset.b); return; }
      if (t.dataset.i) { close(); go(CARS[+t.dataset.i].url); }
    };
    $$('[data-pick]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open(null, b); }); });
    $$('[data-brand]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open(b.dataset.brand, b); }); });
    window.vroqoPick = open;
  })();
})(window.V);
/* ==== 40-finder.js ==== */
(function (V) {
  'use strict';
  var D = V.D, R = V.R, CARS = V.CARS, MM = V.MM, RM = V.RM, $ = V.$, $$ = V.$$, esc = V.esc, short = V.short, sizeTxt = V.sizeTxt, amzBtn = V.amzBtn, remember = V.remember, go = V.go;
  /* ---------- 3. homepage finder ---------- */
  (function () {
    var tabs = $$('.finder-tabs button');
    tabs.forEach(function (t) {
      t.onclick = function () {
        tabs.forEach(function (x) { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', x === t); });
        $$('.finder .pane').forEach(function (p) { p.hidden = p.dataset.p !== t.dataset.t; });
      };
    });
    var sb = $('#s-brand'), sm = $('#s-model');
    if (sb) {
      var fill = function (b) { sm.innerHTML = '<option value="">Select</option>' + CARS.filter(function (c) { return c.b === b; }).map(function (c) { return '<option value="' + c.url + '">' + esc(c.m) + '</option>'; }).join(''); sm.disabled = !b; };
      sb.onchange = function () { fill(sb.value); states(); if (V.warm) V.warm(sb.value); if (sb.value) setTimeout(function () { try { sm.focus({ preventScroll: true }); if (sm.showPicker) sm.showPicker(); } catch (e) { } }, 60); };
      sm.onchange = function () { states(); if (sm.value) go(sm.value); };
      var reset = function () { sb.value = ''; fill(''); states(); recent(); };
      reset(); addEventListener('pageshow', function (e) { if (e.persisted) reset(); });
    }
    function recent() {
      var rv = $('#recent'); if (!rv) return;
      try {
        var u = localStorage.getItem('vroqo_car'), c = CARS.filter(function (x) { return x.url === u; })[0];
        if (!c) return;
        rv.innerHTML = '<a href="' + c.url + '">' + (c.img ? '<span class="bmi' + (c.plain ? ' pl' : '') + '"><img src="' + c.img + '" width="1600" height="1600" alt=""></span>' : '') + '<span class="rvt"><small>Recently viewed</small><b>' + esc(short(c.b) + ' ' + c.m) + '</b></span><i aria-hidden="true">&rsaquo;</i></a>';
        rv.hidden = false;
      } catch (e) { }
    }
    /* size tab: driver -> passenger -> Amazon */
    var zd = $('#z-d'), zp = $('#z-p'), zr = $('#z-res'), hint = zr ? zr.innerHTML : '', VSP = window.VSP || window.VSPALL || [];
    if (zd) {
      zd.value = '';
      zd.onchange = function () {
        var d = zd.value;
        zp.innerHTML = '<option value="">Select</option>' + VSP.filter(function (x) { return x[0] === d; }).sort(function (a, b) { return b[1] - a[1]; }).map(function (x) { return '<option value="' + x[1] + '">' + x[1] + '″</option>'; }).join('');
        zp.disabled = !d; zr.innerHTML = hint; states();
      };
      zp.onchange = function () {
        var m = VSP.filter(function (x) { return x[0] === zd.value && x[1] === zp.value; })[0]; states();
        if (!m) { zr.innerHTML = hint; return; }
        zr.innerHTML = '<div class="zcard"><div><b>' + zd.value + '″ + ' + zp.value + '″ pair</b><span>' + MM[zd.value] + ' mm + ' + MM[zp.value] + ' mm · Set of 2</span></div><div class="zp"><b>₹768</b><s>₹1,398</s></div></div>' + amzBtn(m[2], 'Buy on Amazon');
      };
    }
    /* numbered circles turn into ticks once chosen */
    function states() { $$('.sel').forEach(function (l) { var s = $('select', l); l.classList.toggle('done', !!s.value); l.classList.toggle('off', s.disabled); }); }
    $$('.sel select').forEach(function (s) { s.addEventListener('change', states); });
    states();
  })();
})(window.V);
/* ==== 41-finder-help.js ==== */
(function (V) {
  'use strict';
  /* rotating car examples inside the search field, so it reads as "type your car here" */
  var ex = document.querySelector('.fq-ex');
  if (ex && !V.RM) {
    var cars = ['Swift', 'Creta', 'Nexon', 'Baleno', 'City', 'Innova', 'Brezza', 'Venue', 'XUV300', 'Seltos'], k = 0;
    setInterval(function () {
      if (document.hidden) return;
      ex.classList.add('out');
      setTimeout(function () { k = (k + 1) % cars.length; ex.textContent = cars[k]; ex.classList.remove('out'); }, 260);
    }, 2200);
  }
  /* homepage: a "Find wipers for my car" pill appears once the finder is off screen,
     and hides again near the closing call-to-action and the footer */
  var pill = document.querySelector('.fpill'), finder = document.querySelector('.hero .finder');
  if (!pill || !finder || !('IntersectionObserver' in window)) return;
  var vis = {}, above = false;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      vis[e.target.dataset.fk] = e.isIntersecting;
      if (e.target === finder) above = e.boundingClientRect.bottom < 1;
    });
    document.documentElement.classList.toggle('finder-on', !!vis.f);
    pill.classList.toggle('show', above && !vis.f && !vis.c && !vis.t);
  });
  finder.dataset.fk = 'f'; io.observe(finder);
  var cta = document.querySelector('.cta'); if (cta) { cta.dataset.fk = 'c'; io.observe(cta); }
  var ft = document.querySelector('.site-footer'); if (ft) { ft.dataset.fk = 't'; io.observe(ft); }
})(window.V);
/* ==== 45-marquee.js ==== */
/* Moving strips (homepage brands and popular cars).
   Steady glide; eases to a stop under the mouse or keyboard focus; can be dragged or swiped and keeps
   its momentum; pauses while off screen. Without JavaScript the strip is simply scrollable. */
(function (V) {
  'use strict';
  if (V.RM || !V.D.body.animate) return;
  V.$$('.marquee').forEach(function (box) {
    var t = V.$('.marquee-t', box); if (!t) return;
    var n = t.children.length;
    [].slice.call(t.children).forEach(function (el) { var c = el.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.setAttribute('tabindex', '-1'); t.appendChild(c); });
    box.classList.add('js');
    var sp = +box.dataset.speed || 40, half, an, rate = 1, hover = false, drag = null, moved = 0, raf = 0, seen = true;
    function build() {
      var keep = an && half ? (an.currentTime % (half / sp * 1000)) / (half / sp * 1000) : 0;
      half = t.children[n].offsetLeft - t.children[0].offsetLeft; if (!half) return;
      var d = half / sp * 1000; if (an) an.cancel();
      an = t.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(' + -half + 'px,0,0)' }], { duration: d, iterations: Infinity, easing: 'linear' });
      an.currentTime = d * 500 + keep * d; an.playbackRate = drag ? 0 : rate; if (!seen) an.pause();
    }
    function ease() {
      cancelAnimationFrame(raf); var last = performance.now();
      raf = requestAnimationFrame(function f(now) {
        if (drag) return; var to = hover ? 0 : 1, k = 1 - Math.exp(-(now - last) / 170); last = now;
        rate += (to - rate) * k; if (Math.abs(to - rate) < .01) rate = to; an.playbackRate = rate; if (rate !== to) raf = requestAnimationFrame(f);
      });
    }
    build();
    var rz, w0 = innerWidth; addEventListener('resize', function () { if (innerWidth === w0) return; w0 = innerWidth; clearTimeout(rz); rz = setTimeout(build, 150); });
    addEventListener('load', build);
    box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; ease(); } });
    box.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !drag) { hover = false; ease(); } });
    box.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { hover = true; ease(); } });
    box.addEventListener('focusout', function () { hover = false; ease(); });
    box.addEventListener('pointerdown', function (e) { if (e.button) return; cancelAnimationFrame(raf); drag = { x: e.clientX, t0: an.currentTime, v: 0, lx: e.clientX, lt: e.timeStamp, on: false }; moved = 0; an.playbackRate = 0; });
    addEventListener('pointermove', function (e) {
      if (!drag) return; var dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx)); if (!drag.on && moved > 6) drag.on = true;
      if (drag.on) an.currentTime = drag.t0 - dx / sp * 1000;
      var dt = e.timeStamp - drag.lt; if (dt > 0) { drag.v = .7 * (e.clientX - drag.lx) / dt * 1000 + .3 * drag.v; drag.lx = e.clientX; drag.lt = e.timeStamp; }
    });
    function up(e) { if (!drag) return; var v = drag.on && e.timeStamp - drag.lt < 90 ? drag.v : 0; drag = null; hover = e.pointerType === 'mouse' && box.matches(':hover'); rate = Math.max(-40, Math.min(40, -v / sp)); ease(); }
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    box.addEventListener('click', function (e) { if (moved > 8) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; if (seen) an.play(); else an.pause(); }, { rootMargin: '120px' }).observe(box);
  });
})(window.V);
/* ==== 50-gallery.js ==== */
(function (V) {
  'use strict';
  var D = V.D, R = V.R, CARS = V.CARS, MM = V.MM, RM = V.RM, $ = V.$, $$ = V.$$, esc = V.esc, short = V.short, sizeTxt = V.sizeTxt, amzBtn = V.amzBtn, remember = V.remember, go = V.go;
  /* ---------- 4. product gallery ---------- */
  $$('.gal').forEach(function (g) {
    var t = $('.gtrack', g), th = $$('.gthumbs button', g), cnt = $('.gcount', g), prev = $('.gnav.prev', g), next = $('.gnav.next', g), n = th.length || t.children.length, i = 0;
    function to(k) { t.scrollTo({ left: k * t.clientWidth, behavior: RM ? 'auto' : 'smooth' }); }
    function upd() {
      i = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
      th.forEach(function (b, j) { b.classList.toggle('on', j === i); });
      if (cnt) cnt.textContent = (i + 1) + '/' + n;
      if (prev) prev.disabled = i <= 0; if (next) next.disabled = i >= n - 1;
      var a = th[i]; if (a && a.parentNode.scrollWidth > a.parentNode.clientWidth) a.parentNode.scrollTo({ left: a.offsetLeft - a.parentNode.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
    }
    th.forEach(function (b, k) { b.onclick = function () { to(k); }; });
    if (prev) prev.onclick = function () { to(Math.max(0, i - 1)); };
    if (next) next.onclick = function () { to(Math.min(n - 1, i + 1)); };
    var raf; t.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(upd); }, { passive: true });
    g.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') to(Math.min(n - 1, i + 1)); if (e.key === 'ArrowLeft') to(Math.max(0, i - 1)); });
    upd();
  });
})(window.V);
/* ==== 60-car-page.js ==== */
(function (V) {
  'use strict';
  var D = V.D, R = V.R, CARS = V.CARS, MM = V.MM, RM = V.RM, $ = V.$, $$ = V.$$, esc = V.esc, short = V.short, sizeTxt = V.sizeTxt, amzBtn = V.amzBtn, remember = V.remember, go = V.go;
  /* ---------- 5. car page: remember car, sticky buy bar ---------- */
  if (R.dataset.page === 'car') {
    if (CARS.some(function (x) { return x.url === location.pathname; })) remember(location.pathname);
    var bar = $('#buybar'), main = $('#buy-main');
    if (bar && main && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { bar.classList.toggle('show', !e.isIntersecting); }); }).observe(main);
    }
  }
})(window.V);
/* ==== 70-size.js ==== */
(function (V) {
  'use strict';
  var $ = V.$, $$ = V.$$, esc = V.esc, amzBtn = V.amzBtn, RM = V.RM;
  /* ---------- shop by size: pair · one blade · measure ---------- */
  var SP = window.VSB, SG = window.VSG || {}, MM = window.VMM || V.MM; if (!SP || !$('#zd')) return;
  var d = null, p = null, s = null, bar = $('#buybar'), out = $('#zout'), read = $('#zread');
  var PAIR = '₹768', PMRP = '₹1,398', SING = '₹558', SMRP = '₹699';
  var WA = 'https://wa.me/919625775563?text=';
  function find(a, b) { return SP.filter(function (x) { return x.d === a && x.p === b; })[0]; }
  function setUrl() {
    var q = new URLSearchParams();
    if (pane === 'pair') { if (d) q.set('d', d); if (p) q.set('p', p); }
    if (pane === 'single' && s) q.set('s', s);
    if (pane === 'measure') q.set('m', '1');
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  }
  function blade(id, inch) {
    var g = $('#' + id); g.style.setProperty('--L', inch ? (inch * 7.4).toFixed(1) : 0);
    $('text', g).textContent = inch ? inch + '″' : '';
    g.classList.toggle('set', !!inch);
  }
  /* desktop: results live in a sticky panel at the top of the right column */
  var side = $('#zside'), sideE = $('#zsidee'), outs = ['#zout', '#zsout', '#zmout'].map(function (x) { return $(x); }), wide = matchMedia('(min-width:900px)');
  var homes = outs.map(function (o) { return o && o.parentNode; }), nexts = outs.map(function (o) { return o && o.nextSibling; });
  function place() {
    outs.forEach(function (o, i) {
      if (!o) return;
      if (wide.matches && side) side.appendChild(o); else if (o.parentNode !== homes[i]) homes[i].insertBefore(o, nexts[i]);
    });
    sideRefresh();
  }
  function sideRefresh() {
    if (!side) return;
    var cur = { pair: outs[0], single: outs[1], measure: outs[2] }[pane];
    outs.forEach(function (o) { if (o && wide.matches) o.style.display = o === cur ? '' : 'none'; else if (o) o.style.display = ''; });
    sideE.hidden = !!(cur && cur.innerHTML.trim());
  }
  if (wide.addEventListener) wide.addEventListener('change', place);
  function buy(asin, label, sub) {
    sideRefresh();
    if (!bar) return;
    if (wide.matches) { bar.classList.remove('show'); return; }
    if (!asin) { bar.classList.remove('show'); return; }
    $('b', bar).textContent = label; $('span', bar).textContent = sub; $('a', bar).href = 'https://www.amazon.in/dp/' + asin; bar.classList.add('show');
  }
  function single(z, wide) {
    return '<div class="zsrow"><span><b>' + z + '″ single blade</b><small>' + MM[z] + ' mm · ' + SING + '</small></span>'
      + '<a class="btn btn-amz' + (wide ? ' btn-lg' : '') + '" href="https://www.amazon.in/dp/' + SG[z] + '" target="_blank" rel="noopener">Buy ' + z + '″ on Amazon</a></div>';
  }
  /* ---- pair ---- */
  function updPair() {
    $$('.zc', $('#zd')).forEach(function (b) { var on = b.dataset.d === d; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $$('.zc', $('#zp')).forEach(function (b) {
      var on = b.dataset.p === p; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
      b.classList.toggle('pk', !!(d && find(d, b.dataset.p)));
    });
    blade('zbd', d); blade('zbp', p);
    if (!d) { read.textContent = 'Pick the driver side first. It is usually the longer blade.'; out.innerHTML = ''; buy(null); return; }
    if (!p) { read.textContent = 'Driver side ' + d + '″ (' + MM[d] + ' mm). Now pick the passenger side.'; out.innerHTML = '<p class="zhint2">Sizes with a gold dot come as a ready pair for ' + d + '″.</p>'; buy(null); return; }
    read.textContent = d + '″ driver + ' + p + '″ passenger · ' + MM[d] + ' mm + ' + MM[p] + ' mm';
    var m = find(d, p), warn = +p > +d ? '<p class="zwarn">Your passenger side is longer than the driver side. That is unusual, so please measure again or ask us.</p>' : '';
    if (m) {
      var fits = m.c.length ? '<p class="zfits"><b>Fits</b> ' + m.c.map(function (c) { return '<a href="' + c[1] + '">' + esc(c[0]) + '</a>'; }).join(', ') + (m.n > m.c.length ? ' and ' + (m.n - m.c.length) + ' more' : '') + '</p>' : '';
      out.innerHTML = warn + '<div class="zcard"><img src="/assets/m/pair-set-2pc-main.webp" width="800" height="800" alt="VROQO ' + d + ' + ' + p + ' inch wiper pair" loading="lazy">'
        + '<div><b>' + d + '″ + ' + p + '″ wiper pair</b><span>Set of 2 · free windscreen cleaner tablets</span>'
        + '<div class="price"><b>' + PAIR + '</b><s>' + PMRP + '</s><em>45% off</em></div></div></div>' + fits + amzBtn(m.a, 'Buy this pair on Amazon');
      buy(m.a, d + '″ + ' + p + '″ wiper pair', PAIR + ' · 45% off');
    } else {
      out.innerHTML = warn + '<div class="znot"><p><b>' + d + '″ + ' + p + '″ isn’t a ready pair,</b> so buy the two blades singly (' + SING + ' each):</p>'
        + single(d) + single(p)
        + '<a class="zask" href="' + WA + encodeURIComponent('Hi VROQO, I need ' + d + '+' + p + ' inch wipers. Is that right for my car?') + '" target="_blank" rel="noopener">Not sure? Ask us on WhatsApp first</a></div>';
      buy(null);
    }
  }
  $('#zd').onclick = function (e) { var b = e.target.closest('.zc'); if (!b) return; d = b.dataset.d; if (p && !find(d, p) && +p > +d) p = null; updPair(); setUrl(); };
  $('#zp').onclick = function (e) { var b = e.target.closest('.zc'); if (!b) return; p = b.dataset.p; updPair(); setUrl(); if (innerWidth < 900 && d) setTimeout(function () { out.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); }, 80); };
  function pick(e) {
    var b = e.target.closest('[data-d][data-p]'); if (!b) return; d = b.dataset.d; p = b.dataset.p; show('pair'); updPair(); setUrl();
    $('.zvis').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  }
  var zpo = $('.zpops'); if (zpo) zpo.onclick = pick; $('.zalls').onclick = pick;
  /* ---- single ---- */
  function updSingle() {
    $$('.zc', $('#zs')).forEach(function (b) { var on = b.dataset.s === s; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    if (!s) { $('#zsout').innerHTML = '<p class="zhint2">Pick a length to see the blade.</p>'; buy(null); return; }
    $('#zsout').innerHTML = '<div class="zcard"><img src="/assets/m/vroqo-frameless-wiper-main.webp" width="800" height="800" alt="VROQO ' + s + ' inch frameless wiper blade" loading="lazy">'
      + '<div><b>' + s + '″ single blade</b><span>' + MM[s] + ' mm · 1 blade, connector fitted</span><div class="price"><b>' + SING + '</b><s>' + SMRP + '</s><em>20% off</em></div></div></div>' + amzBtn(SG[s], 'Buy on Amazon');
    buy(SG[s], s + '″ single wiper blade', SING + ' · 20% off');
  }
  $('#zs').onclick = function (e) { var b = e.target.closest('.zc'); if (!b) return; s = b.dataset.s; updSingle(); setUrl(); };
  /* ---- measure ---- */
  var unit = 'cm', STD = Object.keys(SG).map(Number).sort(function (a, b) { return a - b; });
  function nearest(v) {
    if (!(v > 0)) return null;
    var inch = unit === 'in' ? v : (unit === 'cm' ? v * 10 : v) / 25.4;
    if (inch < 12.5 || inch > 28) return { bad: true };
    var best = STD.reduce(function (a, b) { return Math.abs(b - inch) < Math.abs(a - inch) ? b : a; }), between = false;
    if (Math.abs(best - inch) > .6) { var lo = STD.filter(function (z) { return z <= inch; }).pop(); if (lo) { best = lo; between = true; } }
    return { z: String(best), between: between };
  }
  function updMeasure() {
    var a = nearest(parseFloat($('#zmd').value)), b = nearest(parseFloat($('#zmp').value)), o = $('#zmout');
    if (!a && !b) { o.innerHTML = ''; sideRefresh(); return; }
    if ((a && a.bad) || (b && b.bad)) { o.innerHTML = '<p class="zwarn">That number is outside car wiper sizes (14″ to 26″). Check the unit above.</p>'; sideRefresh(); return; }
    var line = function (lbl, r) { return r ? '<li><span>' + lbl + '</span><b>' + r.z + '″</b><small>' + MM[r.z] + ' mm' + (r.between ? ' · between two sizes, so take the shorter one' : '') + '</small></li>' : ''; };
    var act = a && b ? '<button type="button" class="btn btn-dark" data-go-pair>See the ' + a.z + '″ + ' + b.z + '″ pair</button>'
      : '<button type="button" class="btn btn-dark" data-go-single="' + (a || b).z + '">See the ' + (a || b).z + '″ blade</button>';
    o.innerHTML = '<ul class="zres2">' + line('Driver side', a) + line('Passenger side', b) + '</ul>' + act;
    sideRefresh();
    var gp = $('[data-go-pair]', o); if (gp) gp.onclick = function () { d = a.z; p = b.z; show('pair'); updPair(); setUrl(); };
    var gs = $('[data-go-single]', o); if (gs) gs.onclick = function () { s = gs.dataset.goSingle; show('single'); updSingle(); setUrl(); };
  }
  $$('.zunit button').forEach(function (b) { b.onclick = function () { unit = b.dataset.u; $$('.zunit button').forEach(function (x) { x.classList.toggle('on', x === b); }); $('#zmd').placeholder = { cm: 'e.g. 60', mm: 'e.g. 600', in: 'e.g. 24' }[unit]; $('#zmp').placeholder = { cm: 'e.g. 40', mm: 'e.g. 400', in: 'e.g. 16' }[unit]; updMeasure(); }; });
  $('#zmd').oninput = $('#zmp').oninput = updMeasure;
  /* ---- tabs ---- */
  var pane = 'pair';
  function show(z) {
    pane = z;
    $$('.ztabs button').forEach(function (b) { var on = b.dataset.z === z; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $$('.zpane').forEach(function (x) { x.hidden = x.dataset.zp !== z; });
    if (z === 'pair') updPair(); else if (z === 'single') updSingle(); else buy(null);
  }
  $$('.ztabs button').forEach(function (b) { b.onclick = function () { show(b.dataset.z); setUrl(); }; });
  /* deep links: /size/?d=24&p=18, /size/?s=22, /size/?m=1 */
  var q = new URLSearchParams(location.search), ok = function (z) { return z && MM[z] ? z : null; };
  if (ok(q.get('s'))) { s = q.get('s'); show('single'); }
  else if (q.get('m')) show('measure');
  else { d = ok(q.get('d')); p = d && ok(q.get('p')); show('pair'); }
  place();
})(window.V);
/* ==== 80-hotspots.js ==== */
(function (V) {
  'use strict';
  var D = V.D, R = V.R, CARS = V.CARS, MM = V.MM, RM = V.RM, $ = V.$, $$ = V.$$, esc = V.esc, short = V.short, sizeTxt = V.sizeTxt, amzBtn = V.amzBtn, remember = V.remember, go = V.go;
  /* ---------- 7. 'Inside the blade' hotspots ---------- */
  $$('.hsx').forEach(function (el) {
    var dots = $$('.hs-dot', el), cards = $$('.hs-card', el), pg = $$('.hs-pager i', el), n = dots.length, cur = -1, timer = null, user = false;
    function show(k) { cur = (k + n) % n;[dots, cards, pg].forEach(function (L) { L.forEach(function (x, j) { x.classList.toggle('on', j === cur); }); }); }
    function stop() { user = true; clearInterval(timer); }
    dots.forEach(function (d, k) { d.onclick = function () { stop(); show(k); }; });
    pg.forEach(function (d, k) { d.onclick = function () { stop(); show(k); }; });
    var sx = null, box = $('.hs-cards', el);
    box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { stop(); show(cur + (dx < 0 ? 1 : -1)); } sx = null; });
    show(0);
    if (!RM && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { clearInterval(timer); if (e.isIntersecting && !user) timer = setInterval(function () { show(cur + 1); }, 3200); }); }, { threshold: .4 }).observe(el);
  });
})(window.V);
/* ==== 85-seasons.js ==== */
/* 'Every season' tabs: move to the next season every few seconds while on screen.
   A gold line fills on the active tab. Pauses under the mouse; stops once the visitor picks a tab. */
(function (V) {
  'use strict';
  var DUR = 4500;
  V.$$('.wx').forEach(function (wx) {
    var radios = V.$$('input[type=radio]', wx); if (radios.length < 2 || V.RM) return;
    var timer = null, user = false, hover = false, seen = false;
    function cur() { for (var i = 0; i < radios.length; i++) if (radios[i].checked) return i; return 0; }
    function restartBar() { wx.classList.remove('run'); void wx.offsetWidth; wx.classList.add('run'); }
    function stop() { clearTimeout(timer); timer = null; wx.classList.remove('run'); }
    function next() { radios[(cur() + 1) % radios.length].checked = true; play(); }
    function play() { clearTimeout(timer); if (user || hover || !seen) { stop(); return; } restartBar(); timer = setTimeout(next, DUR); }
    wx.style.setProperty('--wxdur', DUR + 'ms');
    V.$$('.wx-tabs label', wx).forEach(function (l) { l.addEventListener('click', function () { user = true; stop(); }); });
    radios.forEach(function (r) { r.addEventListener('keydown', function () { user = true; stop(); }); });
    wx.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; stop(); } });
    wx.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; play(); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; play(); }, { threshold: .35 }).observe(wx);
  });
})(window.V);
/* ==== 90-reveal.js ==== */
(function (V) {
  'use strict';
  var D = V.D, R = V.R, CARS = V.CARS, MM = V.MM, RM = V.RM, $ = V.$, $$ = V.$$, esc = V.esc, short = V.short, sizeTxt = V.sizeTxt, amzBtn = V.amzBtn, remember = V.remember, go = V.go;
  /* ---------- 8. gentle reveal for sections below the fold ---------- */
  if (!RM && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('main .section, main .st, main .cta, main .brand-block, main .section-sm').forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); io.observe(el); } });
  }
})(window.V);
