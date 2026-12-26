/* Tijdscheur – de kamer (puzzels en teksten) en de spelleiding. Draait op de TV.
   Een puzzel toevoegen of aanpassen: zie STAGES. Elke puzzel heeft
     clues  aanwijzingen die over de telefoons verdeeld worden (iedereen krijgt andere)
     hints  twee hints, kosten tijd
     init   beginstand,  act  wat een tik op een telefoon doet,  ctl  wat een telefoon te zien krijgt */
(function (root) {
  const ESC = (root.ESC = root.ESC || {});

  const TOTAL = 20 * 60 * 1000;
  const COST = { hint: 45000, skip: 120000, wrong: 20000, slip: 10000 };
  const INTRO_MS = 21000;
  const SOLVED_MS = 2600;
  const MAX_PLAYERS = 8;

  const COLS = [
    { id: 'r', name: 'rood', hex: '#ff5d73' },
    { id: 'b', name: 'blauw', hex: '#4cc9f0' },
    { id: 'y', name: 'geel', hex: '#ffd23f' },
    { id: 'g', name: 'groen', hex: '#3ddc97' },
  ];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const circ = (a, b) => { const d = Math.abs(a - b) % 100; return Math.min(d, 100 - d); };

  const INTRO = [
    'Goedenavond, nachtploeg. Ik ben KLOK, de computer van dit lab. Slecht nieuws: professor Van Dalen heeft de tijdmachine aan laten staan.',
    'Er zit nu een scheur in de tijd, midden in het lab. Hij groeit. Over twintig minuten past heel Zoetermeer erin.',
    'Jullie zijn de schoonmakers, dat weet ik. Maar jullie zijn ook de enigen hier die nog leven. Ieder krijgt andere aanwijzingen op zijn telefoon. Praat met elkaar.',
  ];
  const WRONG = [
    'Fout. Daar gaan weer twintig seconden van jullie korte leven.',
    'Nee. De professor was ook zo zeker van zijn zaak.',
    'Fout. Ik noteer het voor de nabestaanden.',
    'Helaas. De scheur vond het wel grappig.',
    'Mis. Zal ik alvast een rouwadvertentie opstellen?',
    'Fout. Jullie voorgangers deden dit sneller. Die zijn nu wel dood, maar toch.',
  ];
  const TAUNTS = [
    [10 * 60000, 'Nog tien minuten. De scheur heeft zojuist de fietsenstalling opgegeten.'],
    [5 * 60000, 'Nog vijf minuten. Ik heb jullie baas vast gemaild dat jullie morgen niet komen.'],
    [2 * 60000, 'Twee minuten. Als iemand nog iets wil opbiechten: nu.'],
    [60000, 'Eén minuut. Het was me een… nou ja. Het was.'],
  ];

  const STAGES = [
    {
      id: 'deur', type: 'code', title: 'De deur',
      goal: 'Toets de code van vier cijfers in.',
      intro: 'De deur naar het lab zit op slot. De code staat op vier gekleurde briefjes. Die hebben jullie gelukkig net van het prikbord gejat.',
      win: 'De deur is open. Binnen ruikt het naar ozon en aangebrande stagiair.',
      order: ['y', 'r', 'g', 'b'], answer: '1497',
      clues: [
        { t: 'Rood briefje', c: 'r', x: 'Aantal vingers dat professor Van Dalen nog aan zijn linkerhand heeft sinds het incident met de tijdcentrifuge: 4.' },
        { t: 'Blauw briefje', c: 'b', x: 'Aantal stagiairs dat dit jaar is zoekgeraakt in de veertiende eeuw: 7. HR noemt het natuurlijk verloop.' },
        { t: 'Geel briefje', c: 'y', x: 'Aantal keren dat de brandweer vandaag is gebeld: 1. Daarna namen ze niet meer op.' },
        { t: 'Groen briefje', c: 'g', x: 'Aantal levens van de labkat: 9. Waren er 9. Het ligt ingewikkeld.' },
      ],
      hints: ['Elke kleur hoort bij één cijfer. Zet de cijfers in de volgorde van de kleuren op de TV.', 'Geel 1, rood 4, groen 9, blauw 7.'],
      init: () => ({ last: '' }),
      act(st, m) {
        if (m.a !== 'code') return null;
        const v = String(m.v || '').replace(/\D/g, '').slice(0, 4);
        if (v.length !== 4) return null;
        st.last = v;
        return v === this.answer ? 'solved' : 'wrong';
      },
      ctl: () => ({}),
    },
    {
      id: 'stroom', type: 'sw', title: 'De zekeringkast',
      goal: 'Zet de juiste schakelaars aan en haal de hendel over.',
      intro: 'De stroom is uitgevallen. In de zekeringkast zitten vijf schakelaars. Zet de goede aan. De foute zijn nogal definitief.',
      win: 'Licht! O. Nu zien jullie ook wat er op de vloer ligt. Niet naar kijken.',
      answer: [0, 0, 1, 1, 1],
      clues: [
        { t: 'Sticker op de kast', x: 'Schakelaar D moet AAN. Daar hangt de vriezer met "monsters" aan. Niemand wil dat die ontdooien.' },
        { t: 'Briefje van de nachtploeg', x: 'Schakelaar B moet UIT. Daar zit de stagiair nog aan vast. Lang verhaal.' },
        { t: 'Handleiding, pagina 3', x: 'Als C aan staat, moet E ook aan. Anders smelt de koffieautomaat, en dan is het hier pas echt een ramp.' },
        { t: 'Waarschuwing', x: 'A en E mogen nooit samen aan. Vraag maar aan de vorige nachtploeg. O nee, dat kan niet meer.' },
        { t: 'Handleiding, pagina 1', x: 'Er moeten er precies DRIE aan staan. Twee is te weinig, vier is een krater.' },
        { t: 'Briefje met een doodskop', x: 'A en B mogen nooit samen aan. De doodskop op het briefje lacht.' },
      ],
      hints: ['Begin met wat zeker is: D aan, B uit. Dan moeten er nog twee bij.', 'C, D en E aan. De rest uit.'],
      init: () => ({ sw: [0, 0, 0, 0, 0] }),
      act(st, m) {
        if (m.a === 'sw') { const i = m.i | 0; if (i >= 0 && i < 5) st.sw[i] = st.sw[i] ? 0 : 1; return 'ok'; }
        if (m.a === 'lever') return st.sw.join('') === this.answer.join('') ? 'solved' : 'wrong';
        return null;
      },
      ctl: (st) => ({ sw: st.sw }),
    },
    {
      id: 'tijdlijn', type: 'seq', title: 'Terug naar afzender',
      goal: 'Stuur ze terug, van oud naar nieuw.',
      intro: 'Er is van alles door de scheur gekomen. Stuur ze terug van oud naar nieuw, anders krijg ik een paradox en jullie hoofdpijn.',
      win: 'Allemaal terug. De mammoet nam de koffieautomaat mee. Dat verklaart later een hoop.',
      items: [
        { k: 'A', e: '📱', n: 'Nokia 3310' },
        { k: 'B', e: '🦣', n: 'Mammoet' },
        { k: 'C', e: '⚔️', n: 'Legionair' },
        { k: 'D', e: '🦖', n: 'T. rex' },
        { k: 'E', e: '😷', n: 'Pestdokter' },
      ],
      answer: 'DBCEA',
      clues: [
        { t: 'Meting: T. rex', x: 'De T. rex is 66 miljoen jaar te laat voor zijn afspraak en is daar pissig over.' },
        { t: 'Meting: mammoet', x: 'De mammoet komt uit 12 000 voor Christus. Hij heeft al drie bureaustoelen opgegeten.' },
        { t: 'Meting: legionair', x: 'De legionair zegt dat het 52 voor Christus is en vraagt waar de barbaren wonen. We hebben hem naar de afdeling marketing gestuurd.' },
        { t: 'Meting: pestdokter', x: 'De pestdokter komt uit 1349. Hij vindt onze kantine "herkenbaar".' },
        { t: 'Meting: Nokia', x: 'De Nokia 3310 komt uit het jaar 2000. Batterij nog 94 procent. Het is het enige hier dat werkt.' },
        { t: 'Protocol', x: 'Terugsturen moet van OUD naar NIEUW. Andersom wordt iemand zijn eigen opa, en daar heeft niemand vanavond zin in.' },
      ],
      hints: ['Vergelijk de jaartallen op jullie telefoons. De oudste gaat eerst.', 'T. rex, mammoet, legionair, pestdokter, Nokia.'],
      init: () => ({ seq: '' }),
      act(st, m) {
        if (m.a === 'pick') { const k = String(m.k || ''); if (/^[A-E]$/.test(k) && !st.seq.includes(k)) st.seq += k; return 'ok'; }
        if (m.a === 'undo') { st.seq = st.seq.slice(0, -1); return 'ok'; }
        if (m.a === 'send') { if (st.seq.length !== 5) return null; const ok = st.seq === this.answer; if (!ok) st.seq = ''; return ok ? 'solved' : 'wrong'; }
        return null;
      },
      ctl(st) { return { seq: st.seq, items: this.items }; },
    },
    {
      id: 'golf', type: 'knob', title: 'De stabilisator',
      goal: 'Maak jullie golf gelijk aan de stippellijn.',
      intro: 'Nu de scheur zelf. Stem de stabilisator af: maak jullie golf gelijk aan de mijne. Ieder heeft zijn eigen knop. Communiceren, heet dat.',
      win: 'De frequentie klopt. Ik ben bijna trots. Bijna.',
      knobs: ['Hoogte', 'Aantal golven', 'Schuiven'],
      clues: [],
      hints: ['Eén tegelijk draaien. Eerst de hoogte van de golf, dan het aantal golven, dan schuiven.', 'Laat één iemand naar de TV kijken en roepen: hoger, lager, meer, minder.'],
      init() {
        const far = (t) => { let v; do { v = Math.round(Math.random() * 100); } while (Math.abs(v - t) < 28); return v; };
        const target = [25 + Math.round(Math.random() * 65), 15 + Math.round(Math.random() * 75), Math.round(Math.random() * 99)];
        return { k: [far(target[0]), far(target[1]), (target[2] + 50) % 100], target, hold: 0 };
      },
      act(st, m) {
        if (m.a !== 'knob') return null;
        const i = m.i | 0, v = Math.max(0, Math.min(100, Math.round(+m.v)));
        if (i < 0 || i > 2 || isNaN(v)) return null;
        st.k[i] = v;
        return 'quiet';
      },
      near(st) { return Math.abs(st.k[0] - st.target[0]) <= 5 && Math.abs(st.k[1] - st.target[1]) <= 5 && circ(st.k[2], st.target[2]) <= 5; },
      ctl(st, mine) { return { k: st.k, mine, names: this.knobs }; },
      share: 3,
    },
    {
      id: 'wachtwoord', type: 'pw', title: 'Het account van de professor',
      goal: 'Raad het wachtwoord van professor Van Dalen.',
      intro: 'Voor de laatste stap moet ik in het account van de professor. Hij is even niet bereikbaar. Of ooit.',
      win: 'Ik zit erin. Zijn zoekgeschiedenis vergeet ik nooit meer. Jullie hoeven het niet te weten.',
      answer: 'KEES53',
      clues: [
        { t: 'Dagboek van de professor', x: '"Vandaag is Kees overleden. Mijn eerste huisdier, mijn enige vriend. Een goudvis hoort niet in een magnetron, weet ik nu."' },
        { t: 'Verjaardagskaart', x: '"Lieve mam, gefeliciteerd met je zeventigste!" Gedateerd 14 maart 2023. De kaart is nooit verstuurd. Typisch.' },
        { t: 'Post-it op het scherm', x: 'WACHTWOORD: naam van mijn eerste huisdier + de laatste twee cijfers van het geboortejaar van mam. HOOFDLETTERS, GEEN SPATIE.' },
        { t: 'Personeelsdossier', x: 'Huisdieren op het werk: kat "Schrödinger" (status onduidelijk) en cavia "Proefpersoon 12". Geen van beide was zijn eerste.' },
        { t: 'Briefje van ICT', x: '"Nee, professor, niet weer welkom01." Daaronder, in een ander handschrift: "En ook niet je eigen geboortejaar, dat weet je zelf niet eens meer."' },
      ],
      hints: ['Je zoekt een naam en twee cijfers. De naam is van een goudvis.', 'KEES, en het geboortejaar van mam: 2023 min 70.'],
      init: () => ({ last: '' }),
      act(st, m) {
        if (m.a !== 'pw') return null;
        const v = String(m.v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
        if (!v) return null;
        st.last = v;
        return v === this.answer ? 'solved' : 'wrong';
      },
      ctl: () => ({}),
    },
    {
      id: 'scheur', type: 'btn', title: 'De scheur',
      goal: 'Druk de knoppen in de volgorde die de scheur laat zien.',
      intro: 'Laatste stap. Druk de knoppen in de volgorde die de scheur laat zien. Eén fout en we beginnen opnieuw. Geen druk.',
      win: 'Dicht. Hij is dicht. Ik had er eerlijk gezegd niet op gerekend.',
      clues: [],
      hints: ['Zeg hardop welke kleur je hebt. Laat één iemand de volgorde voorlezen van de TV.', 'Schrijf de volgorde op. Papier bestaat nog.'],
      init() { const seq = []; for (let i = 0; i < 6; i++) { let c; do { c = pick(COLS).id; } while (i && c === seq[i - 1]); seq.push(c); } return { seq, idx: 0 }; },
      act(st, m) {
        if (m.a !== 'btn') return null;
        if (m.c === st.seq[st.idx]) { st.idx++; return st.idx >= st.seq.length ? 'solved' : 'ok'; }
        st.idx = 0;
        return 'slip';
      },
      ctl(st, mine) { return { mine: mine.map((i) => COLS[i]), idx: st.idx, len: st.seq.length }; },
      share: 4,
    },
  ];

  const RANKS = [
    [8 * 60000, 'Tijdreizigers van het jaar', 'Zo snel dat de professor er jaloers op zou zijn. Als hij nog bestond.'],
    [4 * 60000, 'Bekwame nachtploeg', 'Netjes. Jullie mogen morgen gewoon weer komen dweilen.'],
    [60000, 'Op het nippertje', 'De fietsenstalling is weg, maar verder valt de schade mee.'],
    [0, 'Dat scheelde een schoonmaker', 'Zoetermeer bestaat nog. Nipt. Vertel dit aan niemand.'],
  ];

  // ---------------------------------------------------------------- spelleiding
  function Engine(opts) {
    const now = opts.now || (() => Date.now());
    const fresh = (code) => ({ v: 1, code, phase: 'lobby', players: {}, order: [], gm: null, stage: 0, st: null, left: TOTAL, endAt: 0, paused: false,
      klok: { n: 0, x: '' }, hint: '', hintN: 0, fx: { n: 0, k: '' }, used: { hint: 0, wrong: 0, skip: 0 }, taunt: 0, introAt: 0, rev: 0, savedAt: 0 });
    let s = fresh(opts.code);
    const E = { get s() { return s; }, STAGES, COLS, TOTAL, COST, INTRO, INTRO_MS };

    const stage = () => STAGES[s.stage];
    const say = (x) => { s.klok = { n: s.klok.n + 1, x }; };
    const fx = (k) => { s.fx = { n: s.fx.n + 1, k }; };
    E.timeLeft = () => (s.phase === 'play' && !s.paused ? Math.max(0, s.endAt - now()) : s.left);
    E.active = () => s.order.filter((id) => s.players[id] && s.players[id].on);
    E.changed = (quiet) => { s.rev++; s.left = E.timeLeft(); s.savedAt = now(); if (opts.onChange) opts.onChange(!!quiet); };

    /* wie krijgt wat: de aanwijzingen (of knoppen) gaan om de beurt rond, zodat iedereen iets anders heeft */
    function deal(count, pid) {
      const act = E.active(), idx = act.indexOf(pid), n = act.length;
      if (idx < 0 || !count) return [];
      const out = [];
      for (let i = 0; i < count; i++) if ((i + s.stage) % n === idx) out.push(i);
      if (!out.length) out.push((idx + s.stage) % count);
      return out;
    }

    E.restore = (saved) => {
      if (!saved || saved.v !== 1 || !saved.players) return false;
      s = Object.assign(fresh(saved.code), saved);
      Object.values(s.players).forEach((p) => { p.on = false; });
      if (s.phase === 'play') s.paused = true;
      if (s.phase === 'intro') s.introAt = now();
      return true;
    };

    E.join = ({ token, name, avatar, color }) => {
      token = String(token || '').slice(0, 64);
      name = String(name || '').trim().slice(0, 14) || 'Speler';
      avatar = String(avatar || '🙂').slice(0, 8);
      let p = Object.values(s.players).find((x) => x.token === token && token);
      if (!p) {
        if (s.order.length >= MAX_PLAYERS) return null;
        const id = 'p' + Math.random().toString(36).slice(2, 8);
        p = s.players[id] = { id, token };
        s.order.push(id);
      }
      p.name = name; p.avatar = avatar; p.color = /^#[0-9a-f]{6}$/i.test(color || '') ? color : (p.color || pick(COLS).hex); p.on = true;
      if (!s.gm || !s.players[s.gm] || !s.players[s.gm].on) s.gm = p.id;
      E.changed();
      return p.id;
    };
    E.setOn = (pid, on) => {
      const p = s.players[pid];
      if (!p || p.on === on) return;
      p.on = on;
      if (!on && s.gm === pid) { const a = E.active(); if (a.length) s.gm = a[0]; }
      E.changed();
    };

    function enter(i) {
      s.stage = i; s.st = STAGES[i].init(); s.hint = ''; s.hintN = 0;
      say(STAGES[i].intro); fx('stage');
    }
    function penalty(ms) { if (!s.paused) s.endAt -= ms; else s.left = Math.max(0, s.left - ms); }
    function solved() { s.st.solved = now(); say(stage().win); fx('ok'); }
    function finish(won) {
      s.left = E.timeLeft(); s.phase = won ? 'won' : 'lost'; s.paused = false;
      fx(won ? 'won' : 'lost');
      say(won ? 'De scheur is dicht. Zoetermeer is gered, al heeft niemand het gemerkt.' : 'De scheur heeft het lab opgeslokt. En jullie. En Zoetermeer. Het goede nieuws: in 1349 zoeken ze nog schoonmakers.');
    }

    E.start = () => { if (s.phase !== 'lobby' || !E.active().length) return; s.phase = 'intro'; s.introAt = now(); s.used = { hint: 0, wrong: 0, skip: 0 }; s.taunt = 0; s.left = TOTAL; fx('intro'); E.changed(); };
    E.begin = () => { if (s.phase !== 'intro') return; s.phase = 'play'; s.paused = false; s.endAt = now() + TOTAL; enter(0); E.changed(); };
    E.pause = () => {
      if (s.phase !== 'play') return;
      if (s.paused) { s.endAt = now() + s.left; s.paused = false; } else { s.left = E.timeLeft(); s.paused = true; }
      E.changed();
    };
    E.hint = () => {
      if (s.phase !== 'play' || s.paused || s.st.solved) return;
      const h = stage().hints;
      if (s.hintN >= h.length) return;
      s.hint = h[s.hintN++]; s.used.hint++; penalty(COST.hint); fx('hint');
      E.changed();
    };
    E.skip = () => { if (s.phase !== 'play' || s.paused || s.st.solved) return; s.used.skip++; penalty(COST.skip); solved(); E.changed(); };
    E.lobby = () => { const keep = { players: s.players, order: s.order, gm: s.gm }; s = Object.assign(fresh(s.code), keep); E.changed(); };

    E.act = (pid, m) => {
      const p = s.players[pid];
      if (!p || !m) return;
      const gm = pid === s.gm;
      if (m.a === 'start') return gm && E.start();
      if (m.a === 'begin') return gm && E.begin();
      if (m.a === 'pause') return gm && E.pause();
      if (m.a === 'skip') return gm && E.skip();
      if (m.a === 'stop') return gm && s.phase === 'play' && E.lobby();
      if (m.a === 'again') return gm && (s.phase === 'won' || s.phase === 'lost') && E.lobby();
      if (m.a === 'hint') return E.hint();
      if (m.a === 'profile') { if (s.phase === 'lobby') { p.name = String(m.name || p.name).trim().slice(0, 14) || p.name; p.avatar = String(m.avatar || p.avatar).slice(0, 8); E.changed(); } return; }
      if (s.phase !== 'play' || s.paused || s.st.solved) return;
      const S = stage();
      // knoppen die verdeeld zijn: alleen wie hem heeft mag eraan zitten
      if (S.share && (m.a === 'knob' || m.a === 'btn')) {
        const mine = deal(S.share, pid);
        const i = m.a === 'knob' ? m.i | 0 : COLS.findIndex((c) => c.id === m.c);
        if (!mine.includes(i)) return;
      }
      const r = S.act(s.st, m);
      if (!r) return;
      if (r === 'solved') solved();
      else if (r === 'wrong') { s.used.wrong++; penalty(COST.wrong); say(pick(WRONG)); fx('wrong'); }
      else if (r === 'slip') { s.used.wrong++; penalty(COST.slip); say('Fout. Opnieuw, vanaf het begin. Tien seconden kwijt.'); fx('wrong'); }
      else if (r === 'ok') fx('tap');
      E.changed(r === 'quiet');
    };

    /* elke kwart seconde: tijd op, intro klaar, volgende puzzel, golf lang genoeg goed */
    E.tick = () => {
      const t = now();
      if (s.phase === 'intro' && t - s.introAt > INTRO_MS) return E.begin();
      if (s.phase !== 'play' || s.paused) return;
      if (s.st.solved) {
        if (t - s.st.solved > SOLVED_MS) { if (s.stage + 1 >= STAGES.length) finish(true); else enter(s.stage + 1); E.changed(); }
        return;
      }
      const left = E.timeLeft();
      if (left <= 0) { finish(false); return E.changed(); }
      while (s.taunt < TAUNTS.length && left <= TAUNTS[s.taunt][0]) { say(TAUNTS[s.taunt][1]); s.taunt++; fx('taunt'); E.changed(); }
      const S = stage();
      if (S.near) {
        if (S.near(s.st)) { if (!s.st.hold) { s.st.hold = t; E.changed(true); } else if (t - s.st.hold > 1500) { solved(); E.changed(); } }
        else if (s.st.hold) { s.st.hold = 0; E.changed(true); }
      }
    };

    const base = () => ({ phase: s.phase, stage: s.stage, n: STAGES.length, left: E.timeLeft(), run: s.phase === 'play' && !s.paused && !(s.st && s.st.solved), paused: s.paused, rev: s.rev });

    /* wat één telefoon te zien krijgt */
    E.view = (pid) => {
      const p = s.players[pid];
      const v = base();
      v.me = p ? { name: p.name, avatar: p.avatar, color: p.color, gm: pid === s.gm } : null;
      v.count = E.active().length;
      v.gmName = s.players[s.gm] ? s.players[s.gm].name : '';
      if (s.phase === 'play') {
        const S = stage();
        v.type = S.type; v.title = S.title; v.goal = S.goal; v.solved = !!s.st.solved;
        v.clues = deal(S.clues.length, pid).map((i) => S.clues[i]);
        v.ctl = S.ctl(s.st, S.share ? deal(S.share, pid) : []);
        v.hint = s.hint; v.hintsLeft = S.hints.length - s.hintN; v.fx = s.fx;
      }
      if (s.phase === 'won' || s.phase === 'lost') v.end = E.ending();
      return v;
    };
    E.ending = () => {
      const won = s.phase === 'won';
      const r = RANKS.find((x) => s.left >= x[0]) || RANKS[RANKS.length - 1];
      return { won, left: s.left, rank: won ? r[1] : 'Opgeslokt', line: won ? r[2] : 'Jullie kwamen tot puzzel ' + (s.stage + 1) + ' van ' + STAGES.length + '.', used: s.used };
    };
    /* wat de TV toont */
    E.tv = () => {
      const v = base();
      v.players = s.order.map((id) => s.players[id]).filter(Boolean).map((p) => ({ id: p.id, name: p.name, avatar: p.avatar, color: p.color, on: p.on, gm: p.id === s.gm }));
      v.klok = s.klok; v.fx = s.fx; v.introAt = s.introAt;
      if (s.phase === 'play') { const S = stage(); v.S = S; v.st = s.st; v.hint = s.hint; v.solved = !!s.st.solved; }
      if (s.phase === 'won' || s.phase === 'lost') v.end = E.ending();
      return v;
    };
    return E;
  }

  ESC.Engine = Engine;
  ESC.STAGES = STAGES;
  ESC.COLS = COLS;
})(typeof window !== 'undefined' ? window : globalThis);
