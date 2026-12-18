/* VROQO site behaviour. Plain JS, no libraries. Each block is independent.
   Data from /assets/cars.js: window.CARS, window.VSPALL, window.VSG */
(function () {
  'use strict';
  var D = document, R = D.documentElement, CARS = window.CARS || [];
  var MM = { "12": 300, "14": 350, "16": 400, "17": 425, "18": 450, "19": 475, "20": 500, "21": 525, "22": 550, "24": 600, "26": 650 };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, el) { return (el || D).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || D).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); };
  var short = function (b) { return b.replace('Maruti Suzuki', 'Maruti'); };
  var sizeTxt = function (c) { return c.single ? c.d + '″ single blade' : c.d + '″ + ' + c.p + '″'; };
  var AMZ_SVG = '<svg class="amzi" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#232F3E"/><text x="20" y="25" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="22" fill="#fff">a</text><path d="M9 28.5c7 4.2 15.5 4.3 22 .6" fill="none" stroke="#FF9900" stroke-width="2.6" stroke-linecap="round"/><path d="M27.6 27.2l4 1.8-2.4 3.6" fill="none" stroke="#FF9900" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var GO_SVG = '<svg class="ic ic-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function amzBtn(asin, label) {
    return '<a class="btn btn-amz btn-lg" href="https://www.amazon.in/dp/' + asin + '" target="_blank" rel="noopener" aria-label="' + label + '">' + AMZ_SVG + '<span>' + label + '</span>' + GO_SVG + '</a>';
  }
  function remember(url) { try { localStorage.setItem('vroqo_car', url); } catch (e) { } }
  function go(url) { remember(url); location.href = url; }

  /* ---------- 1. header shadow once the page scrolls ---------- */
  var hd = $('.site-header');
  if (hd) { var onS = function () { hd.classList.toggle('scrolled', scrollY > 8); }; addEventListener('scroll', onS, { passive: true }); onS(); }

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
    function search(q) {
      q = q.trim().toLowerCase(); if (!q) { cur ? showModels(cur) : showBrands(); return; }
      var k = q.replace(/[^a-z0-9]/g, '');
      var r = CARS.filter(function (c) { var s = (c.b + ' ' + c.m).toLowerCase(); return s.indexOf(q) >= 0 || s.replace(/[^a-z0-9]/g, '').indexOf(k) >= 0; });
      title.textContent = r.length ? r.length + ' match' + (r.length > 1 ? 'es' : '') : 'No match';
      list.innerHTML = r.length ? r.map(function (c) { return opt(c, true); }).join('') : '<p class="none">We couldn’t find that car. Message us on WhatsApp with your car name and we’ll tell you the right size.</p>';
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
      if (t.classList.contains('back')) { showBrands(); return; }
      if (t.dataset.b) { showModels(t.dataset.b); return; }
      if (t.dataset.i) { close(); go(CARS[+t.dataset.i].url); }
    };
    $$('[data-pick]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open(null, b); }); });
    $$('[data-brand]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open(b.dataset.brand, b); }); });
    window.vroqoPick = open;
  })();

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
      sb.onchange = function () { fill(sb.value); states(); if (sb.value) setTimeout(function () { try { sm.focus({ preventScroll: true }); if (sm.showPicker) sm.showPicker(); } catch (e) { } }, 60); };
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

  /* ---------- 5. car page: remember car, sticky buy bar ---------- */
  if (R.dataset.page === 'car') {
    if (CARS.some(function (x) { return x.url === location.pathname; })) remember(location.pathname);
    var bar = $('#buybar'), main = $('#buy-main');
    if (bar && main && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { bar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0); }); }).observe(main);
    }
  }

  /* ---------- 6. shop-by-size page ---------- */
  (function () {
    var SP = window.VSB, cd = $('#cd'), cp = $('#cp'), pre = $('#spre'); if (!SP || !cd) return;
    var d = null, p = null, bar = $('#buybar');
    function upd() {
      $$('.schip', cp).forEach(function (b) { var ok = d && SP.some(function (x) { return x.d === d && x.p === b.dataset.p; }); b.disabled = !ok; if (!ok && p === b.dataset.p) p = null; b.classList.toggle('on', p === b.dataset.p); });
      $$('.schip', cd).forEach(function (b) { b.classList.toggle('on', d === b.dataset.d); });
      var m = SP.filter(function (x) { return x.d === d && x.p === p; })[0];
      if (!m) { pre.innerHTML = '<p class="sph">' + (d ? 'Now pick the passenger side size.' : 'Select both sizes to see your pair.') + '</p>'; if (bar) bar.classList.remove('show'); return; }
      var fits = m.c.length ? 'Fits: ' + m.c.join(', ') + (m.n > m.c.length ? ' + more' : '') : 'Check both lengths before ordering';
      pre.innerHTML = '<div class="spair"><img src="/assets/m/pair-set-2pc-main.jpg" width="800" height="800" alt="VROQO wiper pair"><div><b>' + d + '″ + ' + p + '″ pair</b><span>' + MM[d] + ' mm + ' + MM[p] + ' mm · Set of 2</span><span class="sfit">' + esc(fits) + '</span></div></div><div class="price"><b>₹768</b><s>₹1,398</s><em>45% off</em></div>' + amzBtn(m.a, 'Buy now on Amazon');
      if (bar) { $('b', bar).textContent = d + '″ + ' + p + '″ wiper pair'; $('span', bar).textContent = '₹768 · 45% off'; $('a', bar).href = 'https://www.amazon.in/dp/' + m.a; bar.classList.add('show'); }
    }
    cd.onclick = function (e) { var b = e.target.closest('.schip'); if (!b) return; d = b.dataset.d; p = null; upd(); };
    cp.onclick = function (e) { var b = e.target.closest('.schip'); if (!b || b.disabled) return; p = b.dataset.p; upd(); if (innerWidth < 900) setTimeout(function () { pre.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); }, 60); };
    upd();
  })();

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

  /* ---------- 8. gentle reveal for sections below the fold ---------- */
  if (!RM && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('main .section, main .st, main .cta, main .brand-block, main .section-sm').forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); io.observe(el); } });
  }
})();
