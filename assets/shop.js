/* VROQO direct checkout: cart, buy buttons, checkout, order confirmation, order tracking.
   Prices shown here are for display only: the server works out the real amount from its own catalogue. */
(function () {
  'use strict';
  var API = window.VSHOP_API, C = window.VSHOP || {}, BY_ASIN = {}, D = document, LS = window.localStorage;
  for (var k in C) { if (C[k].a && !BY_ASIN[C[k].a]) BY_ASIN[C[k].a] = k; }
  var MAXQ = 5, MAXL = 5, DELIV = window.VSHOP_DELIVERY || 'Free delivery', SIZE = window.VSHOP_SIZE || '';
  function $(s, r) { return (r || D).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function inr(p) { var r = p / 100; return '₹' + r.toLocaleString('en-IN', { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function load(key, def) { try { return JSON.parse(LS.getItem(key)) || def; } catch (e) { return def; } }
  function save(key, v) { try { LS.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function api(path, body) {
    return fetch(API + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {})
      .then(function (r) { return r.json().then(function (j) { j._status = r.status; return j; }); });
  }
  function px(name, data, opt) { try { if (window.fbq) window.fbq('track', name, data || {}, opt || {}); } catch (e) {} }

  /* ---------- where the visitor came from (sent with the order, so ads can be judged) ---------- */
  (function () {
    try {
      var q = new URLSearchParams(location.search), s = {};
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (n) { if (q.get(n)) s[n] = q.get(n).slice(0, 80); });
      if (q.get('fbclid')) s.click = 'meta'; else if (q.get('gclid') || q.get('gbraid') || q.get('wbraid')) s.click = 'google';
      if (s.click === 'meta') s.fbc = 'fb.1.' + Date.now() + '.' + q.get('fbclid');
      if (Object.keys(s).length) save('vq_src', { at: Date.now(), s: s });   /* the latest ad wins; kept 7 days, like Meta's own click window */
    } catch (e) {}
  })();
  function cookie(n) { var m = D.cookie.match('(?:^|; )' + n + '=([^;]*)'); return m ? decodeURIComponent(m[1]) : ''; }
  function source() {
    var r = load('vq_src', {}), s = r.s && Date.now() - r.at < 7 * 864e5 ? r.s : {};
    try { if (cookie('_fbp')) s.fbp = cookie('_fbp'); if (cookie('_fbc')) s.fbc = cookie('_fbc'); } catch (e) {}
    return s;
  }

  /* ---------- cart ---------- */
  function cart() { return load('vq_cart', []).filter(function (l) { return C[l.id] && l.qty >= 1; }).slice(0, MAXL); }
  function setCart(c) { save('vq_cart', c); badge(); }
  function count() { return cart().reduce(function (n, l) { return n + l.qty; }, 0); }
  function total(lines) { return lines.reduce(function (n, l) { return n + C[l.id].p * l.qty; }, 0); }
  function badge() {   /* the cart count in the header */
    var n = count();
    D.querySelectorAll('[data-cart-n]').forEach(function (b) { b.textContent = n; b.hidden = !n; });
  }
  /* line icons, the same drawings as vroqo/ui.py */
  function ic(d, cls) { return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var BAG = ic('<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
    TRUCK = ic('<path d="M2 7h12v9H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>'),
    BACK = ic('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>'),
    LOCK = ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    TICK = ic('<path d="M20 6 9 17l-5-5"/>'),
    WAI = '<svg class="ic ic-wa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-3.2-.7-2.7-1.1-4.4-3.8-4.5-4-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z"/></svg>';
  /* the three promises shown beside a pay or checkout button (same words as the car page) */
  function promises(atPay) {
    var rows = [[TRUCK, 'Free delivery.' + (window.VSHOP_DELIVERY ? ' ' + DELIV + '.' : '')]];
    if (SIZE) rows.push([BACK, SIZE + '.']);
    rows.push([LOCK, 'Secure payment by UPI or card.' + (atPay ? ' Payment is handled by Razorpay; we never see your card or UPI PIN.' : '')]);
    return '<ul class="assure">' + rows.map(function (r) { return '<li>' + r[0] + '<span>' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>';
  }
  function add(id) {
    if (!C[id]) return;
    var c = cart(), hit = c.filter(function (l) { return l.id === id; })[0];
    if (hit) hit.qty = Math.min(MAXQ, hit.qty + 1);
    else if (c.length >= MAXL) { toast('Your cart can hold ' + MAXL + ' different items.', '/cart/', 'View cart'); return; }
    else c.push({ id: id, qty: 1 });
    setCart(c);
    px('AddToCart', { content_ids: [id], content_type: 'product', value: C[id].p / 100, currency: 'INR' });
    toast('Added to cart', '/cart/', 'View cart');
  }
  var tEl, tTimer;
  function toast(msg, href, label) {
    if (!tEl) { tEl = D.createElement('div'); tEl.className = 'shop-toast'; tEl.setAttribute('role', 'status'); D.body.appendChild(tEl); }
    tEl.innerHTML = '<span>' + esc(msg) + '</span>' + (href ? '<a href="' + href + '">' + esc(label) + '</a>' : '');
    tEl.classList.add('show'); clearTimeout(tTimer); tTimer = setTimeout(function () { tEl.classList.remove('show'); }, 4200);
  }

  /* ---------- buy buttons ---------- */
  var ARROW = ic('<path d="M5 12h14M13 6l6 6-6 6"/>', 'ic ic-go');
  function ctaHtml(id, big) {
    return '<button type="button" class="btn btn-primary btn-buy' + (big ? ' btn-lg' : '') + '" data-buy="' + esc(id) + '"><span>Buy now · ' + inr(C[id].p) + '</span>' + ARROW + '</button>'
      + '<button type="button" class="btn btn-line btn-add' + (big ? ' btn-lg' : '') + '" data-add="' + esc(id) + '">' + BAG + '<span>Add to cart</span></button>';
  }
  /* Every Amazon button on the site gets a direct "Buy now" next to it; Amazon stays as the cash-on-delivery route. */
  function enhance() {
    D.querySelectorAll('a.btn-amz').forEach(function (a) {
      if (a.dataset.shop === 'done') return;
      var m = (a.getAttribute('href') || '').match(/\/dp\/([A-Z0-9]{10})/), id = m && BY_ASIN[m[1]];
      if (a.closest('.buybar')) {
        var b = a.parentNode.querySelector('.btn-buy');
        if (!id) { if (b) b.remove(); a.classList.remove('shop-hide'); return; }
        if (!b) { b = D.createElement('button'); b.type = 'button'; b.className = 'btn btn-primary btn-buy'; a.parentNode.insertBefore(b, a); }
        if (b.dataset.buy !== id) { b.dataset.buy = id; b.innerHTML = '<span>Buy now</span>' + ARROW; }
        a.classList.add('shop-hide');
        return;
      }
      var w = a.previousElementSibling && a.previousElementSibling.classList.contains('shop-cta') ? a.previousElementSibling : null;
      if (!id) { if (w) w.remove(); return; }
      if (!w) { w = D.createElement('div'); w.className = 'shop-cta'; a.parentNode.insertBefore(w, a); }
      if (w.dataset.id !== id) { w.dataset.id = id; w.innerHTML = ctaHtml(id, a.classList.contains('btn-lg')); }
      if (!a.classList.contains('btn-cod')) {
        a.classList.add('btn-cod');
        var s = a.querySelector('span'); if (s) s.textContent = 'Cash on delivery? Buy on Amazon'; else a.textContent = 'Cash on delivery? Buy on Amazon';
      }
    });
  }
  var eT;
  function watch() {
    enhance();
    new MutationObserver(function () { clearTimeout(eT); eT = setTimeout(enhance, 60); })
      .observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-buy],[data-add]');
    if (!b) return;
    ev.preventDefault();
    if (b.dataset.add) add(b.dataset.add);
    else if (C[b.dataset.buy]) location.href = '/checkout/?buy=' + encodeURIComponent(b.dataset.buy);
  });

  /* ---------- shared pieces ---------- */
  function thumb(img) { return img ? '<img src="' + esc(img) + '" width="72" height="72" alt="" loading="lazy">' : '<span class="sl-ph" aria-hidden="true"></span>'; }
  function lineHtml(l, edit) {
    var it = C[l.id];
    return '<li class="sl" data-id="' + esc(l.id) + '">' + thumb(it.img)
      + '<div class="sl-t"><a href="' + esc(it.u || '/') + '">' + esc(it.n) + '</a><span>' + esc(it.s) + '</span>' + (edit ? '' : '<span>Qty ' + l.qty + '</span>') + '</div>'
      + '<div class="sl-p"><b>' + inr(it.p * l.qty) + '</b>' + (it.m > it.p ? '<s>' + inr(it.m * l.qty) + '</s>' : '') + '</div>'
      + (edit ? '<div class="qty"><button type="button" data-q="-1" aria-label="One less"' + (l.qty <= 1 ? ' disabled' : '') + '>−</button><b aria-label="Quantity">' + l.qty + '</b>'
        + '<button type="button" data-q="1" aria-label="One more"' + (l.qty >= MAXQ ? ' disabled' : '') + '>+</button><button type="button" class="sl-x" data-q="0">Remove</button></div>' : '')
      + '</li>';
  }
  function totalsHtml(lines, cp) {
    var t = total(lines), off = cp ? cp.discount_paise : 0, n = lines.reduce(function (x, l) { return x + l.qty; }, 0),
      mrp = lines.reduce(function (x, l) { return x + (C[l.id].m || C[l.id].p) * l.qty; }, 0);
    return '<dl class="tot"><div><dt>' + (n === 1 ? '1 item' : n + ' items') + '</dt><dd>' + inr(t) + '</dd></div>'
      + (off ? '<div><dt>Coupon ' + esc(cp.coupon) + '</dt><dd class="ok">−' + inr(off) + '</dd></div>' : '')
      + '<div><dt>Free delivery' + (window.VSHOP_DELIVERY ? '<small>' + esc(DELIV) + '</small>' : '') + '</dt><dd class="ok">₹0</dd></div>'
      + '<div class="tot-g"><dt>Total<small>Inclusive of all taxes</small></dt><dd>' + inr(t - off) + '</dd></div></dl>'
      + (!off && mrp > t ? '<p class="tot-s">You save ' + inr(mrp - t) + ' on MRP</p>' : '');
  }
  function bindQty(root, lines, onChange) {
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-q]'); if (!b) return;
      var id = b.closest('.sl').dataset.id, l = lines.filter(function (x) { return x.id === id; })[0], d = +b.dataset.q;
      if (!l) return;
      if (d === 0) lines.splice(lines.indexOf(l), 1); else l.qty = Math.max(1, Math.min(MAXQ, l.qty + d));
      onChange();
    });
  }
  var WA = 'https://wa.me/' + (window.VSHOP_WA || '');
  function help() { return '<p class="shop-help"><a class="btn btn-line btn-wa" href="' + WA + '" target="_blank" rel="noopener">' + WAI + '<span>Need help? WhatsApp us</span></a></p>'; }

  /* ---------- cart page ---------- */
  function cartPage(root) {
    var lines = cart();
    function draw() {
      setCart(lines);
      if (!lines.length) {
        root.innerHTML = '<div class="shop-empty"><h1 class="h2">Your cart is empty</h1><p>Find the exact wiper size for your car.</p>'
          + '<div class="row-c"><a class="btn btn-primary" href="/cars/">Shop by car</a><a class="btn btn-line" href="/size/">Shop by size</a></div></div>';
        return;
      }
      root.innerHTML = '<h1 class="h2">Your cart</h1><div class="shop-grid"><ul class="sls">' + lines.map(function (l) { return lineHtml(l, true); }).join('') + '</ul>'
        + '<aside class="shop-side"><h2 class="shop-h">Order summary</h2>' + totalsHtml(lines)
        + '<a class="btn btn-primary btn-lg" href="/checkout/"><span>Checkout · ' + inr(total(lines)) + '</span>' + ARROW + '</a>' + promises() + '</aside></div>';
    }
    bindQty(root, lines, draw); draw();
  }

  /* ---------- checkout page ---------- */
  function checkoutPage(root) {
    var q = new URLSearchParams(location.search), buy = q.get('buy'), direct = !!(buy && C[buy]);
    var lines = direct ? [{ id: buy, qty: 1 }] : cart(), pending = null, busy = false, states = [], payOn = null, cp = null;
    function due() { return total(lines) - (cp ? cp.discount_paise : 0); }
    if (!lines.length) { location.replace('/cart/'); return; }
    var saved = load('vq_addr', {});
    /* a field: label above, the input, an optional hint, and a place for its error in words */
    function f(name, label, attrs, half, hint) {
      return '<div class="fld' + (half ? ' half' : '') + '" data-f="' + name + '"><label for="co-' + name + '">' + label + '</label>'
        + '<input id="co-' + name + '" name="' + name + '" value="' + esc(saved[name] || '') + '" aria-describedby="co-' + name + '-e" ' + attrs + '>'
        + (hint ? '<small>' + hint + '</small>' : '') + '<em id="co-' + name + '-e"></em></div>';
    }
    var OPT = ' <i>(optional)</i>';
    root.innerHTML = '<h1 class="h2">Checkout</h1><div class="shop-grid"><form class="co" novalidate>'
      + '<fieldset><legend>Contact</legend>'
      + f('name', 'Full name', 'type="text" autocomplete="name" autocapitalize="words" maxlength="60" required')
      + f('phone', 'Mobile number', 'type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="14" placeholder="10-digit mobile" required', false, 'Only for delivery updates and courier calls. No spam.')
      + f('email', 'Email' + OPT, 'type="email" inputmode="email" autocomplete="email" autocapitalize="off" maxlength="120"')
      + '</fieldset><fieldset><legend>Delivery address</legend>'
      + f('pincode', 'PIN code', 'type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="postal-code" maxlength="6" placeholder="6 digits" required')
      + f('addr1', 'House / flat number, building, street', 'type="text" autocomplete="address-line1" maxlength="120" required')
      + f('addr2', 'Area, colony, landmark' + OPT, 'type="text" autocomplete="address-line2" maxlength="120"')
      + f('city', 'City', 'type="text" autocomplete="address-level2" maxlength="60" required', true)
      + '<div class="fld half" data-f="state"><label for="co-state">State</label><select id="co-state" name="state" autocomplete="address-level1" aria-describedby="co-state-e" required><option value="">Choose state</option></select><em id="co-state-e"></em></div>'
      + '</fieldset><p class="co-err" role="alert" hidden></p>'
      + '<p class="co-due"><span>Total to pay<small>Free delivery · inclusive of all taxes</small></span><b></b></p>'
      + '<button type="submit" class="btn btn-primary btn-buy btn-lg co-pay">' + LOCK + '<span>Pay securely</span></button>'
      + promises(true)
      + '<p class="co-cod">Want cash on delivery? <a class="co-amz" href="#" target="_blank" rel="noopener">Order on Amazon instead</a></p>' + help()
      + '</form><aside class="shop-side"><h2 class="shop-h">Your order</h2><ul class="sls sls-s"></ul><div class="co-tot"></div>'
      + '<details class="cpn-d"><summary>Have a coupon code?</summary><form class="cpn" novalidate><input name="code" placeholder="Coupon code" autocapitalize="characters" autocomplete="off" maxlength="20" aria-label="Coupon code"><button class="btn btn-line" type="submit">Apply</button><p class="cpn-m" role="status"></p></form></details>'
      + (direct ? '' : '<a class="linkbtn" href="/cart/">Edit cart</a>') + '</aside></div>';
    var form = $('form', root), err = $('.co-err', root), pay = $('.co-pay', root), list = $('.sls', root);
    function drawSide() {
      if (!lines.length) { location.replace(direct ? '/' : '/cart/'); return; }
      list.innerHTML = lines.map(function (l) { return lineHtml(l, direct); }).join('');
      $('.co-tot', root).innerHTML = totalsHtml(lines, cp);
      $('span', pay).textContent = 'Pay ' + inr(due()) + ' securely'; $('.co-due b', root).textContent = inr(due());
      var one = lines.length === 1 && C[lines[0].id].a;
      $('.co-amz', root).href = one ? 'https://www.amazon.in/dp/' + one : (window.VSHOP_STORE || 'https://www.amazon.in');
      pending = null;
    }
    var cpn = $('.cpn', root), cpnM = $('.cpn-m', root);
    function applyCoupon(code) {
      if (!code) { cp = null; cpnM.textContent = ''; drawSide(); return; }
      api('/v1/coupon', { coupon: code, items: lines.map(function (l) { return { id: l.id, qty: l.qty }; }) }).then(function (r) {
        if (r.ok) { cp = r; cpnM.className = 'cpn-m ok'; cpnM.textContent = r.coupon + ' applied: you save ' + inr(r.discount_paise); }
        else { cp = null; cpnM.className = 'cpn-m bad'; cpnM.textContent = r.message || 'This coupon code is not valid.'; }
        drawSide();
      }).catch(function () { cpnM.className = 'cpn-m bad'; cpnM.textContent = 'Could not check the coupon. Try again.'; });
    }
    cpn.addEventListener('submit', function (ev) { ev.preventDefault(); applyCoupon(cpn.code.value.trim()); });
    if (direct) bindQty(root, lines, function () { if (cp && lines.length) applyCoupon(cp.coupon); else drawSide(); });
    drawSide();
    px('InitiateCheckout', { content_ids: lines.map(function (l) { return l.id; }), content_type: 'product', value: total(lines) / 100, currency: 'INR', num_items: lines.length });
    try { if (window.gtag && window.VSHOP_GADSC) window.gtag('event', 'conversion', { send_to: window.VSHOP_GADSC, value: total(lines) / 100, currency: 'INR' }); } catch (e) {}

    var FIELDS = ['name', 'phone', 'email', 'pincode', 'addr1', 'city', 'state'];
    var RULES = {   /* the same rules and words as the shop service (shop/app.py) */
      name: function (v) { return v.length < 2 || !/[^\W\d_]|[^\x00-\x7F]/.test(v) ? 'Enter your full name' : ''; },
      phone: function (v) { var d = v.replace(/\D/g, ''); if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2); else if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1); return /^[6-9]\d{9}$/.test(d) ? '' : 'Enter a valid 10-digit mobile number'; },
      email: function (v) { return v && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v) ? 'Enter a valid email address, or leave it empty' : ''; },
      pincode: function (v) { return /^[1-9]\d{5}$/.test(v.replace(/\D/g, '')) ? '' : 'Enter a valid 6-digit PIN code'; },
      addr1: function (v) { return v.length < 5 ? 'Enter your house number and street' : ''; },
      city: function (v) { return v.length < 2 ? 'Enter your city' : ''; },
      state: function (v) { return v ? '' : 'Choose your state'; }
    };
    function mark(name, msg) {
      var el = $('[data-f="' + name + '"]', root); if (!el) return;
      el.classList.toggle('bad', !!msg); $('em', el).textContent = msg || '';
      var i = $('input,select', el); if (msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid');
    }
    function show(name) { var el = $('[data-f="' + name + '"]', root); $('input,select', el).focus({ preventScroll: true }); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    function check() {
      var bad = FIELDS.filter(function (n) { var m = RULES[n](form[n].value.trim()); mark(n, m); return m; });
      if (bad.length) { err.textContent = bad.length === 1 ? 'Please correct the detail marked in red above.' : 'Please correct the ' + bad.length + ' details marked in red above.'; err.hidden = false; show(bad[0]); }
      return !bad.length;
    }
    FIELDS.forEach(function (n) {   /* a marked field clears as soon as it is put right */
      var h = function () { if ($('[data-f="' + n + '"]', root).classList.contains('bad') && !RULES[n](form[n].value.trim())) { mark(n, ''); if (!$('.fld.bad', root)) err.hidden = true; } };
      form[n].addEventListener('input', h); form[n].addEventListener('change', h);
    });
    function fail(field, msg) {
      FIELDS.forEach(function (n) { mark(n, ''); });
      if (field === 'coupon') { cp = null; cpnM.className = 'cpn-m bad'; cpnM.textContent = msg; drawSide(); cpn.parentNode.open = true; cpn.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      if (field && $('[data-f="' + field + '"]', root)) { mark(field, msg); show(field); err.hidden = true; }
      else { err.textContent = msg; err.hidden = !msg; }
    }
    function payOff(msg) {
      pay.disabled = true; $('span', pay).textContent = 'Online payment unavailable';
      err.innerHTML = esc(msg) + ' <a href="' + $('.co-amz', root).href + '" target="_blank" rel="noopener">Order on Amazon</a> or <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp us</a>.'; err.hidden = false;
    }
    api('/v1/config').then(function (c) {
      states = c.states || []; payOn = !!c.payments;
      var sel = form.state; states.forEach(function (s) { var o = D.createElement('option'); o.textContent = s; sel.appendChild(o); });
      if (saved.state) sel.value = saved.state;
      if (!payOn) payOff('Online payment is not open yet.');
    }).catch(function () { payOff('We could not reach the payment service. Check your internet and reload.'); });

    form.pincode.addEventListener('input', function () {
      var v = form.pincode.value.replace(/\D/g, ''); form.pincode.value = v;
      if (v.length !== 6) return;
      api('/v1/pincode/' + v).then(function (r) {
        if (r.ok && form.pincode.value === v) { form.city.value = r.city; form.state.value = r.state; mark('city', ''); mark('state', ''); }
      }).catch(function () {});
    });
    form.phone.addEventListener('input', function () { form.phone.value = form.phone.value.replace(/[^\d+ ]/g, ''); });

    function body() {
      var g = function (n) { return form[n].value.trim(); };
      return { items: lines.map(function (l) { return { id: l.id, qty: l.qty }; }),
        customer: { name: g('name'), phone: g('phone'), email: g('email') },
        address: { pincode: g('pincode'), city: g('city'), addr1: g('addr1'), addr2: g('addr2'), landmark: '', state: g('state') }, source: source(), coupon: cp ? cp.coupon : '' };
    }
    function lock(on, label) { busy = on; pay.disabled = on; pay.classList.toggle('wait', on); if (label) $('span', pay).textContent = label; else $('span', pay).textContent = 'Pay ' + inr(due()) + ' securely'; }
    function done(o) { location.href = '/order/?no=' + encodeURIComponent(o.order_no) + '&t=' + encodeURIComponent(o.token) + (direct ? '' : '&c=1'); }
    function open(o) {
      if (!window.Razorpay) { lock(false); fail(null, 'The payment window did not load. Check your internet, reload the page and try again.'); return; }
      var paid = false, rz = new window.Razorpay({
        key: o.key_id, order_id: o.rzp_order_id, amount: o.amount_paise, currency: 'INR', name: 'VROQO', description: 'Order ' + o.order_no,
        image: location.origin + '/assets/favicon-192.png', prefill: o.prefill, notes: { order_no: o.order_no }, theme: { color: '#0B5D3F' },
        retry: { enabled: true, max_count: 3 },
        handler: function (r) {
          paid = true; lock(true, 'Confirming payment…');
          api('/v1/verify', { order_no: o.order_no, token: o.token, razorpay_payment_id: r.razorpay_payment_id, razorpay_order_id: r.razorpay_order_id, razorpay_signature: r.razorpay_signature })
            .then(function () { done(o); }, function () { done(o); });   // the order page re-checks with the server either way
        },
        modal: { confirm_close: true, ondismiss: function () {
          if (paid) return;
          lock(true, 'Checking payment…');   // a UPI payment can finish after the window is closed
          setTimeout(function () {
            api('/v1/order?no=' + encodeURIComponent(o.order_no) + '&t=' + encodeURIComponent(o.token)).then(function (s) {
              if (s.paid) done(o); else { lock(false); fail(null, 'Payment was not completed. Nothing has been charged. You can try again.'); }
            }, function () { lock(false); });
          }, 2500);
        } }
      });
      rz.open();
    }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (busy || payOn === false) return;
      var b = body(), key = JSON.stringify([b.items, b.customer, b.address, b.coupon]);
      fail(null, '');
      if (!check()) return;
      if (pending && pending.key === key) { open(pending.o); return; }
      lock(true, 'Please wait…');
      api('/v1/checkout', b).then(function (o) {
        if (!o.ok) { lock(false); fail(o.field, o.message || 'Something went wrong. Please try again.'); return; }
        save('vq_addr', { phone: b.customer.phone, name: b.customer.name, email: b.customer.email, pincode: b.address.pincode, city: b.address.city,
          addr1: b.address.addr1, addr2: b.address.addr2, state: b.address.state });
        var mine = load('vq_orders', []); mine.unshift({ no: o.order_no, t: o.token, at: Date.now() }); save('vq_orders', mine.slice(0, 10));
        px('AddPaymentInfo', { content_ids: b.items.map(function (l) { return l.id; }), content_type: 'product', value: o.amount, currency: 'INR' });
        pending = { key: key, o: o }; lock(false); open(o);
      }).catch(function () { lock(false); fail(null, 'We could not reach the payment service. Nothing has been charged. Check your internet and try again.'); });
    });
  }

  /* ---------- order status (thank-you page and tracking share this) ---------- */
  var STEPS = [['paid', 'Order confirmed'], ['packed', 'Packed'], ['shipped', 'Shipped'], ['delivered', 'Delivered']];
  function when(s) { try { return new Date(s).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } }
  function statusHtml(o) {
    var at = { paid: 0, packed: 1, shipped: 2, delivered: 3 }[o.status], h = '';
    if (at != null) {
      h += '<ol class="steps">' + STEPS.map(function (s, i) {
        var t = i === 0 ? o.paid_at : i === 2 ? o.shipped_at : i === 3 ? o.delivered_at : null;
        return '<li class="' + (i <= at ? 'on' : '') + '"' + (i === at ? ' aria-current="step"' : '') + '><i></i><b>' + s[1] + '</b>' + (t && i <= at ? '<span>' + esc(when(t)) + '</span>' : '') + '</li>';
      }).join('') + '</ol>';
      if (o.tracking_no) {
        var safe = o.tracking_url && /^https:\/\//.test(o.tracking_url);
        h += '<p class="trk">' + esc(o.courier) + ' · tracking number <b>' + esc(o.tracking_no) + '</b>' + (safe ? ' · <a href="' + esc(o.tracking_url) + '" target="_blank" rel="noopener nofollow">Track parcel</a>' : '') + '</p>';
      } else if (at < 2) {
        h += '<div class="next"><h2 class="shop-h">What happens next</h2><ol>' + (at < 1 ? '<li>We pack your order.</li>' : '')
          + '<li>The tracking number will appear here once the courier picks up your parcel.</li><li>' + esc(DELIV) + '.</li></ol></div>';
      }
      if (at === 3 && SIZE) h += '<p class="trk">' + esc(SIZE) + '.</p>';
    } else if (o.status === 'cancelled' || o.status === 'refunded') {
      h += '<p class="trk">This order was ' + (o.status === 'refunded' ? 'refunded' : 'cancelled') + '. ' + (o.refund_status === 'processed'
        ? 'Refund of ' + inr(Math.round(o.refund * 100)) + ' has been sent to your original payment method.' : 'Your refund has been started; banks usually take 5–7 working days.') + '</p>';
    }
    h += '<ul class="sls sls-s">' + o.items.map(function (i) {
      return '<li class="sl">' + thumb(i.img) + '<div class="sl-t"><b>' + esc(i.name) + '</b><span>' + esc(i.sizes || '') + '</span><span>Qty ' + i.qty + '</span></div>'
        + '<div class="sl-p"><b>' + inr(Math.round(i.price * i.qty * 100)) + '</b></div></li>';
    }).join('') + '</ul><dl class="tot">' + (o.discount_paise ? '<div><dt>Coupon ' + esc(o.coupon) + '</dt><dd class="ok">−' + inr(o.discount_paise) + '</dd></div>' : '')
      + '<div><dt>Free delivery</dt><dd class="ok">₹0</dd></div>'
      + '<div class="tot-g"><dt>Total paid<small>Inclusive of all taxes</small></dt><dd>' + inr(o.amount_paise) + '</dd></div></dl>'
      + '<p class="trk">Delivering to ' + esc(o.city) + ', ' + esc(o.state) + ' ' + esc(o.pincode) + '</p>';
    return h;
  }

  function orderPage(root) {
    var q = new URLSearchParams(location.search), no = q.get('no'), t = q.get('t'), tries = 0;
    if (!no || !t) { location.replace('/track/'); return; }
    var url = '/v1/order?no=' + encodeURIComponent(no) + '&t=' + encodeURIComponent(t);
    function draw(o) {
      if (o.paid) {
        if (q.get('c')) setCart([]);
        /* a sale is reported once, never for the owner's test orders, and not when an old order link is opened again */
        if (!o.test && Date.now() - new Date(o.paid_at) < 864e5 && !LS.getItem('vq_px_' + o.order_no)) {
          try { LS.setItem('vq_px_' + o.order_no, '1'); } catch (e) {}
          px('Purchase', { value: o.amount, currency: 'INR', content_type: 'product', content_ids: o.items.map(function (i) { return i.id; }), num_items: o.items.length }, { eventID: o.order_no });
          try { if (window.gtag) { window.gtag('event', 'purchase', { transaction_id: o.order_no, value: o.amount, currency: 'INR' });
            if (window.VSHOP_GADS) window.gtag('event', 'conversion', { send_to: window.VSHOP_GADS, value: o.amount, currency: 'INR', transaction_id: o.order_no }); } } catch (e) {}
        }
        root.innerHTML = '<div class="shop-done"><p class="done-ok">' + TICK + '<span>Thank you, ' + esc(o.first_name) + '. Payment received.</span></p><h1 class="h2">Your order is confirmed</h1>'
          + '<p class="ono">Order number <b>' + esc(o.order_no) + '</b></p><p>Save this number or take a screenshot. You can check your order any time on the <a href="/track/">Track order</a> page with your mobile number and this number. If you lose it, your mobile number and delivery PIN code also work.</p>'
          + statusHtml(o) + '<div class="shop-acts"><a class="btn btn-line btn-wa" href="' + WA + '" target="_blank" rel="noopener">' + WAI + '<span>Need help? WhatsApp us</span></a><a class="btn btn-line" href="/">Continue shopping</a></div></div>';
        return true;
      }
      if (o.status === 'cancelled' || o.status === 'refunded' || o.status === 'expired') {
        root.innerHTML = '<div class="shop-done"><h1 class="h2">Order ' + esc(o.order_no) + '</h1>' + (o.status === 'expired' ? '<p class="trk">No payment was received for this order, so it was closed. Nothing was charged.</p>' : statusHtml(o))
          + '<div class="shop-acts"><a class="btn btn-line btn-wa" href="' + WA + '" target="_blank" rel="noopener">' + WAI + '<span>Need help? WhatsApp us</span></a><a class="btn btn-line" href="/">Continue shopping</a></div></div>';
        return true;
      }
      return false;
    }
    function waitView(last) {
      root.innerHTML = last
        ? '<div class="shop-done"><h1 class="h2">We have not received your payment</h1><p>Order ' + esc(no) + ' is not confirmed. If money left your account, it will be confirmed here automatically, or your bank will return it within 5–7 working days. Please do not pay twice for the same order before checking with us.</p>'
          + '<div class="shop-acts"><a class="btn btn-primary" href="/cart/">Try again</a><a class="btn btn-line btn-wa" href="' + WA + '" target="_blank" rel="noopener">' + WAI + '<span>WhatsApp us</span></a></div></div>'
        : '<div class="shop-done"><div class="spin" aria-hidden="true"></div><h1 class="h2">Confirming your payment…</h1><p>Please keep this page open. This usually takes a few seconds.</p></div>';
    }
    function poll() {
      api(url).then(function (o) {
        if (o._status === 404) { root.innerHTML = '<div class="shop-done"><h1 class="h2">Order not found</h1><p>Check the link, or use the <a href="/track/">Track order</a> page.</p>' + help() + '</div>'; return; }
        if (draw(o)) return;
        if (++tries > 30) { waitView(true); setTimeout(poll, 30000); return; }
        setTimeout(poll, tries < 10 ? 3000 : 6000);
      }).catch(function () { if (++tries > 30) waitView(true); setTimeout(poll, 8000); });
    }
    waitView(false); poll();
  }

  function trackPage(root) {
    var mine = load('vq_orders', []);
    root.innerHTML = '<div class="shop-done"><h1 class="h2">Track your order</h1><p>Enter the mobile number you ordered with, and your order number. <b>Forgot the order number?</b> Enter your delivery PIN code instead.</p>'
      + '<form class="co trk-f" novalidate><div class="fld"><label for="tk-phone">Mobile number</label><input id="tk-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="14" placeholder="10-digit mobile" required></div>'
      + '<div class="fld"><label for="tk-no">Order number or PIN code</label><input id="tk-no" name="no" type="text" autocapitalize="characters" autocomplete="off" maxlength="14" placeholder="VQ5551 or 110041" required></div>'
      + '<p class="co-err" role="alert" hidden></p><button class="btn btn-primary" type="submit">Track order</button></form><div class="trk-out" aria-live="polite"></div>'
      + (mine.length ? '<h2 class="shop-h">Orders placed on this device</h2><ul class="mine">' + mine.map(function (m) {
        return '<li><a href="/order/?no=' + encodeURIComponent(m.no) + '&t=' + encodeURIComponent(m.t) + '">' + esc(m.no) + '</a><span>' + esc(when(m.at)) + '</span></li>'; }).join('') + '</ul>' : '')
      + '<p class="shop-help">Ordered on Amazon? Track it in your Amazon app under Your Orders.</p>' + help() + '</div>';
    var form = $('form', root), err = $('.co-err', root), out = $('.trk-out', root);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault(); err.hidden = true; out.innerHTML = '';
      api('/v1/track', { order_no: form.no.value, phone: form.phone.value }).then(function (o) {
        if (!o.ok) { err.textContent = o.message || 'Order not found.'; err.hidden = false; return; }
        var list = o.orders && o.orders.length ? o.orders : [o];
        out.innerHTML = (list.length > 1 ? '<p class="trk-n">We found ' + list.length + ' orders, newest first.</p>' : '') + list.map(function (x) {
          return '<div class="trk-one"><p class="ono">Order <b>' + esc(x.order_no) + '</b></p>' + statusHtml(x) + '</div>'; }).join('');
      }).catch(function () { err.textContent = 'We could not reach the server. Check your internet and try again.'; err.hidden = false; });
    });
  }

  function start() {
    badge(); watch();
    var cta = $('.shop-cta[data-id]'), it = cta && C[cta.dataset.id];   /* a car page: tell Meta which wipers were looked at */
    if (it) px('ViewContent', { content_ids: [cta.dataset.id], content_name: it.n, content_type: 'product', value: it.p / 100, currency: 'INR' });
    var root = $('#shop-root'), mode = D.documentElement.dataset.page;
    if (!root) return;
    ({ cart: cartPage, checkout: checkoutPage, order: orderPage, track: trackPage }[mode] || function () {})(root);
  }
  window.addEventListener('storage', badge);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
