/* jonb.js: het gedeelde stukje van jonb.be dat in elk spel zit.
   - TV-menu dat je met de afstandsbediening bedient (▲ ▼ kiezen, OK bevestigen, terug sluiten)
   - "Terug naar het menu" (jonb.be)
   - dezelfde overgang tussen het menu en een spel
   - één keer scannen: telefoons volgen de TV van spel naar spel (JONB.tv / JONB.phone)
   - één profiel (naam, poppetje, kleur) voor alle spellen (JONB.profile)

   Dit bestand staat als kopie in elk spel, zodat een spel ook los blijft werken.
   Het doet niets tot het spel JONB.init(...) aanroept. */
(function () {
  'use strict';
  if (window.JONB) return;

  var HOME = '/';
  var LOOK = {
    music: { name: 'Music', bg: 'radial-gradient(120% 100% at 25% 15%,#ff62ad 0%,#ff3d9a 30%,#b3125f 62%,#3a0b45 100%)' },
    quiz: { name: 'Quiz', bg: 'radial-gradient(120% 100% at 70% 15%,#7a68ff 0%,#3b2fb8 45%,#17133a 100%)' },
    escape: { name: 'Escape', bg: 'radial-gradient(120% 100% at 60% 20%,#2ff3c0 0%,#0f9d86 34%,#0b4a52 68%,#06141a 100%)' },
    home: { name: 'jonb<b>.</b>be', bg: 'radial-gradient(90% 90% at 50% 40%,#2a1650 0%,#0d0b1f 70%)' }
  };
  var FONT = "'Bricolage Grotesque','Rubik',system-ui,-apple-system,'Segoe UI',sans-serif";
  var CSS = [
    '.jb-cur{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;color:#fff8ec;font:800 clamp(3rem,13vw,13rem)/.9 ' + FONT + ';letter-spacing:-.05em;transition:transform .55s cubic-bezier(.7,0,.2,1)}',
    '.jb-cur b{color:#ff4f8b}',
    '.jb-cur.up{transform:translateY(-101%)}',
    '.jb-cur.down{transform:translateY(-101%)}',
    '.jb-cur.down.in{transform:none}',
    '.jb-ov{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;background:rgba(9,7,22,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font:500 clamp(15px,1.45vw,44px)/1.3 ' + FONT + ';color:#fff8ec;animation:jb-fade .18s ease both}',
    '.jb-box{width:min(34em,92vw);max-height:92vh;overflow:auto;background:#17133a;border:1px solid rgba(255,255,255,.14);border-radius:1.4em;padding:1.5em 1.5em 1.2em;box-shadow:0 2em 6em rgba(0,0,0,.6);animation:jb-pop .28s cubic-bezier(.2,1.3,.4,1) both}',
    '.jb-mark{font-weight:800;letter-spacing:-.04em;font-size:1em;color:#c9c2e6}',
    '.jb-mark b{color:#ff4f8b}',
    '.jb-t{font:800 2em/1 ' + FONT + ';letter-spacing:-.03em;margin:.25em 0 .1em}',
    '.jb-s{color:#c9c2e6;margin:0 0 .2em;font-size:.95em}',
    '.jb-list{display:grid;gap:.5em;margin:1em 0 .9em}',
    '.jb-i{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:.7em;width:100%;padding:.7em 1em;border-radius:.9em;background:#231d55;border:.16em solid transparent;font:700 1.1em ' + FONT + ';color:#fff8ec;cursor:pointer;transition:transform .12s,background .12s,border-color .12s}',
    '.jb-i .e{width:1.4em;text-align:center;flex:none}',
    '.jb-i small{margin-left:auto;font-weight:500;font-size:.75em;color:#c9c2e6}',
    '.jb-i.on{background:#fff8ec;color:#17133a;border-color:#ffb627;transform:scale(1.02)}',
    '.jb-i.on small{color:#5a5480}',
    '.jb-i.off{opacity:.45}',
    '.jb-h{color:#c9c2e6;font-size:.78em;text-align:center}',
    '.jb-chip{all:unset;position:fixed;z-index:2147481000;left:1.4em;bottom:1.1em;font:800 clamp(12px,1.1vw,34px) ' + FONT + ';letter-spacing:-.03em;color:#fff8ec;background:rgba(23,19,58,.78);border:1px solid rgba(255,255,255,.16);border-radius:99px;padding:.45em 1em;cursor:pointer;opacity:.85}',
    '.jb-chip b{color:#ff4f8b}',
    '.jb-chip:hover{opacity:1}',
    '@keyframes jb-fade{from{opacity:0}}',
    '@keyframes jb-pop{from{transform:scale(.92);opacity:0}}',
    '@media (prefers-reduced-motion:reduce){.jb-cur,.jb-ov,.jb-box{transition:none;animation:none}}'
  ].join('\n');

  var cfg = { id: '', onOk: null, onBack: null, text: {} };
  var TXT = {
    hint: '▲ ▼ kiezen · OK bevestigen · ↩ sluiten',
    homeTitle: 'Terug naar het menu?',
    homeSub: 'Je verlaat dit spel en gaat terug naar jonb.be.',
    homeGo: 'Naar het menu',
    homeStay: 'Hier blijven',
    chip: 'menu'
  };
  var styled = false, open = null, chipEl = null, inited = false;

  function ss(k, v) {
    try {
      if (v === undefined) return sessionStorage.getItem(k);
      if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function style() {
    if (styled) return;
    styled = true;
    var s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tx(k) { return cfg.text[k] || TXT[k]; }

  /* ---------- overgang ---------- */
  function curtain(look, cls) {
    style();
    var d = document.createElement('div');
    d.className = 'jb-cur ' + (cls || '');
    d.style.background = look.bg;
    d.innerHTML = '<span>' + look.name + '</span>';
    (document.body || document.documentElement).appendChild(d);
    return d;
  }
  /* aankomst vanuit het menu: het gordijn van het menu gaat hier omhoog */
  function arrive(id) {
    cfg.id = id || cfg.id;
    var from = ss('jonb_go');
    ss('jonb_go', null);
    if (!from || !LOOK[id]) return;
    var d = curtain(LOOK[id]);
    var t0 = Date.now(), done = false;
    function lift() {
      if (done) return;
      done = true;
      setTimeout(function () {
        d.classList.add('up');
        setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 700);
      }, Math.max(0, 450 - (Date.now() - t0)));
    }
    if (document.readyState === 'complete') lift(); else window.addEventListener('load', lift);
    setTimeout(lift, 3500);
  }
  /* terug naar het menu */
  function leave() {
    close();
    ss('jonb_back', cfg.id || '1');
    var d = curtain(LOOK.home, 'down');
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('in'); }); });
    setTimeout(function () { location.href = HOME; }, 480);
  }
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    var c = document.querySelectorAll('.jb-cur');
    for (var i = 0; i < c.length; i++) c[i].parentNode.removeChild(c[i]);
  });

  /* ---------- menu ---------- */
  function close() {
    if (!open) return;
    var o = open;
    open = null;
    if (o.el.parentNode) o.el.parentNode.removeChild(o.el);
    if (o.onClose) try { o.onClose(); } catch (e) {}
  }
  function paint() {
    if (!open) return;
    var b = open.el.querySelectorAll('.jb-i');
    for (var i = 0; i < b.length; i++) b[i].classList.toggle('on', i === open.i);
    if (b[open.i]) { try { b[open.i].focus({ preventScroll: true }); } catch (e) {} if (b[open.i].scrollIntoView) b[open.i].scrollIntoView({ block: 'nearest' }); }
  }
  function move(d) {
    if (!open) return;
    var n = open.items.length, i = open.i;
    for (var k = 0; k < n; k++) { i = (i + d + n) % n; if (!open.items[i].disabled) break; }
    open.i = i;
    paint();
  }
  function pick(i) {
    if (!open) return;
    var it = open.items[i];
    if (!it || it.disabled) return;
    if (it.keep !== true) close();
    if (it.act) try { it.act(); } catch (e) { if (window.console) console.warn(e); }
  }
  /* items: [{label, emoji, note, disabled, act, keep}] */
  function menu(o) {
    close();
    style();
    var items = (o.items || []).filter(Boolean);
    if (!items.length) return;
    var el = document.createElement('div');
    el.className = 'jb-ov';
    el.setAttribute('role', 'dialog');
    el.innerHTML = '<div class="jb-box"><div class="jb-mark">jonb<b>.</b>be</div>' +
      (o.title ? '<h2 class="jb-t">' + esc(o.title) + '</h2>' : '') +
      (o.sub ? '<p class="jb-s">' + esc(o.sub) + '</p>' : '') +
      '<div class="jb-list">' + items.map(function (it, i) {
        return '<button type="button" class="jb-i' + (it.disabled ? ' off' : '') + '" data-i="' + i + '"><span class="e">' + esc(it.emoji || '') + '</span><span>' + esc(it.label) + '</span>' + (it.note ? '<small>' + esc(it.note) + '</small>' : '') + '</button>';
      }).join('') + '</div><div class="jb-h">' + esc(o.hint || tx('hint')) + '</div></div>';
    el.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.jb-i') : null;
      if (b) return pick(+b.getAttribute('data-i'));
      if (e.target === el) close();
    });
    document.body.appendChild(el);
    var i = typeof o.focus === 'number' ? o.focus : 0;
    if (i < 0) i = items.length + i;
    if (!items[i] || items[i].disabled) { i = 0; while (items[i] && items[i].disabled) i++; if (!items[i]) i = 0; }
    open = { el: el, items: items, i: i, onClose: o.onClose };
    paint();
  }
  function homeItem() { return { emoji: '↩', label: tx('homeGo'), note: 'jonb.be', act: leave }; }
  function confirmHome() {
    menu({ title: tx('homeTitle'), sub: tx('homeSub'), items: [homeItem(), { emoji: '✕', label: tx('homeStay') }] });
  }

  /* ---------- toetsen (afstandsbediening) ---------- */
  var BACK = { Escape: 1, BrowserBack: 1, GoBack: 1, XF86Back: 1, Backspace: 1 };
  var BACKCODE = { 461: 1, 10009: 1, 166: 1 };
  function typing(e) {
    var t = e.target;
    return !!(t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || '')));
  }
  function isBack(e) { return (BACK[e.key] || BACKCODE[e.keyCode]) && !typing(e); }
  function isOk(e) { return e.key === 'Enter' || e.key === 'Select' || e.keyCode === 13; }
  function swallow(e) { e.preventDefault(); e.stopImmediatePropagation(); }
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (open) {
      if (/^F\d+$/.test(e.key || '')) return;
      swallow(e);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') move(1);
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') move(-1);
      else if (isOk(e) || e.key === ' ') pick(open.i);
      else if (isBack(e)) close();
      return;
    }
    if (isBack(e)) {
      swallow(e);
      if (cfg.onBack) cfg.onBack(); else confirmHome();
      return;
    }
    if (isOk(e) && cfg.onOk && !typing(e)) {
      if (cfg.onOk(e) !== false) swallow(e);
    }
  }

  function chip(show) {
    if (!show) { if (chipEl) chipEl.style.display = 'none'; return; }
    style();
    if (!chipEl) {
      chipEl = document.createElement('button');
      chipEl.type = 'button';
      chipEl.className = 'jb-chip';
      chipEl.innerHTML = '↩ jonb<b>.</b>be';
      chipEl.setAttribute('aria-label', tx('homeGo'));
      chipEl.addEventListener('click', function () { if (cfg.onBack) cfg.onBack(); else confirmHome(); });
      document.body.appendChild(chipEl);
    }
    chipEl.style.display = '';
  }

  /* o: {id:'music'|'quiz', onOk(e), onBack(), text:{...}, font:true} */
  function init(o) {
    o = o || {};
    cfg.id = o.id || cfg.id;
    cfg.onOk = o.onOk || null;
    cfg.onBack = o.onBack || null;
    cfg.text = o.text || {};
    style();
    if (o.font && !document.querySelector('link[href*="Bricolage"]')) {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&display=swap';
      document.head.appendChild(l);
    }
    if (!inited) { inited = true; window.addEventListener('keydown', onKey, true); }
  }


  /* =====================================================================
     Eén keer scannen, één profiel
     - kamer:   de TV heeft per avond één code (4 letters). Telefoons die de QR-code van het menu
                scannen onthouden die code en volgen de TV van spel naar spel.
     - profiel: naam, poppetje en kleur staan één keer op de telefoon, voor alle spellen.
     Het "waar is de TV nu"-bericht loopt via dezelfde gratis openbare berichtenservers die de
     spellen als reserveweg gebruiken. Er staat alleen in welk spel en welke spelcode.
     ===================================================================== */
  var RELAYS = ['wss://mqtt.eclipseprojects.io/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  var TOPIC = 'jonb-be-v1/';
  var DAY = 24 * 3600e3;
  var ROOM_RE = /^[A-Z]{4}$/, CODE_RE = /^[A-Z0-9]{4}$/;
  /* alleen naar deze vaste plekken op de eigen site, nooit naar een adres uit een bericht */
  var DEST = {
    menu: function () { return '/join/'; },
    music: function (c) { return '/hitster/?r=' + c; },
    quiz: function (c) { return '/GN/play.html?c=' + c; },
    escape: function (c) { return '/escape/play.html?c=' + c; }
  };
  var AVATARS = ['🦊', '🐸', '🐼', '🦄', '🐙', '🐯', '🦖', '🐧', '🤖', '👽', '🐝', '🦉', '🐵', '🦁', '🐷', '🐢', '🤠', '🐻', '🐔', '🦀', '👻', '🎃', '🧙', '🧛', '🧟', '🥷', '🦩', '🦦', '🐌', '🥨', '🍄', '🎸', '🍕', '🌵', '🐳', '🐶', '🐱', '🐨', '🦋', '🍟', '🍩', '⚽', '🚀', '👑', '🎩', '😎'];
  var COLORS = ['#ff5d73', '#ffb627', '#3ddc97', '#4cc9f0', '#b388ff', '#ff8fab', '#f9f871', '#62d2a2', '#ff9a3c', '#7aa2ff', '#e36bae', '#9be564'];

  function ls(k, v) {
    try {
      if (v === undefined) { var x = localStorage.getItem(k); return x ? JSON.parse(x) : null; }
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
    return null;
  }
  function room(make) {
    var o = ls('jonb_room');
    if (o && ROOM_RE.test(o.r || '') && Date.now() - o.ts < DAY / 2) return o.r;
    if (!make) return '';
    var A = 'BCDFGHJKLMNPQRSTVWXZ', r = '';
    for (var i = 0; i < 4; i++) r += A[Math.floor(Math.random() * A.length)];
    ls('jonb_room', { r: r, ts: Date.now() });
    return r;
  }
  function setRoom(r) {
    r = String(r || '').toUpperCase();
    if (!ROOM_RE.test(r)) return '';
    ls('jonb_room', { r: r, ts: Date.now() });
    return r;
  }
  function profile(p) {
    if (p === undefined) {
      var o = ls('jonb_profile');
      return o && typeof o.name === 'string' && o.name.trim() ? o : null;
    }
    var cur = ls('jonb_profile') || {};
    var n = { name: String(p.name != null ? p.name : cur.name || '').trim().slice(0, 14), avatar: p.avatar || cur.avatar || '', color: p.color || cur.color || '', ts: Date.now() };
    if (!n.name) return null;
    ls('jonb_profile', n);
    return n;
  }

  /* piepkleine MQTT 3.1.1-client over WebSocket (QoS 0), dezelfde als in de spellen */
  function Mq(url, h) {
    var te = new TextEncoder(), td = new TextDecoder();
    var ws = null, buf = new Uint8Array(0), ready = false, dead = false, pingT = null, pid = 1;
    function str(x) { var b = te.encode(x); var o = new Uint8Array(b.length + 2); o[0] = b.length >> 8; o[1] = b.length & 255; o.set(b, 2); return o; }
    function pkt(head, parts) {
      var n = 0; parts.forEach(function (q) { n += q.length; });
      var len = [], x = n;
      do { var d = x % 128; x = Math.floor(x / 128); if (x > 0) d |= 128; len.push(d); } while (x > 0);
      var o = new Uint8Array(1 + len.length + n); o[0] = head; o.set(len, 1);
      var i = 1 + len.length; parts.forEach(function (q) { o.set(q, i); i += q.length; });
      return o;
    }
    function raw(q) { try { if (ws && ws.readyState === 1) ws.send(q); } catch (e) {} }
    function kill() {
      if (dead) return;
      dead = true; ready = false; clearInterval(pingT); clearTimeout(to);
      try { if (ws) ws.close(); } catch (e) {}
      try { if (h.close) h.close(); } catch (e) {}
    }
    var to = setTimeout(function () { if (!ready) kill(); }, 7000);
    var api = {
      sub: function (t) { raw(pkt(0x82, [new Uint8Array([0, (pid++ % 250) + 1]), str(t), new Uint8Array([0])])); },
      pub: function (t, x, retain) { raw(pkt(retain ? 0x31 : 0x30, [str(t), te.encode(x)])); },
      close: kill, isReady: function () { return ready; }
    };
    try { ws = new WebSocket(url, 'mqtt'); } catch (e) { setTimeout(kill, 0); return api; }
    ws.binaryType = 'arraybuffer';
    ws.onopen = function () { raw(pkt(0x10, [str('MQTT'), new Uint8Array([4, 2, 0, 30]), str('jb' + Math.random().toString(36).slice(2, 12))])); };
    ws.onmessage = function (e) {
      if (dead || typeof e.data === 'string') return;
      var d = new Uint8Array(e.data), nb = new Uint8Array(buf.length + d.length); nb.set(buf); nb.set(d, buf.length); buf = nb;
      for (;;) {
        if (buf.length < 2) return;
        var mul = 1, len = 0, i = 1, b;
        do { if (i >= buf.length) return; if (i > 4) { kill(); return; } b = buf[i++]; len += (b & 127) * mul; mul *= 128; } while (b & 128);
        if (buf.length < i + len) return;
        var type = buf[0] >> 4, flags = buf[0] & 15, body = buf.slice(i, i + len);
        buf = buf.slice(i + len);
        if (type === 2) {
          if (body[1] === 0) { ready = true; pingT = setInterval(function () { raw(new Uint8Array([0xC0, 0])); }, 20000); try { if (h.open) h.open(); } catch (x) {} }
          else { kill(); return; }
        } else if (type === 3) {
          var tl = (body[0] << 8) | body[1];
          var topic = td.decode(body.subarray(2, 2 + tl));
          var o = 2 + tl; if (flags & 6) o += 2;
          try { if (h.msg) h.msg(topic, td.decode(body.subarray(o))); } catch (x) {}
        }
      }
    };
    ws.onclose = kill;
    ws.onerror = kill;
    return api;
  }

  /* één kanaal per kamer, op alle servers tegelijk. keep: berichten die bij elke (her)verbinding opnieuw gaan */
  /* once: alleen even melden en dan de verbinding weer sluiten (voor de spellen, die hebben het al druk genoeg) */
  function bus(r, onMsg, onState, once) {
    var base = TOPIC + r + '/', stop = false, slots = [], keep = {}, up = 0;
    var ok = typeof WebSocket !== 'undefined' && typeof TextEncoder !== 'undefined';
    function state() { if (onState) try { onState(up > 0); } catch (e) {} }
    (ok ? RELAYS : []).forEach(function (url) {
      var slot = { mq: null, live: false, tries: 0, done: false };
      slots.push(slot);
      function open() {
        if (stop) return;
        slot.mq = Mq(url, {
          open: function () {
            slot.live = true; up++; state();
            if (onMsg) slot.mq.sub(base + '#');
            for (var k in keep) slot.mq.pub(base + k, keep[k], true);
            if (once) { slot.done = true; var m = slot.mq; setTimeout(function () { m.close(); }, 2500); }
          },
          msg: function (t, x) { if (stop || t.indexOf(base) !== 0) return; var m; try { m = JSON.parse(x); } catch (e) { return; } if (onMsg) onMsg(t.slice(base.length), m); },
          close: function () { if (slot.live) { slot.live = false; up--; state(); } if (!stop && !slot.done && !(once && ++slot.tries > 3)) setTimeout(open, 4000 + Math.random() * 4000); }
        });
      }
      open();
    });
    return {
      pub: function (sub, obj, retain) {
        var x = JSON.stringify(obj);
        if (retain) keep[sub] = x;
        slots.forEach(function (s) { if (s.mq && s.mq.isReady()) s.mq.pub(base + sub, x, !!retain); });
      },
      close: function () { stop = true; slots.forEach(function (s) { try { if (s.mq) s.mq.close(); } catch (e) {} }); }
    };
  }

  /* TV: laat de telefoons weten waar de TV nu is. g: 'menu' | 'music' | 'quiz' | 'escape', code: de spelcode.
     o.here(lijst): wie er op het wachtscherm staat (voor het menu). Geeft de kamercode terug. */
  var tvBus = null;
  function tv(g, code, o) {
    o = o || {};
    var r = room(true);
    ls('jonb_room', { r: r, ts: Date.now() });
    var seen = {};
    function list() {
      var now = Date.now(), out = [];
      for (var k in seen) { if (now - seen[k].at > 12000) delete seen[k]; else out.push(seen[k]); }
      out.sort(function (a, b) { return a.first - b.first; });
      try { o.here(out); } catch (e) {}
    }
    if (tvBus) tvBus.close();
    tvBus = bus(r, o.here ? function (sub, m) {
      if (sub !== 'here' || !m || !m.id) return;
      var id = String(m.id).slice(0, 24), old = seen[id];
      if (m.bye) { delete seen[id]; return list(); }
      seen[id] = { id: id, name: String(m.n || '').slice(0, 14), avatar: String(m.a || '').slice(0, 8), color: COLORS.indexOf(m.c) >= 0 ? m.c : '', at: Date.now(), first: old ? old.first : Date.now() };
      list();
    } : null, null, !o.here);
    if (o.here) setInterval(list, 3000);
    tvBus.pub('tv', { g: g, c: String(code || ''), t: Date.now() }, true);
    return r;
  }

  /* Telefoon: volg de TV. g: waar deze pagina bij hoort, code: de spelcode van deze pagina.
     Volgen staat aan als je via de QR-code van het menu (of een QR met de kamer erin) binnenkwam. */
  function phone(g, code, o) {
    o = o || {};
    var j = '';
    try { j = (new URLSearchParams(location.search).get('j') || '').toUpperCase(); } catch (e) {}
    if (ROOM_RE.test(j)) { setRoom(j); ss('jonb_f', '1'); }
    if (g === 'menu') ss('jonb_f', '1');
    var r = room();
    if (!r || ss('jonb_f') !== '1') return null;
    setRoom(r);
    var cur = String(code || ''), last = 0, gone = false, hb = null;
    var b = bus(r, function (sub, m) {
      if (sub !== 'tv' || !m || gone) return;
      var t = +m.t || 0;
      if (!(t > last)) return;
      last = t;
      if (Date.now() - t > DAY || !DEST[m.g]) return;
      var c = String(m.c || '');
      if (m.g !== 'menu' && !CODE_RE.test(c)) return;
      if (o.now) try { o.now(m.g); } catch (e) {}
      if (m.g === g && (g === 'menu' || c === cur)) return;
      gone = true;
      clearInterval(hb);
      ss('jonb_auto', '1');
      ss('jonb_go', m.g === 'menu' ? 'home' : m.g);
      var d = curtain(LOOK[m.g === 'menu' ? 'home' : m.g], 'down');
      requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('in'); }); });
      setTimeout(function () { location.href = DEST[m.g](c); }, 480);
    }, o.state);
    return {
      room: r,
      setCode: function (c) { cur = String(c || ''); },
      /* wachtscherm: laat het menu op de TV zien dat je er bent */
      hello: function () {
        var id = ls('jonb_pid');
        if (!id) { id = 'j' + Math.random().toString(36).slice(2, 10); ls('jonb_pid', id); }
        function beat() { var p = profile(); if (p && !gone) b.pub('here', { id: id, n: p.name, a: p.avatar, c: p.color }); }
        clearInterval(hb);
        hb = setInterval(beat, 4000);
        setTimeout(beat, 300); setTimeout(beat, 1500);
        window.addEventListener('pagehide', function () { b.pub('here', { id: id, bye: 1 }); });
      },
      close: function () { gone = true; clearInterval(hb); b.close(); }
    };
  }
  /* kwam deze telefoon net via "volg de TV" binnen? Dan meteen meedoen zonder nog iets te tikken. */
  function auto() { var a = ss('jonb_auto') === '1'; ss('jonb_auto', null); return a; }

  window.JONB = {
    init: init, arrive: arrive, leave: leave, menu: menu, close: close, confirmHome: confirmHome,
    homeItem: homeItem, chip: chip, isOpen: function () { return !!open; }, LOOK: LOOK,
    room: room, setRoom: setRoom, profile: profile, tv: tv, phone: phone, auto: auto, AVATARS: AVATARS, COLORS: COLORS
  };
})();
