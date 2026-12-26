/* jonb.js: het gedeelde stukje van jonb.be dat in elk spel zit.
   - TV-menu dat je met de afstandsbediening bedient (▲ ▼ kiezen, OK bevestigen, terug sluiten)
   - "Terug naar het menu" (jonb.be)
   - dezelfde overgang tussen het menu en een spel
   - één keer scannen: telefoons volgen de TV van spel naar spel (JONB.tv / JONB.phone)
   - één profiel (naam, poppetje, kleur) voor alle spellen (JONB.profile)
   - de telefoon voelt levend: knoppen veren, tikjes, trillen, confetti (JONB.feel)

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
    '.jb-i.main{background:#ff4f8b;color:#fff}.jb-i.main.on{background:#ffb627;color:#201600;border-color:#fff8ec}',
    '.jb-ov.jb-ph{font-size:16px}.jb-ov.jb-ph .jb-h,.jb-ov.jb-ph .jb-mark{display:none}.jb-ov.jb-ph .jb-i.on:not(.main){background:#231d55;color:#fff8ec;border-color:transparent;transform:none}.jb-ov.jb-ph .jb-i.on small{color:#c9c2e6}.jb-ov.jb-ph .jb-i.main.on{background:#ff4f8b;color:#fff;border-color:transparent;transform:none}.jb-ov.jb-ph .jb-t{margin-top:0}',
    '.jb-pz{all:unset;box-sizing:border-box;flex:none;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}.jb-pz::before{content:"";width:5px;height:16px;border-left:5px solid #fff;border-right:5px solid #fff}.jb-pz:active{transform:scale(.92)}.jb-pz:focus-visible{outline:3px solid #ffb627;outline-offset:2px}',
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
    PZ = false;
    if (o.el.parentNode) o.el.parentNode.removeChild(o.el);
    if (o.onClose) try { o.onClose(); } catch (e) {}
  }
  /* weggetikt (terug-toets of naast het venster): iets anders dan een keuze maken */
  function dismiss() {
    if (!open) return;
    var f = open.onDismiss;
    close();
    if (f) try { f(); } catch (e) {}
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
    el.className = 'jb-ov' + (o.phone || (window.matchMedia && matchMedia('(pointer:coarse) and (max-width:820px)').matches) ? ' jb-ph' : '');
    el.setAttribute('role', 'dialog');
    el.innerHTML = '<div class="jb-box"><div class="jb-mark">jonb<b>.</b>be</div>' +
      (o.title ? '<h2 class="jb-t">' + esc(o.title) + '</h2>' : '') +
      (o.sub ? '<p class="jb-s">' + esc(o.sub) + '</p>' : '') +
      '<div class="jb-list">' + items.map(function (it, i) {
        return '<button type="button" class="jb-i' + (it.disabled ? ' off' : '') + (it.main ? ' main' : '') + '" data-i="' + i + '"><span class="e">' + esc(it.emoji || '') + '</span><span>' + esc(it.label) + '</span>' + (it.note ? '<small>' + esc(it.note) + '</small>' : '') + '</button>';
      }).join('') + '</div><div class="jb-h">' + esc(o.hint || tx('hint')) + '</div></div>';
    el.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.jb-i') : null;
      if (b) return pick(+b.getAttribute('data-i'));
      if (e.target === el) dismiss();
    });
    document.body.appendChild(el);
    var i = typeof o.focus === 'number' ? o.focus : 0;
    if (i < 0) i = items.length + i;
    if (!items[i] || items[i].disabled) { i = 0; while (items[i] && items[i].disabled) i++; if (!items[i]) i = 0; }
    open = { el: el, items: items, i: i, onClose: o.onClose, onDismiss: o.onDismiss };
    paint();
  }
  function homeItem() { return { emoji: '↩', label: tx('homeGo'), note: 'jonb.be', act: leave }; }
  function confirmHome() {
    menu({ title: tx('homeTitle'), sub: tx('homeSub'), items: [homeItem(), { emoji: '✕', label: tx('homeStay') }] });
  }

  /* =====================================================================
     Eén pauzemenu voor alle spellen, op de TV en op de telefoon.
     Overal dezelfde knoppen, in dezelfde volgorde, met dezelfde woorden:
       Verder spelen · Volgende · +15 seconden · Hint · Overslaan · Stand · Spelers · Instellingen · Stoppen · Naar jonb.be
     Een spel geeft alleen mee wat het kent: { resume: fn, next: fn, time: fn, ..., stop: { act, sure } }.
     Terug, of naast het venster tikken = verder spelen.
     ===================================================================== */
  var PZ = false, pzT = 0;   // pzT: net iets gekozen, dus niet meteen opnieuw openen tot het spel antwoordt
  var PT = {
    nl: { t: 'Pauze', resume: ['▶️', 'Verder spelen'], next: ['⏭️', 'Volgende'], time: ['⏱️', '+15 seconden'], hint: ['💡', 'Hint'], skip: ['⏩', 'Overslaan'], skipRound: ['⏩', 'Hele ronde overslaan'], score: ['🏆', 'Stand'], players: ['👥', 'Spelers'], settings: ['🎚️', 'Instellingen'], stop: ['🏁', 'Stoppen'], home: ['↩', 'Naar jonb.be'], no: 'Toch niet', yes: 'Ja: ', guest: 'De spelleider 👑 gaat zo verder.', leave: 'Spel verlaten', leaveS: 'De rest speelt gewoon verder. Je kan later opnieuw meedoen.', stay: 'Hier blijven' },
    en: { t: 'Paused', resume: ['▶️', 'Resume'], next: ['⏭️', 'Next'], time: ['⏱️', '+15 seconds'], hint: ['💡', 'Hint'], skip: ['⏩', 'Skip'], skipRound: ['⏩', 'Skip the whole round'], score: ['🏆', 'Scores'], players: ['👥', 'Players'], settings: ['🎚️', 'Settings'], stop: ['🏁', 'Stop'], home: ['↩', 'To jonb.be'], no: 'Never mind', yes: 'Yes: ', guest: 'The game leader 👑 will continue shortly.', leave: 'Leave the game', leaveS: 'The others keep playing. You can join again later.', stay: 'Stay here' }
  };
  var ORDER = ['resume', 'next', 'time', 'hint', 'skip', 'skipRound', 'score', 'players', 'settings', 'stop', 'home'];
  function pauze(o) {
    var L = PT[o.lang === 'en' ? 'en' : 'nl'], items = [];
    function again() { pauze(o); }
    ORDER.forEach(function (k) {
      var d = o[k];
      if (!d) return;
      if (typeof d === 'function') d = { act: d };
      var act = function () { if (!d.hold) pzT = Date.now(); if (d.act) d.act(); };
      items.push({ emoji: L[k][0], label: d.label || L[k][1], note: d.note || (k === 'home' ? '' : ''), disabled: d.disabled, main: k === 'resume', act: d.sure ? function () {
        menu({ title: (d.label || L[k][1]) + '?', sub: d.sure, phone: o.phone, items: [{ emoji: L[k][0], label: L.yes + (d.label || L[k][1]).toLowerCase(), act: act }, { emoji: '✕', label: L.no, act: again }], focus: 1, onDismiss: again });
        PZ = true;
      } : act });
    });
    menu({ title: o.title || L.t, sub: o.sub, phone: o.phone, items: items, focus: 0, onDismiss: function () { pzT = Date.now(); if (o.dismiss) o.dismiss(); else if (o.resume) (o.resume.act || o.resume)(); } });
    PZ = true;
  }
  /* houd het menu gelijk met het spel: gaat iemand anders verder, dan sluit het hier ook */
  function pauzeSync(on, make) {
    if (!on) { pzT = 0; pzGuest = false; if (PZ) close(); return; }
    if (make && !open && Date.now() - pzT > 2500) pauze(make());
  }
  var pzGuest = false;
  /* telefoon van wie geen spelleider is */
  function pauzeGast(on, lang) {
    if (!on) return pauzeSync(false);
    if (open || pzGuest) return;
    var L = PT[lang === 'en' ? 'en' : 'nl'];
    pzGuest = true;
    menu({ title: L.t, sub: L.guest, phone: true, items: [{ emoji: '↩', label: L.leave, act: function () { verlaat(lang); } }] });
    PZ = true;
  }
  function verlaat(lang) {
    var L = PT[lang === 'en' ? 'en' : 'nl'];
    menu({ title: L.leave + '?', sub: L.leaveS, phone: true, items: [{ emoji: '✕', label: L.stay, main: true }, { emoji: '↩', label: L.leave, act: leave }] });
  }
  /* terug-knop van de telefoon: nooit per ongeluk uit het spel. fn() doet één stap terug. */
  function terug(fn) {
    var armed = false;
    function arm() { if (armed) return; armed = true; try { history.pushState({ jbt: 1 }, ''); } catch (e) {} }
    document.addEventListener('pointerdown', arm, true);
    window.addEventListener('popstate', function () {
      armed = false;
      arm();
      if (open) return dismiss();
      try { fn(); } catch (e) {}
    });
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
      else if (isBack(e)) dismiss();
      return;
    }
    if (cfg.onPause && (/^(MediaPlayPause|MediaPause|MediaPlay|Pause)$/.test(e.key) || ((e.key === 'p' || e.key === 'P') && !typing(e)))) { swallow(e); cfg.onPause(e); return; }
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
    cfg.onPause = o.onPause || null;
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
      feel.go();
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

  /* ---------- JONB.feel: de telefoon voelt levend ----------
     Eén keer JONB.feel.on() en elke knop op de telefoon geeft antwoord: hij veert in, er komt
     een rimpel onder je vinger, een tikje geluid en (op Android) een korte tril.
     Daarnaast momenten die een spel zelf aanroept: ok(), bad(), turn(), pick(), win(), hello(),
     toast(tekst) en enter(element) voor een scherm dat binnenkomt.
     Geluid en trillen kunnen uit met JONB.feel.set(false); dat wordt onthouden (jonb_feel).
     JONB.feel.on({ sound: false }) houdt de telefoon op die pagina helemaal stil (Music). */
  var feel = (function () {
    var started = false, ctx = null, out = null, lang = 'nl', silent = false;
    var enabled = ls('jonb_feel') !== '0';
    var canScale = !!(window.CSS && CSS.supports && CSS.supports('scale', '1'));
    var FCSS = [
      '.jb-rip{position:fixed;z-index:2147483600;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;pointer-events:none;background:rgba(255,255,255,.38);animation:jb-rip .5s ease-out forwards}',
      '@keyframes jb-rip{from{transform:scale(.4);opacity:.9}to{transform:scale(7);opacity:0}}',
      '.jb-flash{position:fixed;inset:0;z-index:2147483500;pointer-events:none;animation:jb-flash .5s ease-out forwards}',
      '@keyframes jb-flash{from{opacity:.42}to{opacity:0}}',
      '.jb-p{position:fixed;z-index:2147483550;pointer-events:none;left:0;top:0;will-change:transform,opacity;line-height:1}',
      '.jb-toast{position:fixed;z-index:2147483640;left:50%;top:max(14px,env(safe-area-inset-top));transform:translate(-50%,-160%);width:max-content;max-width:92vw;padding:.7em 1.2em;border-radius:99px;pointer-events:none;' +
        'font:800 17px/1.2 ' + FONT + ';color:#17133a;background:#fff8ec;box-shadow:0 .6em 2em rgba(0,0,0,.45);text-align:center;transition:transform .32s cubic-bezier(.2,1.5,.4,1)}',
      '.jb-toast.in{transform:translate(-50%,0)}',
      '.jb-toast.ok{background:#3ddc97}.jb-toast.bad{background:#ff8b9c}.jb-toast.turn{background:#ffd23f}',
      '@media (prefers-reduced-motion:reduce){.jb-rip,.jb-p{display:none}}'
    ].join('');
    var WORDS = {
      nl: {
        ok: ['Lekker bezig{n}! 🎉', 'Bam! Raak 🎯', 'Mooi zo{n}! 🙌', 'Kijk eens aan ✨', 'Topper{n}! 💪'],
        bad: ['Net niet… 😅', 'Oei, volgende keer beter 🙈', 'Dat was hem niet 🤷', 'Geen paniek{n} 😌'],
        turn: ['Hup{n}, jij bent! 👉', 'Jouw beurt{n} ⏰', 'Aan jou{n}! 🎬'],
        win: ['Gewonnen{n}! 🏆', 'Kampioen{n}! 👑'],
        hello: ['Welkom{n}! 👋', 'Daar is{n}! 🎈', 'Hoi{n}! Fijn dat je er bent 😄']
      },
      en: {
        ok: ['Nice one{n}! 🎉', 'Boom! Nailed it 🎯', 'Well done{n}! 🙌', 'Look at you ✨'],
        bad: ['So close… 😅', 'Oops, next time 🙈', 'Not that one 🤷', 'No worries{n} 😌'],
        turn: ['You are up{n}! 👉', 'Your turn{n} ⏰'],
        win: ['You win{n}! 🏆', 'Champion{n}! 👑'],
        hello: ['Welcome{n}! 👋', 'Hi{n}! Good to see you 😄']
      }
    };
    function word(k) {
      var l = WORDS[lang] || WORDS.nl, a = l[k] || [], p = profile(), n = p && p.name ? ' ' + p.name : '';
      return (a[Math.floor(Math.random() * a.length)] || '').replace('{n}', n);
    }
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

    /* geluid: ter plekke gemaakt, geen bestanden. gesture=true mag het geluid aanzetten (eerste tik). */
    function ac(gesture) {
      if (!enabled) return null;
      try {
        if (!ctx) {
          if (!gesture) return null;
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
          out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination);
        }
        if (ctx.state !== 'running') { if (!gesture) return null; ctx.resume(); }
      } catch (e) { return null; }
      return ctx;
    }
    function note(c, t, f, dur, type, vol, to) {
      var o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.03);
    }
    var TUNES = {
      tap: function (c, t) { note(c, t, 720, 0.06, 'triangle', 0.5, 430); },
      pick: function (c, t) { note(c, t, 660, 0.08, 'triangle', 0.5); note(c, t + 0.07, 990, 0.12, 'triangle', 0.5); },
      ok: function (c, t) { [523, 659, 784, 1047].forEach(function (f, i) { note(c, t + i * 0.075, f, 0.2, 'triangle', 0.5); }); },
      bad: function (c, t) { note(c, t, 220, 0.3, 'sawtooth', 0.22, 120); note(c, t + 0.02, 165, 0.3, 'sine', 0.4, 90); },
      turn: function (c, t) { note(c, t, 784, 0.16, 'triangle', 0.55); note(c, t + 0.14, 1047, 0.3, 'triangle', 0.55); },
      win: function (c, t) { [523, 659, 784, 1047, 784, 1047, 1319].forEach(function (f, i) { note(c, t + i * 0.1, f, i === 6 ? 0.6 : 0.16, 'triangle', 0.5); }); },
      hello: function (c, t) { note(c, t, 659, 0.1, 'triangle', 0.45); note(c, t + 0.09, 880, 0.18, 'triangle', 0.45); },
      go: function (c, t) { note(c, t, 392, 0.35, 'triangle', 0.4, 1175); }
    };
    function snd(k, gesture) { if (silent) return; var c = ac(gesture); if (c && TUNES[k]) { try { TUNES[k](c, c.currentTime + 0.005); } catch (e) {} } }
    function vib(p) { if (!enabled) return; try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

    /* beeld */
    function add(cls, css) { var d = document.createElement('div'); d.className = cls; if (css) d.style.cssText = css; document.body.appendChild(d); return d; }
    function ripple(x, y) { if (calm) return; var r = add('jb-rip', 'left:' + x + 'px;top:' + y + 'px'); setTimeout(function () { r.remove(); }, 520); }
    function flash(color) { if (calm) return; var f = add('jb-flash', 'background:' + color); setTimeout(function () { f.remove(); }, 520); }
    function shake() {
      if (calm || !canScale || !document.body.animate) return;
      try { document.body.animate([{ translate: '0' }, { translate: '-9px' }, { translate: '8px' }, { translate: '-6px' }, { translate: '4px' }, { translate: '0' }], { duration: 340, easing: 'ease-out' }); } catch (e) {}
    }
    var CONF = ['#ff4f8b', '#ffb627', '#3ddc97', '#4cc9f0', '#9b7bff', '#fff8ec'];
    function burst(o) {
      o = o || {};
      if (calm || !document.body.animate) return;
      var W = innerWidth, H = innerHeight, n = o.n || 26, x = o.x == null ? W / 2 : o.x, y = o.y == null ? H * 0.34 : o.y, i;
      for (i = 0; i < n; i++) (function (i) {
        var e = o.emoji && i % 3 === 0, p = add('jb-p');
        if (e) { p.textContent = o.emoji[i % o.emoji.length]; p.style.fontSize = 18 + Math.random() * 16 + 'px'; }
        else { var s = 6 + Math.random() * 7; p.style.cssText = 'width:' + s + 'px;height:' + s * (0.5 + Math.random()) + 'px;border-radius:' + (i % 4 ? 2 : 50) + 'px;background:' + CONF[i % CONF.length]; }
        var a = Math.random() * Math.PI * 2, v = (o.power || 1) * (90 + Math.random() * 190), dx = Math.cos(a) * v, dy = Math.sin(a) * v - 120, fall = 140 + Math.random() * 220, rot = (Math.random() * 720 - 360) + 'deg';
        var an = p.animate([
          { transform: 'translate(' + x + 'px,' + y + 'px) rotate(0deg) scale(.4)', opacity: 1 },
          { transform: 'translate(' + (x + dx) + 'px,' + (y + dy) + 'px) rotate(' + rot + ') scale(1)', opacity: 1, offset: 0.45, easing: 'ease-in' },
          { transform: 'translate(' + (x + dx * 1.25) + 'px,' + (y + dy + fall) + 'px) rotate(' + rot + ') scale(.9)', opacity: 0 }
        ], { duration: 900 + Math.random() * 600, easing: 'cubic-bezier(.1,.7,.3,1)' });
        an.onfinish = an.oncancel = function () { p.remove(); };
      })(i);
    }
    var toastEl = null, toastT = 0;
    function toast(text, kind) {
      if (!text) return;
      style();
      if (!toastEl) toastEl = add('jb-toast');
      toastEl.className = 'jb-toast ' + (kind || '');
      toastEl.textContent = text;
      void toastEl.offsetWidth; toastEl.classList.add('in');
      clearTimeout(toastT);
      toastT = setTimeout(function () { if (toastEl) toastEl.classList.remove('in'); }, 1900);
    }
    /* een scherm komt binnen: de blokken schuiven één voor één omhoog */
    function enter(root) {
      if (calm || !root || !root.animate || !canScale) return;
      var kids = root.children, n = Math.min(kids.length, 10), i;
      for (i = 0; i < n; i++) {
        try { kids[i].animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 300, delay: i * 35, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }); } catch (e) {}
      }
    }

    /* elke knop geeft antwoord */
    var TAP = 'button,a[href],[role="button"],[data-tap],label,summary,.opt';
    var down = null, anim = null;
    function release() {
      if (!down) return;
      var el = down; down = null;
      try { if (anim) anim.cancel(); if (canScale && el.animate && el.isConnected && !calm) el.animate([{ scale: '.94' }, { scale: '1.05' }, { scale: '1' }], { duration: 260, easing: 'ease-out' }); } catch (e) {}
      anim = null;
    }
    function onDown(e) {
      var el = e.target && e.target.closest ? e.target.closest(TAP) : null;
      if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true' || el.closest('.jb-ov')) return;
      release();
      down = el;
      try { if (canScale && el.animate && !calm) anim = el.animate([{ scale: '1' }, { scale: '.94' }], { duration: 90, fill: 'forwards', easing: 'ease-out' }); } catch (x) {}
      ripple(e.clientX, e.clientY);
      snd('tap', true);
      vib(8);
    }
    var styled = false;
    function style() { if (styled) return; styled = true; var s = document.createElement('style'); s.textContent = FCSS; document.head.appendChild(s); }
    function on(o) {
      if (o && o.lang) lang = o.lang === 'en' ? 'en' : 'nl';
      if (o && o.sound === false) silent = true;   // bv. Music: de telefoon blijft stil zodat je de liedjes zuiver hoort (trillen en beeld blijven)
      if (started) return api;
      started = true;
      style();
      window.addEventListener('pointerdown', onDown, { capture: true, passive: true });
      ['pointerup', 'pointercancel', 'blur'].forEach(function (ev) { window.addEventListener(ev, release, { capture: true, passive: true }); });
      return api;
    }
    function moment(k, msg, look) {
      style();
      snd(k); look();
      if (msg !== '' && msg !== false) toast(msg == null || msg === true ? word(k) : msg, k);
    }
    var api = {
      on: on,
      lang: function (l) { lang = l === 'en' ? 'en' : 'nl'; },
      enabled: function () { return enabled; },
      set: function (v) { enabled = !!v; ls('jonb_feel', enabled ? '1' : '0'); if (enabled) { snd('pick', true); vib(20); } return enabled; },
      tap: function () { snd('tap', true); vib(8); },
      pick: function (msg) { moment('pick', msg == null ? '' : msg, function () { vib(25); }); },
      ok: function (msg) { moment('ok', msg, function () { vib([30, 50, 40]); flash('#3ddc97'); burst({}); }); },
      bad: function (msg) { moment('bad', msg, function () { vib(170); flash('#ff4f6d'); shake(); }); },
      turn: function (msg) { moment('turn', msg, function () { vib([80, 50, 80]); flash('#ffd23f'); }); },
      win: function (msg) { moment('win', msg, function () { vib([60, 60, 60, 60, 220]); burst({ n: 44, power: 1.4, emoji: ['🎉', '🏆', '⭐'] }); setTimeout(function () { burst({ n: 30, y: innerHeight * 0.5 }); }, 350); }); },
      hello: function (msg) { moment('hello', msg, function () { vib(30); burst({ n: 14, emoji: ['👋', '✨'] }); }); },
      go: function () { snd('go'); vib(40); },
      toast: toast, burst: burst, enter: enter, word: word
    };
    return api;
  })();

  window.JONB = {
    init: init, arrive: arrive, leave: leave, menu: menu, close: close, confirmHome: confirmHome,
    homeItem: homeItem, chip: chip, isOpen: function () { return !!open; }, LOOK: LOOK,
    room: room, setRoom: setRoom, profile: profile, tv: tv, phone: phone, auto: auto, pauze: pauze, pauzeSync: pauzeSync, pauzeGast: pauzeGast, verlaat: verlaat, terug: terug, style: style, AVATARS: AVATARS, COLORS: COLORS, feel: feel
  };
})();
