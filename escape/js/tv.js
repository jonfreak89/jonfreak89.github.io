/* Tijdscheur – het TV-scherm: toont het lab, de puzzel, de klok en KLOK de computer. */
(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (x) => String(x == null ? '' : x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const params = new URLSearchParams(location.search);
  const LOCAL = ESC.Net.LOCAL;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const newCode = () => { const A = 'BCDFGHJKLMNPQRSTVWXZ'; let c = ''; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; };
  const mmss = (ms) => { const s = Math.ceil(Math.max(0, ms) / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  // ---------- spel herstellen na herladen ----------
  const saved = store.get('esc.host', null);
  const okSaved = saved && saved.code && Date.now() - (saved.savedAt || 0) < 3 * 3600e3 && params.get('new') !== '1';
  let code = (params.get('c') || '').toUpperCase();
  if (!/^[A-Z]{4}$/.test(code)) code = okSaved ? saved.code : newCode();
  let saveT = null, sendT = null;
  const engine = ESC.Engine({ code, onChange });
  const restored = !!(okSaved && saved.code === code && engine.restore(saved));
  try { history.replaceState(null, '', location.pathname + '?c=' + code + (LOCAL ? '&local=1' : '')); } catch (e) {}

  const joinUrl = () => location.href.replace(/index\.html.*$/, '').replace(/\?.*$/, '') + 'play.html?c=' + code + (LOCAL ? '&local=1' : '');
  // jonb.be: de kamer zit in de QR-code, en telefoons die de TV volgen horen dat de TV nu hier is
  let jonbRoom = '';
  if (window.JONB) try { jonbRoom = window.JONB.tv('escape', code); } catch (e) {}

  // ---------- netwerk ----------
  const conns = new Map(); // verbinding -> speler
  let netStatus = 'connecting';
  const net = ESC.Net.createHost(code, {
    status(s) {
      if (s === 'waiting-id' && !restored) { store.del('esc.host'); location.replace(location.pathname + (LOCAL ? '?local=1' : '')); return; }
      netStatus = s;
      renderTop();
    },
    open() {},
    data(id, m) {
      if (!m || typeof m !== 'object') return;
      if (m.t === 'join') {
        const pid = engine.join(m);
        if (!pid) return net.send(id, { t: 'full' });
        conns.forEach((p, c) => { if (p === pid && c !== id) { conns.delete(c); net.drop(c); } });
        conns.set(id, pid);
        net.send(id, { t: 'view', v: engine.view(pid) });
        return;
      }
      const pid = conns.get(id);
      if (!pid) return net.send(id, { t: 'rejoin' });
      if (m.t === 'act') engine.act(pid, m);
    },
    close(id) {
      const pid = conns.get(id);
      conns.delete(id);
      if (pid && ![...conns.values()].includes(pid)) engine.setOn(pid, false);
    },
  });
  const flush = () => { sendT = null; conns.forEach((pid, id) => net.send(id, { t: 'view', v: engine.view(pid) })); };
  function onChange(quiet) {
    if (!sendT) sendT = setTimeout(flush, quiet ? 90 : 0);
    clearTimeout(saveT);
    saveT = setTimeout(() => store.set('esc.host', engine.s), 400);
    render();
  }
  setInterval(() => engine.tick(), 250);

  // ---------- geluid (in de browser gemaakt, niets te downloaden) ----------
  const Snd = (() => {
    let ac = null;
    const ctx = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); } return ac; };
    const tone = (f, d, type, vol, at) => {
      const a = ctx(); if (!a || a.state !== 'running') return;
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + (at || 0);
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + 0.05);
    };
    return {
      unlock() { const a = ctx(); if (a && a.state === 'suspended') a.resume().catch(() => {}); },
      on: () => !!(ac && ac.state === 'running'),
      play(k) {
        if (k === 'ok') [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.16, i * 0.09));
        else if (k === 'wrong') { tone(140, 0.45, 'sawtooth', 0.2); tone(98, 0.5, 'square', 0.12, 0.05); }
        else if (k === 'tap') tone(660, 0.06, 'square', 0.05);
        else if (k === 'hint') { tone(880, 0.12, 'sine', 0.12); tone(1175, 0.18, 'sine', 0.12, 0.1); }
        else if (k === 'stage' || k === 'intro') { tone(196, 0.9, 'sine', 0.14); tone(294, 0.9, 'sine', 0.1, 0.15); }
        else if (k === 'taunt') tone(330, 0.3, 'triangle', 0.1);
        else if (k === 'tick') tone(1000, 0.04, 'square', 0.05);
        else if (k === 'won') [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.6, 'triangle', 0.16, i * 0.13));
        else if (k === 'lost') [392, 330, 262, 196, 131].forEach((f, i) => tone(f, 0.7, 'sawtooth', 0.14, i * 0.22));
      },
    };
  })();
  ['pointerdown', 'keydown'].forEach((e) => window.addEventListener(e, () => Snd.unlock(), true));

  // ---------- tekenen ----------
  const stageEl = $('#stage');
  let key = '', lastFx = 0, lastKlok = -1, typeT = null, lastTick = -1, penT = null, lastLeft = null;

  function renderTop() {
    const k = engine.s.phase;
    $('#info').innerHTML = k === 'lobby'
      ? '<span class="jonbmark">jonb<b>.</b>be</span> 📺 Afstandsbediening: druk op <kbd>OK</kbd> voor het menu'
      : netStatus === 'online' ? '' : '📡 Verbinding zoeken…';
    $('#code').textContent = code;
  }

  function qr(el) {
    if (!el || !window.QRCode) return;
    el.innerHTML = '';
    try { new window.QRCode(el, { text: joinUrl() + (jonbRoom ? '&j=' + jonbRoom : ''), width: 512, height: 512, colorDark: '#06141a', colorLight: '#eafff8', correctLevel: window.QRCode.CorrectLevel.M }); } catch (e) {}
  }

  // de QR-bibliotheek laadt op de achtergrond (zie index.html); is ze er, dan tekenen we de code alsnog
  window.ESC_QR = () => qr($('#qr'));

  const noteCol = (id) => ESC.COLS.find((c) => c.id === id).hex;
  function stageHTML(v) {
    const S = v.S, st = v.st;
    let body = '';
    if (S.type === 'code') body = `<div class="door"><div class="notes">${S.order.map((c, i) => `${i ? '<b>›</b>' : ''}<span style="--c:${noteCol(c)};--r:${[-4, 3, -2, 5][i]}deg">?</span>`).join('')}</div><div class="keypad" id="keypad">····</div></div>`;
    else if (S.type === 'sw') body = `<div class="fuse">${'ABCDE'.split('').map((l, i) => `<div class="s"><div class="tog" data-sw="${i}"></div>${l}<span class="lamp" data-lamp="${i}">UIT</span></div>`).join('')}</div>`;
    else if (S.type === 'seq') body = `<div class="col"><div class="things">${S.items.map((it) => `<div class="thing" data-k="${it.k}"><div class="k">${it.k}</div><div class="e">${it.e}</div><div class="n">${esc(it.n)}</div></div>`).join('')}</div><div class="slots" id="slots">${'<i></i>'.repeat(5)}</div></div>`;
    else if (S.type === 'knob') body = `<div class="wavewrap" id="wavewrap"><canvas id="wave"></canvas><div class="lock">● VASTHOUDEN…</div></div><div class="knobs">${S.knobs.map((n, i) => `<div>${esc(n)}<b><i data-kb="${i}"></i></b></div>`).join('')}</div>`;
    else if (S.type === 'pw') body = `<div class="term"><div class="dim">ITT-OS 4.2 · Instituut voor Toegepaste Tijdkunde</div><div>gebruiker: <b>prof. dr. H. van Dalen</b></div><div class="dim">laatste login: over 3 dagen</div><div>wachtwoord:</div><div class="in" id="pwin"><span class="cur"></span></div></div>`;
    else if (S.type === 'btn') body = `<div class="col" style="align-items:center"><div class="lamps">${ESC.COLS.map((c) => `<span data-l="${c.id}" style="--c:${c.hex}"></span>`).join('')}</div><div class="pips" id="pips">${'<i></i>'.repeat(st.seq.length)}</div></div>`;
    return `<div class="st-title">${esc(S.title)}</div><div class="st-goal">${esc(S.goal)}</div><div class="st-body">${body}</div><div id="sthint"></div>`;
  }

  function updateStage(v) {
    const S = v.S, st = v.st;
    if (S.type === 'code') { const k = $('#keypad'); if (k) { k.textContent = st.last || '····'; k.classList.toggle('err', !!st.last && !v.solved); } }
    else if (S.type === 'sw') st.sw.forEach((on, i) => { const t = stageEl.querySelector(`[data-sw="${i}"]`); if (t) t.classList.toggle('on', !!on); const l = stageEl.querySelector(`[data-lamp="${i}"]`); if (l) l.textContent = on ? 'AAN' : 'UIT'; });
    else if (S.type === 'seq') {
      stageEl.querySelectorAll('.thing').forEach((el) => el.classList.toggle('gone', st.seq.includes(el.dataset.k)));
      const sl = $('#slots'); if (sl) [...sl.children].forEach((el, i) => { el.textContent = st.seq[i] || ''; el.classList.toggle('f', !!st.seq[i]); });
    } else if (S.type === 'knob') {
      st.k.forEach((val, i) => { const b = stageEl.querySelector(`[data-kb="${i}"]`); if (b) b.style.width = val + '%'; });
      const w = $('#wavewrap'); if (w) w.classList.toggle('near', !!st.hold);
    } else if (S.type === 'pw') { const p = $('#pwin'); if (p) { p.innerHTML = esc(st.last) + '<span class="cur"></span>'; p.classList.toggle('err', !!st.last && !v.solved); } }
    else if (S.type === 'btn') { const p = $('#pips'); if (p) [...p.children].forEach((el, i) => el.classList.toggle('f', i < st.idx)); }
    const h = $('#sthint'); if (h) h.innerHTML = v.hint ? `<div class="st-hint">💡 ${esc(v.hint)}</div>` : '';
    let sv = stageEl.querySelector('.st-solved');
    if (v.solved && !sv) { sv = document.createElement('div'); sv.className = 'st-solved'; sv.textContent = '✓ OPGELOST'; stageEl.appendChild(sv); }
  }

  function render() {
    const v = engine.tv();
    const k = v.phase + '|' + (v.phase === 'play' ? v.stage : '');
    document.body.dataset.phase = v.phase;
    if (k !== key) {
      key = k;
      if (v.phase === 'lobby') {
        stageEl.innerHTML = `<div class="lobby"><div><h1>Tijd<b>scheur</b></h1>
          <p class="tag">Er zit een scheur in de tijd en jullie hebben twintig minuten om hem te dichten. Iedereen krijgt andere aanwijzingen op zijn telefoon. Alleen samen komen jullie eruit.</p>
          <ol><li>Scan de QR-code met je telefoon</li><li>Wie het eerst binnen is, start de missie 👑</li><li>Lees je aanwijzingen hardop voor. Of lieg erover, ook leuk.</li></ol></div>
          <div class="joinbox"><div class="qr" id="qr"></div><div class="url">${esc(joinUrl().replace(/^https?:\/\//, ''))}</div><div class="c">${code}</div></div></div>`;
        qr($('#qr'));
      } else if (v.phase === 'intro') {
        stageEl.innerHTML = `<div class="intro"><div class="who">● KLOK</div>${engine.INTRO.map((x) => `<p>${esc(x)}</p>`).join('')}</div>`;
      } else if (v.phase === 'play') {
        stageEl.innerHTML = stageHTML(v);
      } else {
        const e = v.end;
        stageEl.innerHTML = `<div class="end ${e.won ? '' : 'lost'}"><div class="big">${e.won ? 'De scheur is dicht' : 'Opgeslokt'}</div>
          ${e.won ? `<div class="time">${mmss(e.left)} over</div><h2>${esc(e.rank)}</h2>` : ''}<p>${esc(e.line)}</p>
          <div class="stats"><div><b>${e.used.hint}</b>hints</div><div><b>${e.used.wrong}</b>fouten</div><div><b>${e.used.skip}</b>overgeslagen</div></div>
          <p>Druk op <kbd>OK</kbd> voor nog een keer, of start opnieuw op de telefoon van de spelleider 👑.</p></div>`;
      }
      renderTop();
    }
    if (v.phase === 'play') updateStage(v);

    // zijbalk
    $('#dots').innerHTML = Array.from({ length: v.n }, (_, i) => `<i class="${v.phase === 'play' && i === v.stage && !v.solved ? 'now' : (v.phase === 'won' || (v.phase === 'play' && (i < v.stage || (i === v.stage && v.solved)))) ? 'done' : ''}"></i>`).join('');
    $('#crew').innerHTML = v.players.length ? v.players.map((p) => `<span class="${p.on ? '' : 'off'}" style="--c:${esc(p.color)}"><i>${esc(p.avatar)}</i>${esc(p.name)}${p.gm ? ' 👑' : ''}</span>`).join('') : '<span class="off">Nog niemand binnen</span>';
    if (v.klok.n !== lastKlok) { lastKlok = v.klok.n; typeOut(v.klok.x || (v.phase === 'lobby' ? 'Goedenavond. Ik ben KLOK. Ik wacht hier wel. De scheur wacht niet.' : '')); }
    if (v.fx.n !== lastFx) {
      lastFx = v.fx.n;
      Snd.play(v.fx.k);
      if (v.fx.k === 'wrong') { flash('bad'); stageEl.classList.remove('shake'); void stageEl.offsetWidth; stageEl.classList.add('shake'); }
      if (v.fx.k === 'ok' || v.fx.k === 'won') flash('good');
    }
    // strafseconden laten zien
    const left = v.left;
    if (lastLeft != null && v.phase === 'play' && lastLeft - left > 4000) { const p = $('#pen'); p.textContent = '−' + Math.round((lastLeft - left) / 5000) * 5 + ' s'; clearTimeout(penT); penT = setTimeout(() => { p.textContent = ''; }, 2500); }
    lastLeft = left;
    $('#overlay').hidden = !(v.phase === 'play' && v.paused);
    clock();
  }
  function flash(c) { document.body.classList.remove('bad', 'good'); void document.body.offsetWidth; document.body.classList.add(c); setTimeout(() => document.body.classList.remove(c), 800); }
  function typeOut(x) {
    const el = $('#say');
    clearInterval(typeT);
    let i = 0;
    el.textContent = '';
    typeT = setInterval(() => { i += 2; el.textContent = x.slice(0, i); if (i >= x.length) clearInterval(typeT); }, 28);
  }

  // ---------- klok, intro, golf en lampen: lopen zelf door ----------
  function clock() {
    const s = engine.s, left = engine.timeLeft();
    $('#time').textContent = mmss(s.phase === 'lobby' || s.phase === 'intro' ? engine.TOTAL : left);
    $('#timer').classList.toggle('low', s.phase === 'play' && left < 60000);
    document.documentElement.style.setProperty('--grow', s.phase === 'play' || s.phase === 'lost' ? (1 - left / engine.TOTAL).toFixed(3) : s.phase === 'won' ? '0' : '0.15');
    if (s.phase === 'play' && !s.paused && left < 60000) { const sec = Math.ceil(left / 1000); if (sec !== lastTick) { lastTick = sec; Snd.play('tick'); } }
    if (s.phase === 'intro') {
      const ps = stageEl.querySelectorAll('.intro p'), el = Date.now() - s.introAt;
      ps.forEach((p, i) => p.classList.toggle('on', el > 600 + i * (engine.INTRO_MS / 3.2)));
    }
  }
  setInterval(clock, 200);

  function frame() {
    const s = engine.s;
    if (s.phase === 'play' && s.st) {
      const S = ESC.STAGES[s.stage];
      if (S.type === 'knob') drawWave(s.st);
      if (S.type === 'btn') {
        // de scheur laat de volgorde zien: elke kleur even aan, dan een pauze, en opnieuw
        const step = 760, gap = 1700, total = s.st.seq.length * step + gap, t = Date.now() % total, i = Math.floor(t / step);
        const lit = !s.st.solved && i < s.st.seq.length && t % step < 520 ? s.st.seq[i] : null;
        stageEl.querySelectorAll('[data-l]').forEach((el) => el.classList.toggle('lit', el.dataset.l === lit));
      }
    }
    requestAnimationFrame(frame);
  }
  function drawWave(st) {
    const c = document.getElementById('wave');
    if (!c) return;
    const w = c.clientWidth, h = c.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
    if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    const g = c.getContext('2d');
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, w, h);
    g.strokeStyle = 'rgba(190,255,240,.08)'; g.lineWidth = 1;
    for (let x = 0; x < w; x += w / 12) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    const line = (k, col, lw, dash) => {
      const A = (0.15 + 0.8 * k[0] / 100) * h * 0.46, F = 1 + 5 * k[1] / 100, P = (k[2] / 100) * Math.PI * 2;
      g.beginPath(); g.setLineDash(dash || []); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round';
      for (let x = 0; x <= w; x += 3) { const y = h / 2 - A * Math.sin((x / w) * Math.PI * 2 * F + P); if (x) g.lineTo(x, y); else g.moveTo(x, y); }
      g.stroke(); g.setLineDash([]);
    };
    line(st.target, 'rgba(255,182,39,.9)', Math.max(3, h / 110), [h / 30, h / 40]);
    line(st.k, st.hold ? '#ffffff' : '#2ff3c0', Math.max(4, h / 80));
  }
  requestAnimationFrame(frame);

  // ---------- afstandsbediening ----------
  if (window.JONB) {
    const J = window.JONB;
    const sure = (title, sub, emoji, label, act) => J.menu({ title, sub, items: [{ emoji, label, act }, { emoji: '✕', label: 'Toch niet' }], focus: 1 });
    const open = (last) => {
      Snd.unlock();
      const s = engine.s, items = [];
      let title = 'Tijdscheur', sub = '';
      if (s.phase === 'lobby') {
        const n = engine.active().length;
        title = 'Klaar voor de missie?';
        sub = n ? `${n} ${n === 1 ? 'speler doet' : 'spelers doen'} mee.` : 'Scan eerst de QR-code met je telefoon om mee te doen.';
        items.push({ emoji: '▶️', label: 'Start de missie', note: n ? '' : 'nog geen spelers', disabled: !n, act: () => engine.start() });
      } else if (s.phase === 'intro') {
        items.push({ emoji: '⏩', label: 'Intro overslaan', act: () => engine.begin() });
      } else if (s.phase === 'play') {
        title = s.paused ? 'Pauze' : 'Spelleider';
        items.push({ emoji: s.paused ? '▶️' : '⏸️', label: s.paused ? 'Hervatten' : 'Pauze', act: () => engine.pause() });
        if (!s.paused) {
          items.push({ emoji: '💡', label: 'Hint', note: '−45 s', act: () => engine.hint() });
          items.push({ emoji: '⏭️', label: 'Puzzel overslaan', note: '−2 min', act: () => sure('Puzzel overslaan?', 'Dat kost twee minuten.', '⏭️', 'Ja, overslaan', () => engine.skip()) });
        }
        items.push({ emoji: '🛑', label: 'Stoppen', act: () => sure('Missie stoppen?', 'Iedereen gaat terug naar de lobby.', '🛑', 'Ja, stoppen', () => engine.lobby()) });
      } else {
        title = s.phase === 'won' ? 'Gelukt!' : 'Opgeslokt';
        items.push({ emoji: '🔁', label: 'Nog een keer', act: () => engine.lobby() });
      }
      const home = J.homeItem();
      home.label = 'Terug naar het menu';
      if (s.phase === 'play') home.act = () => sure('Terug naar het menu?', 'De missie wordt bewaard: kom je terug, dan staat hij gepauzeerd klaar.', '↩', 'Naar het menu', J.leave);
      items.push(home, { emoji: '✕', label: 'Sluiten' });
      J.menu({ title, sub, items, focus: last ? items.length - 2 : 0 });
    };
    J.init({ id: 'escape', onOk: () => open(false), onBack: () => open(true) });
  }

  render();
  renderTop();
  window.ESC_TV = { engine, code };
})();
