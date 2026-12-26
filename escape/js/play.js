/* Tijdscheur – de telefoon: jouw aanwijzingen (alleen jij ziet ze) en de knoppen van de puzzel. */
(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (x) => String(x == null ? '' : x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const params = new URLSearchParams(location.search);
  const LOCAL = ESC.Net.LOCAL;
  const J = window.JONB || null;
  // in de lokale testmodus is elk tabblad een eigen speler
  const box = LOCAL ? sessionStorage : localStorage;
  const store = {
    get(k, d) { try { const v = box.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { box.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  const mmss = (ms) => { const s = Math.ceil(Math.max(0, ms) / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const AVATARS = J ? J.AVATARS : ['🦊', '🐸', '🐼', '🦄', '🐙', '🤖', '👽', '🧙'];

  let token = store.get('esc.token', null);
  if (!token) { token = Math.random().toString(36).slice(2) + Date.now().toString(36); store.set('esc.token', token); }
  // één profiel voor alle spellen van jonb.be
  let profile = (!LOCAL && J && J.profile()) || store.get('esc.profile', null);
  const saveProfile = () => { store.set('esc.profile', profile); if (!LOCAL && J) try { J.profile(profile); } catch (e) {} };

  let code = (params.get('c') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  let follow = null;
  if (J) try { follow = J.phone('escape', code); } catch (e) {}
  // de telefoon voelt levend: knoppen veren, tikjes, trillen, confetti (JONB.feel)
  const F = J && J.feel ? J.feel.on() : null;
  let seen = '';

  let client = null, view = null, viewAt = 0, status = 'idle', key = '', full = false, editing = false, lastFx = 0, hintArm = 0, knobT = 0, knobTouch = 0;
  const screen = $('#screen');

  function connect() {
    if (client) client.destroy();
    view = null; key = ''; full = false;
    if (follow) follow.setCode(code);
    try { history.replaceState(null, '', location.pathname + '?c=' + code + (LOCAL ? '&local=1' : '')); } catch (e) {}
    const hello = () => client.send({ t: 'join', token, name: profile.name, avatar: profile.avatar, color: profile.color });
    client = ESC.Net.createClient(code, {
      status(s) { status = s; banner(); if (!view) render(); },
      open() { hello(); },
      data(m) {
        if (!m) return;
        if (m.t === 'rejoin') return hello();
        if (m.t === 'full') { full = true; return render(); }
        if (m.t === 'view') { view = m.v; viewAt = Date.now(); render(); }
      },
    });
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {}); } catch (e) {}
  }
  const act = (a, extra) => client && client.send(Object.assign({ t: 'act', a }, extra || {}));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && client) client.kick(); });

  function banner() {
    const b = $('#banner');
    const bad = client && view && status !== 'open';
    b.hidden = !bad;
    if (bad) b.textContent = status === 'detour' ? 'Verbinden via een omweg…' : 'Verbinding kwijt, ik probeer het opnieuw…';
  }

  // ---------- schermen ----------
  function askCode(msg) {
    screen.innerHTML = `<div class="bar"><div class="logo">Tijd<b>scheur</b></div></div><h1>Welke TV?</h1><p>Typ de code van 4 letters die op de TV staat.</p>
      <input type="text" id="code" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="····"><p style="color:var(--red)">${esc(msg || '')}</p><button class="btn" id="go">Verder</button>`;
    const go = () => { const c = $('#code').value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length !== 4) return askCode('Dat is geen code van 4 letters.'); code = c; start(); };
    $('#go').onclick = go;
    $('#code').onkeydown = (e) => { if (e.key === 'Enter') go(); };
  }
  function profileForm() {
    const p = profile || {};
    let av = p.avatar || AVATARS[Math.floor(Math.random() * AVATARS.length)];
    screen.innerHTML = `<div class="bar"><div class="logo">Tijd<b>scheur</b></div></div><h1>Wie ben jij?</h1>
      <input type="text" class="plain" id="name" maxlength="14" placeholder="Je naam" value="${esc(p.name || '')}" autocomplete="nickname">
      <div class="grid">${AVATARS.map((a) => `<button data-av="${a}">${a}</button>`).join('')}</div><button class="btn" id="go">Klaar</button>`;
    const paint = () => screen.querySelectorAll('[data-av]').forEach((b) => b.classList.toggle('on', b.dataset.av === av));
    screen.querySelectorAll('[data-av]').forEach((b) => (b.onclick = () => { av = b.dataset.av; paint(); }));
    paint();
    $('#go').onclick = () => {
      const name = $('#name').value.trim();
      if (!name) return $('#name').focus();
      profile = { name: name.slice(0, 14), avatar: av, color: p.color || undefined };
      saveProfile();
      const was = editing;
      editing = false;
      if (was && client && view) { act('profile', profile); key = ''; render(); } else start();
    };
  }
  function start() {
    if (!code) return askCode();
    if (!profile) return profileForm();
    connect();
    render();
  }

  const head = (v) => `<div class="bar"><div class="logo">Tijd<b>scheur</b></div><div class="t" id="t">${mmss(v.left)}</div>${v.phase === 'play' && v.me && v.me.gm ? '<button class="jb-pz" id="pause" aria-label="Pauze"></button>' : ''}</div>`;

  function controls(v) {
    const c = v.ctl || {};
    if (v.type === 'code') return `<input type="tel" id="in" maxlength="4" inputmode="numeric" autocomplete="off" placeholder="····"><button class="btn" data-go="code">Open de deur</button>`;
    if (v.type === 'sw') return `<div class="sws">${'ABCDE'.split('').map((l, i) => `<button data-sw="${i}">${l}</button>`).join('')}</div><button class="btn" data-go="lever">Haal de hendel over</button>`;
    if (v.type === 'seq') return `<div class="picks">${c.items.map((it) => `<button data-pick="${it.k}"><b>${it.k}</b><i>${it.e}</i>${esc(it.n)}</button>`).join('')}</div>
      <div class="seq" id="seq"></div><div class="row"><button class="btn ghost" data-go="undo" style="flex:0 0 30%">⌫</button><button class="btn" data-go="send">Stuur terug</button></div>`;
    if (v.type === 'knob') return c.mine.map((i) => `<div class="knob"><b>${esc(c.names[i])}</b><input type="range" min="0" max="100" value="${c.k[i]}" data-knob="${i}"></div>`).join('')
      + (c.mine.length < 3 ? '<p>De andere knoppen zitten bij je teamgenoten. Kijk samen naar de TV.</p>' : '<p>Kijk naar de TV: maak de groene golf gelijk aan de stippellijn.</p>');
    if (v.type === 'pw') return `<input type="text" id="in" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="WACHTWOORD"><button class="btn" data-go="pw">Log in</button>`;
    if (v.type === 'btn') return `<div class="pips" id="pips">${'<i></i>'.repeat(c.len)}</div><div class="bigbtns">${c.mine.map((k) => `<button data-btn="${k.id}" style="--c:${k.hex}">${k.name}</button>`).join('')}</div>
      <p>De volgorde staat op de TV. ${c.mine.length < 4 ? 'De andere kleuren zitten bij je teamgenoten.' : ''}</p>`;
    return '';
  }

  function wire(v) {
    const sendIn = (a) => { const el = $('#in'); if (!el || !el.value.trim()) return el && el.focus(); act(a, { v: el.value.trim() }); };
    screen.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => {
      const g = b.dataset.go;
      if (g === 'code' || g === 'pw') return sendIn(g);
      act(g);
    }));
    const inp = $('#in');
    if (inp) inp.onkeydown = (e) => { if (e.key === 'Enter') sendIn(v.type); };
    screen.querySelectorAll('[data-sw]').forEach((b) => (b.onclick = () => act('sw', { i: +b.dataset.sw })));
    screen.querySelectorAll('[data-pick]').forEach((b) => (b.onclick = () => act('pick', { k: b.dataset.pick })));
    screen.querySelectorAll('[data-btn]').forEach((b) => (b.onclick = () => act('btn', { c: b.dataset.btn })));
    screen.querySelectorAll('[data-knob]').forEach((r) => {
      const send = () => { knobTouch = Date.now(); const t = Date.now(); if (t - knobT < 70) return; knobT = t; act('knob', { i: +r.dataset.knob, v: +r.value }); };
      r.oninput = send;
      r.onchange = () => { knobT = 0; send(); };
    });
    const h = $('#hint');
    if (h) h.onclick = () => {
      if (Date.now() - hintArm < 4000) { hintArm = 0; act('hint'); return; }
      hintArm = Date.now();
      h.textContent = 'Zeker weten? Tik nog een keer (−45 s)';
      setTimeout(() => { if (hintArm && Date.now() - hintArm >= 4000) { hintArm = 0; key = ''; render(); } }, 4100);
    };
    const pz = $('#pause'); if (pz) pz.onclick = () => { if (view.paused) pauseMenu(); else act('pause'); };
  }

  // pauze en terug: hetzelfde menu als in de andere spellen (jonb.js)
  if (J) J.style();
  function pauseMenu() {
    const v = view;
    if (!J || !v || !v.me) return;
    const on = v.phase === 'play' && !!v.paused;
    if (!v.me.gm) return J.pauzeGast(on);
    const go = (a) => () => { act('pause'); act(a); };
    J.pauzeSync(on, () => ({ phone: true, resume: () => act('pause'), hint: v.hintsLeft ? { note: '−45 s', act: go('hint') } : null,
      skip: { label: 'Puzzel overslaan', act: go('skip'), sure: 'Dat kost twee minuten.' }, stop: { act: go('stop'), sure: 'Iedereen gaat terug naar de start van de missie.' } }));
  }
  if (J) J.terug(() => {
    if (editing) { editing = false; key = ''; return render(); }
    if (view && view.me && view.me.gm && view.phase === 'play') return act('pause');
    J.verlaat();
  });

  function update(v) {
    const c = v.ctl || {};
    if (v.type === 'sw') screen.querySelectorAll('[data-sw]').forEach((b) => b.classList.toggle('on', !!c.sw[+b.dataset.sw]));
    if (v.type === 'seq') {
      screen.querySelectorAll('[data-pick]').forEach((b) => { b.disabled = c.seq.includes(b.dataset.pick); });
      const s = $('#seq'); if (s) s.textContent = c.seq || '· · · · ·';
    }
    if (v.type === 'knob' && Date.now() - knobTouch > 600) screen.querySelectorAll('[data-knob]').forEach((r) => { r.value = c.k[+r.dataset.knob]; });
    if (v.type === 'btn') { const p = $('#pips'); if (p) [...p.children].forEach((el, i) => el.classList.toggle('f', i < c.idx)); }
  }

  function render() {
    banner();
    if (!code) return askCode();
    if (!profile || editing) return profileForm();
    if (full) { screen.innerHTML = `<div class="center"><h1>De kamer zit vol</h1><p>Er passen maximaal 8 schoonmakers in het lab. De rest mag toekijken en ongevraagd advies geven.</p></div>`; return; }
    if (!view) { screen.innerHTML = `<div class="center"><div class="ava">🌀</div><h1>Verbinden…</h1><p>TV <b>${esc(code)}</b>${status === 'nohost' ? '<br>Ik vind die TV niet. Klopt de code?' : ''}</p><button class="btn ghost small" id="other">Andere code</button></div>`; $('#other').onclick = () => { if (client) client.destroy(); client = null; code = ''; askCode(); }; return; }
    const v = view, me = v.me || {};
    const k = [v.phase, v.stage, v.type, v.solved, v.paused, me.gm, v.hint, v.hintsLeft, (v.clues || []).map((c) => c.t).join(','), v.ctl && v.ctl.mine ? JSON.stringify(v.ctl.mine) : '', v.count, v.gmName, me.name, me.avatar].join('|');
    if (k !== key) {
      key = k; hintArm = 0;
      // een nieuw moment in het spel: laat het voelen
      const now = [v.phase, v.stage, !!v.solved].join('|'), fresh = now !== seen && seen !== '';
      if (F && now !== seen) setTimeout(() => F.enter(screen), 0);
      if (F && fresh) {
        const e = v.end || {};
        if (v.phase === 'end') e.won ? F.win() : F.bad('');
        else if (v.phase === 'play' && v.solved) F.ok();
        else if (v.phase === 'play' || v.phase === 'intro') F.pick('');
      }
      seen = now;
      if (v.phase === 'lobby') {
        screen.innerHTML = `<div class="bar"><div class="logo">Tijd<b>scheur</b></div></div><div class="center"><div class="ava" style="--c:${esc(me.color || '')}">${esc(me.avatar || '🙂')}</div><h1>${esc(me.name)}</h1>
          <p>Je bent binnen. ${v.count} ${v.count === 1 ? 'schoonmaker' : 'schoonmakers'} in het lab.</p>
          ${me.gm ? '<button class="btn" data-go="start">▶ Start de missie</button><p>Jij bent de spelleider 👑. Start als iedereen binnen is. Alleen spelen kan ook.</p>' : `<p>Wacht tot <b>${esc(v.gmName)}</b> 👑 de missie start.</p>`}
          <button class="btn ghost small" id="edit">Naam of poppetje wijzigen</button></div>`;
        $('#edit').onclick = () => { editing = true; render(); };
      } else if (v.phase === 'intro') {
        screen.innerHTML = `${head(v)}<div class="center"><div class="ava">📺</div><h1>Kijk naar de TV</h1><p>KLOK legt uit wat er aan de hand is. Straks krijg jij hier aanwijzingen die alleen jij ziet.</p>${me.gm ? '<button class="btn ghost small" data-go="begin">Intro overslaan</button>' : ''}</div>`;
      } else if (v.phase === 'play') {
        const clues = v.clues || [];
        screen.innerHTML = `${head(v)}<div class="step">Puzzel ${v.stage + 1} van ${v.n}</div><h1>${esc(v.title)}</h1><p class="goal">${esc(v.goal)}</p>
          ${v.paused ? '<div class="solved">⏸ Pauze</div>' : v.solved ? '<div class="solved">✓ Opgelost!</div>' : `
          ${clues.length ? `<div class="only">👁 Alleen jij ziet dit. Lees het voor aan de rest.</div>` : ''}
          ${clues.map((c) => `<div class="clue" style="${c.c ? '--c:' + ESC_COL(c.c) : ''}"><b>${esc(c.t)}</b>${esc(c.x)}</div>`).join('')}
          ${v.hint ? `<div class="hintbox">💡 ${esc(v.hint)}</div>` : ''}
          <div class="ctl">${controls(v)}</div>`}
          <div class="foot">${v.paused || v.solved ? '' : `<button class="btn ghost small" id="hint" ${v.hintsLeft ? '' : 'disabled'}>${v.hintsLeft ? '💡 Hint (kost 45 s)' : 'Geen hints meer'}</button>`}</div>`;
      } else {
        const e = v.end;
        screen.innerHTML = `<div class="bar"><div class="logo">Tijd<b>scheur</b></div></div><div class="center"><div class="ava">${e.won ? '🎉' : '🌀'}</div><h1>${e.won ? 'De scheur is dicht!' : 'Opgeslokt'}</h1>
          ${e.won ? `<p><b style="color:var(--text);font-size:1.4rem">${mmss(e.left)} over</b><br>${esc(e.rank)}</p>` : ''}<p>${esc(e.line)}</p>
          ${me.gm ? '<button class="btn" data-go="again">🔁 Nog een keer</button>' : `<p>Wacht op <b>${esc(v.gmName)}</b> 👑 voor nog een ronde.</p>`}</div>`;
      }
      wire(v);
    }
    pauseMenu();
    if (v.phase === 'play' && !v.solved && !v.paused) update(v);
    if (v.fx && v.fx.n !== lastFx) {
      const first = lastFx === 0;
      lastFx = v.fx.n;
      if (!first) {
        if (v.fx.k === 'wrong') { document.body.classList.remove('bad'); void document.body.offsetWidth; document.body.classList.add('bad'); if (F) F.bad(); else try { navigator.vibrate && navigator.vibrate([80, 40, 80]); } catch (e) {} const i = $('#in'); if (i) i.value = ''; }
        if (v.fx.k === 'ok' && !F) try { navigator.vibrate && navigator.vibrate(60); } catch (e) {}
      }
    }
    tick();
  }
  const ESC_COL = (id) => ({ r: '#ff5d73', b: '#4cc9f0', y: '#ffd23f', g: '#3ddc97' }[id] || '#c9b98a');

  function tick() {
    const t = document.getElementById('t');
    if (!t || !view) return;
    const left = view.run ? view.left - (Date.now() - viewAt) : view.left;
    t.textContent = mmss(left);
    t.classList.toggle('low', view.phase === 'play' && left < 60000);
  }
  setInterval(tick, 250);

  start();
})();
