'use strict';
if (location.href.startsWith('file:///android_asset/')) {
  document.documentElement.classList.add('android-app');
}
const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const ranking = document.querySelector('#ranking');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
let pack, actors, run, scene, size, lockUntil = 0;
let lastResult;
const key = () => 'big-championship:run:' + pack.id;
const languageKey = 'big-championship:language';
const LANGUAGES = {en:'English', ru:'Русский', fr:'Français'};
const browserLanguage = navigator.language.toLowerCase().slice(0, 2);
let language = read(languageKey) || (browserLanguage in LANGUAGES ? browserLanguage : 'en');
if (!(language in LANGUAGES)) language = 'en';
// French strings are looked up by their English text; a call can pass its own when it depends on gender.
const FR = {
  'ACTORS':'ACTEURS', 'ACTRESSES':'ACTRICES', 'Actor rankings':'Classements des acteurs', 'Actress rankings':'Classements des actrices',
  'BIG CHAMPIONSHIP home':'BIG CHAMPIONSHIP — accueil', 'Best Actor Winner':'Vainqueur du championnat', 'Best Actress Winner':'Gagnante du championnat',
  'Best<br>actor':'Meilleur<br>acteur', 'Best<br>actress':'Meilleure<br>actrice', 'BEST ACTOR':'MEILLEUR ACTEUR', 'BEST ACTRESS':'MEILLEURE ACTRICE',
  'Bracket progress':'Progression du tournoi', 'Championships':'Championnats',
  'Choose a bracket size. In each pair, choose who you want to advance to the next round. Tap their name to see some of their best-known work. The final pick wins your championship.':
    'Choisis la taille du tableau. Dans chaque duel, choisis qui passe au tour suivant. Touche un nom pour voir ses films les plus connus. Le dernier choix remporte ton championnat.',
  'Choose the stronger performance. Tough choice? Whose films would you watch again?':'Choisis la meilleure interprétation. Choix difficile ? De qui reverrais-tu les films ?',
  'Choose':'Choisir', 'Close':'Fermer', 'Could not load the ranking. Tap Worldwide to retry.':'Impossible de charger le classement. Touche « Mondial » pour réessayer.',
  'Enter championship':'Commencer le tournoi', 'Final':'Finale', 'Finish a tournament to see your results.':'Termine un tournoi pour voir tes résultats.',
  'How to play':'Comment jouer', 'KNOWN FOR':'FILMS CONNUS', 'Known for':'Films connus', 'Language':'Langue', 'Last tournament':'Dernier tournoi',
  'Loading worldwide results…':'Chargement du classement mondial…', 'Match':'Duel', 'My overall':'Mon classement',
  'No completed tournaments yet.':'Aucun tournoi terminé pour l’instant.', 'One point for each duel won.':'Un point par duel gagné.',
  'Play again':'Rejouer', 'Quarterfinals':'Quarts de finale', 'Random opponents':'Adversaires au hasard', 'Resume bracket':'Reprendre le tournoi',
  'Round':'Tour', 'Selecting participants…':'Sélection des participants…', 'Semifinals':'Demi-finales', 'Set up your bracket':'Préparer le tournoi',
  'Showing the last update. Tap Worldwide to refresh.':'Dernière mise à jour affichée. Touche « Mondial » pour actualiser.',
  'Start a new bracket':'Nouveau tournoi', 'Start championship':'Lancer le tournoi', 'Starting field':'Nombre de participants',
  'Top performers from the worldwide ranking':'Les meilleurs du classement mondial', 'Top performers from your overall ranking':'Les meilleurs de ton classement',
  'View champion':'Voir le vainqueur', 'Worldwide':'Mondial', 'Your bracket saves after every choice.':'Ton tournoi est sauvegardé après chaque choix.',
  'actors':'acteurs', 'point':'point', 'points':'points'
};
const t = (en, ru, fr) => language === 'ru' ? ru : language === 'fr' ? (fr ?? FR[en] ?? en) : en;
const actorName = a => t(a.name, a.ru || a.name);
const female = () => pack.id === 'best-actress-v1';
const title = p => t(p.title, p.id === 'best-actress-v1' ? 'ЛУЧШАЯ АКТРИСА' : 'ЛУЧШИЙ АКТЁР');
const rankingTitle = () => female() ? t('Actress rankings','Рейтинги актрис') : t('Actor rankings','Рейтинги актёров');
function quantity(n, one, few, many) {
  if (n % 100 >= 11 && n % 100 <= 14) return many;
  if (n % 10 === 1) return one;
  return n % 10 >= 2 && n % 10 <= 4 ? few : many;
}
const actorCount = n => n+' '+t('actors', quantity(n,'актёр','актёра','актёров'));
function updateHeader() {
  document.documentElement.lang = language;
  const picker = document.querySelector('#language');
  picker.textContent = language.toUpperCase();
  picker.setAttribute('aria-label',t('Language','Язык')+': '+LANGUAGES[language]);
  document.querySelector('.lang-menu').innerHTML = Object.entries(LANGUAGES).map(([code,name]) =>
    `<li role="option" aria-selected="${code===language}"><button type="button" data-lang="${code}" lang="${code}"><b>${code.toUpperCase()}</b>${name}</button></li>`).join('');
  document.querySelector('#rules').textContent = t('How to play','Как играть');
  document.querySelector('#home').setAttribute('aria-label',t('BIG CHAMPIONSHIP home','BIG CHAMPIONSHIP — на главную'));
  dialog.querySelector('.close').setAttribute('aria-label',t('Close','Закрыть'));
  ranking.querySelector('.close').setAttribute('aria-label',t('Close','Закрыть'));
}
function sizes() {
  const list = [];
  for (let n = 2; n <= Math.min(128, pack.actors.length); n *= 2) list.push(n);
  return list.length > 1 ? list.slice(1) : list;
}
function bracket(state) {
  let round = [...state.seed], next = [], index = 0;
  const matches = [];
  for (const chosen of state.votes) {
    const pair = round.slice(index, index + 2);
    if (pair.length !== 2 || !pair.includes(chosen)) throw Error('Invalid vote');
    matches.push({chosen, other: pair.find(id => id !== chosen)});
    next.push(chosen);
    index += 2;
    if (index === round.length) { round = next; next = []; index = 0; }
  }
  return {round, index, matches, pair: round.slice(index,index+2)};
}
function selectPack(id, quiet) {
  pack = PACKS.find(item => item.id === id) || PACKS[0];
  actors = new Map(pack.actors.map(a => [a.id,a]));
  run = read(key());
  try {
    if (!run || !sizes().includes(run.seed.length) || new Set(run.seed).size !== run.seed.length || !run.seed.every(id => actors.has(id)) || !Array.isArray(run.votes)) throw Error();
    bracket(run);
  } catch { run = null; }
  lastResult = run && run.votes.length === run.seed.length - 1 ? run : read(key()+':result');
  if (lastResult) {
    try {
      if (!sizes().includes(lastResult.seed.length) || !lastResult.seed.every(id=>actors.has(id)) || bracket(lastResult).round.length !== 1) throw Error();
      rememberResult(lastResult);
      if (run === lastResult) save(key(),run);
      save(key()+':result',lastResult);
    } catch { lastResult = null; }
  }
  if (quiet) return;
  save('big-championship:pack', pack.id);
  lobby();
}
function modal(html) {
  dialog.querySelector('section').innerHTML = html;
  if (!dialog.open) dialog.showModal();
}

function poster(photo) {
  return '<img loading="lazy" src="'+esc(photo)+'" alt="">';
}
function shuffled(items) {
  const order = [...items];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
function clipSource(actor, fieldSize, tournament = run) {
  const variants = tournament.media?.[actor.id] || actor.videos || [actor.video];
  // Keep the final performance on the winner screen.
  const stage = Math.log2(tournament.seed.length / Math.max(2, fieldSize));
  return variants[stage % variants.length];
}
function clip(actor, fieldSize) {
  const video = clipSource(actor, fieldSize);
  const autoplay = matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : ' autoplay';
  return '<video muted loop playsinline preload="auto"'+autoplay+' poster="'+esc(video.replace(/\.mp4$/,'.jpg'))+'" src="'+esc(video)+'"></video>';
}
// Some phones stall a looping clip (two decoders at once, a hiccup after the screen
// turns). Nudge any duel or winner clip whose picture stops moving.
const clipWatch = new WeakMap();
const warmedClips = new Set();
setInterval(() => {
  if (document.hidden) return;
  for (const v of app.querySelectorAll('video[autoplay]')) {
    if (v.readyState < 2) continue;
    if (v.paused && !v.ended) { v.play().catch(() => {}); continue; }
    const last = clipWatch.get(v);
    if (last !== undefined && last === v.currentTime) {
      try { v.currentTime = (v.currentTime + 0.05) % (v.duration || 1); } catch {}
      v.play().catch(() => {});
    }
    clipWatch.set(v, v.currentTime);
  }
}, 1200);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) app.querySelectorAll('video[autoplay]').forEach(v => v.play().catch(() => {}));
});
function show(html) {
  document.body.classList.toggle('in-duel', scene === 'duel');
  document.body.classList.toggle('in-lobby', scene === 'lobby');
  app.innerHTML = html;
  window.scrollTo(0, 0);
}
function lobby() {
  scene = 'lobby';
  const current = pack.id;
  // Each half of the split menu needs its own championship's saved state.
  const sides = PACKS.map(p => {
    selectPack(p.id, true);
    const isFemale = female();
    const ongoing = run && run.votes.length < run.seed.length-1;
    const portraits = isFemale
      ? ['anne-hathaway','amy-adams','cameron-diaz','megan-fox'].map(id => 'cover-'+id+'.jpg')
      : p.id === 'hollywood-creator-v1'
        ? ['cover-al-pacino.jpg', ...['andrew-garfield','anthony-hopkins','ben-affleck'].map(id => actors.get(id)?.photo).filter(Boolean)]
        : p.actors.slice(0,4).map(actor => actor.photo);
    const pk = 'data-pack="'+esc(p.id)+'"';
    const secondary = run ? `<button class="start start-small" ${pk} data-act="${ongoing?'setup':'resume'}">${ongoing?t('Start a new bracket','Новый турнир'):t('View champion','Победитель')}</button>` : '';
    return `<div class="side ${isFemale?'s-actresses':'s-actors'}" data-k="${esc(p.id)}" tabindex="0">
      <div class="layer grid">${portraits.map(src=>`<img src="${esc(src)}" alt="" draggable="false">`).join('')}</div>
      <div class="layer tint"></div>
      <div class="copy">
        <h2>${isFemale ? t('Best<br>actress','Лучшая<br>актриса') : t('Best<br>actor','Лучший<br>актёр')}</h2>
        <p class="cast-count"><strong>${actors.size}</strong><span>${isFemale ? t('ACTRESSES','АКТРИС') : t('ACTORS',quantity(actors.size,'АКТЁР','АКТЁРА','АКТЁРОВ'))}</span></p>
        <div class="acts">
          <button class="start" ${pk} data-act="${ongoing?'resume':'setup'}">${ongoing?t('Resume bracket','Продолжить турнир'):t('Enter championship','Начать турнир')}</button>
          ${secondary}
          <button class="lobby-ranking" ${pk} data-act="standings" aria-haspopup="dialog">${rankingTitle()}</button>
        </div>
      </div>
    </div>`;
  });
  selectPack(current, true);
  show(`<section class="split" aria-label="${t('Championships','Чемпионаты')}">${sides.join('')}<div class="seam"></div></section>`);
  splitMenu(app.querySelector('.split'));
}
// Split main menu: the hovered (or tapped) half widens; moving the pointer pans its portraits.
let menuOpen = ''; // the half pinned by a tap survives a redraw (e.g. language change)
const menuDrag = {}; // where each half's picture was dragged on a computer; kept for this launch only
// Computers get the early menu with a draggable picture; touch screens keep the 0.4.2 menu.
function splitMenu(split) {
  return matchMedia('(hover: hover) and (pointer: fine)').matches ? splitMenuDrag(split) : splitMenuTouch(split);
}
function splitMenuDrag(split) {
  const sides = [...split.querySelectorAll('.side')];
  const REST = 1.06, MX = 28, MY = 20;
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const sideways = matchMedia('(orientation: landscape)');
  const canDrag = () => true;
  // the opened half zooms like the early menu; the picture can be dragged up to its own edges
  const open = () => 1.12;
  let active = '', px = 0, py = 0, tpx = 0, tpy = 0, raf = 0, opening = false, drag = null, swallow = false, timer = 0;
  const clamp = (n, a, b) => Math.min(Math.max(n, a), b);
  const shiftOf = (s, i) => {
    if (matchMedia('(max-width:700px) and (min-height:521px)').matches) return 0;
    return (s.classList.contains('off') ? 40 : 14) * (i === 0 ? -1 : 1);
  };
  // the range a picture may move while still covering its half (layout is read once, not every frame)
  const range = (s, i, sc) => {
    const g = s.querySelector('.grid'), W = g.offsetWidth, H = g.offsetHeight;
    const Wc = Math.max(W, g.scrollWidth), Hc = Math.max(H, g.scrollHeight);
    const left = g.offsetLeft + W * (1 - sc) / 2 + shiftOf(s, i), top = g.offsetTop + H * (1 - sc) / 2;
    const mx = Math.min(MX, (Wc * sc - s.clientWidth) / 2), my = Math.min(MY, (Hc * sc - s.clientHeight) / 2);
    return {
      x0: Math.min(s.clientWidth + mx - (left + Wc * sc), 0), x1: Math.max(-mx - left, 0),
      y0: Math.min(s.clientHeight + my - (top + Hc * sc), 0), y1: Math.max(-my - top, 0),
      left, top, sc
    };
  };
  const put = (s, x, y) => { const g = s.querySelector('.grid'); g.style.setProperty('--tx', x.toFixed(1) + 'px'); g.style.setProperty('--ty', y.toFixed(1) + 'px'); };
  // closed halves frame their lead portrait (Garfield / Hathaway); the open half keeps its dragged spot
  const lead = (s, i, sc) => {
    const r = range(s, i, sc), f = s.querySelector('.grid').children[i === 0 ? 1 : 0];
    if (!f) return {x:0, y:0};
    const cx = r.left + (f.offsetLeft + f.offsetWidth / 2) * sc, cy = r.top + (f.offsetTop + f.offsetHeight * .45) * sc;
    return {x:clamp(s.clientWidth / 2 - cx, r.x0, r.x1), y:clamp(s.clientHeight / 2 - cy, r.y0, r.y1)};
  };
  const frame = snap => {
    split.classList.toggle('snap', !!snap);
    split.classList.add('drag');
    sides.forEach((s, i) => {
      const k = s.dataset.k;
      if (k === active && canDrag()) {
        // first opening lands on the lead portrait; after that the picture stays where it was dragged
        const r = range(s, i, open()), d = menuDrag[k] || lead(s, i, open());
        d.x = clamp(d.x, r.x0, r.x1); d.y = clamp(d.y, r.y0, r.y1); menuDrag[k] = d;
        put(s, d.x, d.y);
      } else if (k === active) put(s, 0, 0);
      else { const d = lead(s, i, REST); put(s, d.x, d.y); }
    });
    if (snap) requestAnimationFrame(() => requestAnimationFrame(() => split.classList.remove('snap')));
  };
  const set = k => {
    if (k === active) return;
    active = menuOpen = k;
    sides.forEach(s => { s.classList.toggle('on', s.dataset.k === k); s.classList.toggle('off', !!k && s.dataset.k !== k); });
    const i = sides.findIndex(s => s.dataset.k === k);
    split.style.setProperty('--seam', (i < 0 ? 50 : i === 0 ? 1.7/2.25*100 : .55/2.25*100) + '%');
    // measure once the halves have finished resizing
    clearTimeout(timer); timer = setTimeout(() => frame(false), 780);
  };
  const tick = () => {
    px += (tpx - px) * .12; py += (tpy - py) * .12;
    sides.forEach(s => { s.style.setProperty('--px', px.toFixed(3)); s.style.setProperty('--py', py.toFixed(3)); });
    raf = split.isConnected && Math.abs(tpx - px) + Math.abs(tpy - py) > .002 ? requestAnimationFrame(tick) : 0;
  };
  const aim = (x, y) => { tpx = x; tpy = y; if (!raf) raf = requestAnimationFrame(tick); };
  sides.forEach((s, i) => {
    s.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !drag) set(s.dataset.k); });
    s.addEventListener('focusin', () => set(s.dataset.k));
    s.addEventListener('pointerdown', e => {
      opening = swallow = false;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      // the tap that opens a closed half only opens it
      if (active !== s.dataset.k) { if (e.pointerType !== 'mouse') { opening = true; set(s.dataset.k); } return; }
      if (!canDrag()) return;
      const d = menuDrag[s.dataset.k] || (menuDrag[s.dataset.k] = lead(s, i, open()));
      drag = {s, i, id:e.pointerId, x0:e.clientX, y0:e.clientY, dx:d.x, dy:d.y, moved:false, r:null};
    });
    s.addEventListener('pointermove', e => {
      if (!drag || drag.s !== s || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 8) return;
        drag.moved = true; drag.r = range(s, i, open()); s.classList.add('dragging');
        try { s.setPointerCapture(e.pointerId); } catch {}
      }
      const d = menuDrag[s.dataset.k], r = drag.r;
      d.x = clamp(drag.dx + dx, r.x0, r.x1); d.y = clamp(drag.dy + dy, r.y0, r.y1);
      put(s, d.x, d.y);
    });
    const end = e => {
      if (!drag || drag.s !== s || drag.id !== e.pointerId) return;
      // a drag that ends on a button must not press it
      if (drag.moved) swallow = true;
      s.classList.remove('dragging'); drag = null;
    };
    s.addEventListener('pointerup', end);
    s.addEventListener('pointercancel', end);
    s.addEventListener('click', e => {
      if (opening || swallow || !s.classList.contains('on')) { e.stopPropagation(); e.preventDefault(); }
      opening = swallow = false;
    }, true);
  });
  split.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || drag) return;
    const r = split.getBoundingClientRect();
    aim((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1);
  });
  split.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !drag) { set(''); aim(0, 0); } });
  active = '__';
  set('');
  clearTimeout(timer);
  requestAnimationFrame(() => frame(true));
  // re-frame without a glide when the window or phone orientation changes
  let lastW = split.clientWidth, lastH = split.clientHeight;
  new ResizeObserver(() => {
    if (!split.isConnected || (split.clientWidth === lastW && split.clientHeight === lastH)) return;
    lastW = split.clientWidth; lastH = split.clientHeight; frame(true);
  }).observe(split);
  sides.forEach(s => s.querySelectorAll('img').forEach(img => img.complete || img.addEventListener('load', () => frame(true), {once:true})));
}
function splitMenuTouch(split) {
  const sides = [...split.querySelectorAll('.side')];
  const SC = 1.2, GAIN = 1, narrow = matchMedia('(max-width:700px) and (min-height:521px)');
  let active = '', px = 0, py = 0, tpx = 0, tpy = 0, raf = 0, until = 0, snap = true, opening = false;
  const st = new Map(sides.map(s => [s, {dx:0, dy:0, lx:null, ly:null, ox:0, oy:0}]));
  // Layout is read only here, not on every animation frame: per-frame reads stuttered on phones.
  const geo = new Map();
  const measure = () => sides.forEach((s, i) => {
    const g = s.querySelector('.grid'), f = g.children[i === 0 ? 1 : 0];
    geo.set(s, {cw:s.clientWidth, ch:s.clientHeight, Wb:g.offsetWidth, Hb:g.offsetHeight,
      W:Math.max(g.offsetWidth, g.scrollWidth), H:Math.max(g.offsetHeight, g.scrollHeight), gl:g.offsetLeft, gt:g.offsetTop,
      fx:f ? f.offsetLeft + f.offsetWidth / 2 : 0, fy:f ? f.offsetTop + f.offsetHeight * .45 : 0, lead:!!f});
  });
  let measureTimers = [];
  const remeasure = () => { measureTimers.forEach(clearTimeout); measureTimers = [300, 800].map(ms => setTimeout(() => { measure(); kick(); }, ms)); };
  const set = k => {
    active = menuOpen = k;
    sides.forEach((s,i) => { s.classList.toggle('on', s.dataset.k === k); s.classList.toggle('off', !!k && s.dataset.k !== k); });
    const i = sides.findIndex(s => s.dataset.k === k);
    split.style.setProperty('--seam', (i < 0 ? 50 : i === 0 ? 1.7/2.25*100 : .55/2.25*100) + '%');
    remeasure();
  };
  const start = (s, e) => { const p = st.get(s); p.dx = p.dy = 0; p.lx = e ? e.clientX : null; p.ly = e ? e.clientY : null; };
  const aim = (s, e) => {
    const p = st.get(s);
    if (p.lx === null) { p.lx = e.clientX; p.ly = e.clientY; return; }
    p.dx += e.clientX - p.lx; p.dy += e.clientY - p.ly; p.lx = e.clientX; p.ly = e.clientY;
  };
  const tick = time => {
    if (!split.isConnected) { raf = 0; return; }
    px += (tpx - px) * .12; py += (tpy - py) * .12;
    let busy = Math.abs(tpx - px) + Math.abs(tpy - py) > .001 || time < until;
    sides.forEach((s, i) => {
      const g = s.querySelector('.grid'), p = st.get(s), m = geo.get(s);
      let gx = 0, gy = 0;
      const c = (n, a, b) => Math.min(Math.max(n, a), b);
      if (!m) {}
      else if (s.dataset.k !== active) {
        // at rest, centre the half on its lead portrait (Garfield / Hathaway)
        if (m.lead) {
          const sc = 1.06, vl = m.gl + m.Wb * (1 - sc) / 2, vt = m.gt + m.Hb * (1 - sc) / 2;
          const shift = s.classList.contains('off') ? (narrow.matches ? 0 : i === 0 ? -40 : 40) : (i === 0 ? -14 : 14);
          const bx = px * -26 + shift, by = py * -18;
          const cx = vl + m.fx * sc + bx, cy = vt + m.fy * sc + by;
          gx = c(m.cw / 2 - cx, Math.min(m.cw - (vl + m.W * sc) - bx, 0), Math.max(-vl - bx, 0));
          gy = c(m.ch / 2 - cy, Math.min(m.ch - (vt + m.H * sc) - by, 0), Math.max(-vt - by, 0));
        }
      } else {
        const vl = m.gl + m.Wb * (1 - SC) / 2, vt = m.gt + m.Hb * (1 - SC) / 2;
        const bx = px * -26 + (i === 0 ? -14 : 14), by = py * -18;
        gx = c(-p.dx * GAIN, Math.min(m.cw - (vl + m.W * SC) - bx, 0), Math.max(-vl - bx, 0));
        gy = c(-p.dy * GAIN, Math.min(m.ch - (vt + m.H * SC) - by, 0), Math.max(-vt - by, 0));
        p.dx = -gx / GAIN; p.dy = -gy / GAIN;
      }
      if (snap) { p.ox = gx; p.oy = gy; } else { p.ox += (gx - p.ox) * .1; p.oy += (gy - p.oy) * .1; }
      busy ||= Math.abs(gx - p.ox) + Math.abs(gy - p.oy) > .2;
      g.style.setProperty('--tx', p.ox.toFixed(1) + 'px');
      g.style.setProperty('--ty', p.oy.toFixed(1) + 'px');
      s.style.setProperty('--px', px.toFixed(3)); s.style.setProperty('--py', py.toFixed(3));
    });
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const kick = (ms = 0) => { until = Math.max(until, performance.now() + ms); if (!raf) raf = requestAnimationFrame(tick); };
  sides.forEach(s => {
    s.addEventListener('pointerenter', e => { snap = false; if (e.pointerType === 'mouse') { set(s.dataset.k); start(s, e); kick(800); } });
    s.addEventListener('focusin', () => { if (active !== s.dataset.k) { set(s.dataset.k); start(s); } kick(800); });
    s.addEventListener('pointerdown', e => {
      opening = false;
      if (e.pointerType === 'mouse') return;
      if (active !== s.dataset.k) { opening = true; set(s.dataset.k); start(s, e); kick(800); return; }
      const p = st.get(s); p.lx = e.clientX; p.ly = e.clientY;
    });
    s.addEventListener('pointermove', e => {
      if (s.dataset.k !== active) return;
      if (e.pointerType !== 'mouse' && !e.buttons) return;
      aim(s, e); kick();
    });
    // a tap on a closed half only opens it; its buttons work once it is open
    // (the half is already .on by click time, so remember that this tap opened it)
    s.addEventListener('click', e => { if (opening || !s.classList.contains('on')) { e.stopPropagation(); e.preventDefault(); } opening = false; }, true);
  });
  split.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = split.getBoundingClientRect();
    tpx = (e.clientX - r.left) / r.width * 2 - 1; tpy = (e.clientY - r.top) / r.height * 2 - 1; kick();
  });
  split.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { set(''); tpx = tpy = 0; kick(800); } });
  set(matchMedia('(hover: hover)').matches ? '' : menuOpen);
  // start already framed on the lead portraits, without a visible glide
  const settle = () => { measure(); snap = true; tick(performance.now()); snap = false; };
  requestAnimationFrame(settle);
  // re-frame without a glide when the window or phone orientation changes
  let lastW = split.clientWidth, lastH = split.clientHeight;
  new ResizeObserver(() => {
    if (!split.isConnected || (split.clientWidth === lastW && split.clientHeight === lastH)) return;
    lastW = split.clientWidth; lastH = split.clientHeight; settle();
  }).observe(split);
  sides.forEach(s => s.querySelectorAll('img').forEach(img => img.complete || img.addEventListener('load', () => { if (!active) settle(); }, {once:true})));
}
function setup() {
  size = sizes().at(-1);
  modal(`<h2>${t('Set up your bracket','Настройка турнира')}</h2>
    <fieldset id="size"><legend>${t('Starting field','Количество участников')}</legend>
      <div class="size-grid">${sizes().map(n => `<label><input type="radio" name="field-size" value="${n}" ${n===size?'checked':''}><span>${n}</span></label>`).join('')}</div>
    </fieldset>
    <p id="count"></p><button class="action" data-act="begin">${t('Start championship','Начать турнир')}</button>`);
  const select = dialog.querySelector('#size');
  select.onchange = () => {
    size = Number(select.querySelector(':checked').value);
    dialog.querySelector('#count').textContent = size === sizes().at(-1)
      ? t('Random opponents','Рандомные оппоненты')
      : historyRecords().length
        ? t('Top performers from your overall ranking','Лидеры твоего общего рейтинга')
        : t('Top performers from the worldwide ranking','Лидеры мирового рейтинга');
  };
  select.onchange();
}
function rankedField(ids, count, personal, world) {
  // Randomize ties at the cutoff, then draw pairs independently of rank.
  const pool = shuffled(ids);
  const score = id => personal.has(id) ? personal.get(id) : (world.get(id) ?? -1);
  pool.sort((a,b) => Number(personal.has(b)) - Number(personal.has(a)) || score(b) - score(a));
  return shuffled(pool.slice(0,count));
}
async function begin() {
  const select = dialog.querySelector('#size');
  const start = dialog.querySelector('[data-act="begin"]');
  if (!start || start.disabled) return;
  const count = Number(select.querySelector(':checked').value);
  let seed;
  if (count === sizes().at(-1)) {
    seed = shuffled(actors.keys()).slice(0,count);
  } else {
    const personal = sumWins(historyRecords());
    let world = new Map();
    if ([...actors.keys()].filter(id => personal.has(id)).length < count) {
      start.disabled = select.disabled = true;
      dialog.querySelector('#count').textContent = t('Selecting participants…','Подбираем участников…');
      try { world = await fetchWorldScores(); }
      catch { world = worldScores.get(key()+':world-points') || new Map(Object.entries(read(key()+':world-points') || {})); }
      if (!dialog.open || !dialog.contains(start)) return;
    }
    seed = rankedField(actors.keys(),count,personal,world);
  }
  const media = Object.fromEntries(seed.map(id => {
    const actor = actors.get(id);
    return [id, shuffled(actor.videos || [actor.video])];
  }));
  run = {id: tournamentId(), seed, votes: [], media};
  save(key(),run); dialog.close(); showGame();
}
function showGame() {
  const {round,index,pair,matches}=bracket(run);
  if(round.length===1) {
    scene='result';
    const a=actors.get(round[0]);
    show(`<figure class="winner">${clip(a,round.length)}
      <figcaption><p>${female() ? t('Best Actress Winner','Победительница чемпионата') : t('Best Actor Winner','Победитель чемпионата')}</p><h1>${esc(actorName(a))}</h1></figcaption>
    </figure><div class="result-actions"><button class="action" data-act="standings" aria-haspopup="dialog">${rankingTitle()}</button><button class="link" data-act="setup">${t('Play again','Сыграть ещё')}</button></div>`);
    return;
  }
  scene='duel';
  const rounds = Math.log2(run.seed.length);
  const roundNumber = rounds - Math.log2(round.length) + 1;
  const pairNumber = index / 2 + 1;
  const pairCount = round.length / 2;
  const stage = ({2:t('Final','Финал'),4:t('Semifinals','Полуфинал'),8:t('Quarterfinals','Четвертьфинал')})[round.length]
    || t('Round','Раунд')+' '+roundNumber;
  const pairLabel = t('Match','Пара')+' '+pairNumber+' / '+pairCount;
  const cards = pair.map(id => {
    const a = actors.get(id);
    const name = esc(actorName(a));
    return `<article class="duel-card">
      <button class="vote" data-pick="${esc(id)}" aria-label="${t('Choose','Выбрать')} · ${name}">${clip(a,round.length)}</button>
      <button class="caption" data-works="${esc(id)}" aria-haspopup="dialog" aria-label="${name} · ${t('Known for','Известные работы')}"><strong>${name}</strong><i aria-hidden="true">ⓘ</i></button></article>`;
  });
  // Warm the next pair while the player is deciding. At a round boundary
  // the next pair can depend on which of the two current actors advances.
  const upcoming = new Set();
  for (const choice of pair) {
    const next = bracket({seed:run.seed,votes:[...run.votes,choice]});
    for (const id of next.pair) upcoming.add(clipSource(actors.get(id),next.round.length));
  }
  // Decode the first frame and fetch the clip itself, so the next pair doesn't flash black.
  for (const src of upcoming) {
    const image=new Image(); image.src=src.replace(/\.mp4$/,'.jpg'); image.decode?.().catch(() => {});
    if (!warmedClips.has(src) && location.protocol.startsWith('http')) { warmedClips.add(src); fetch(src).catch(() => warmedClips.delete(src)); }
  }
  show(`<div class="match-info"><h2 class="stage">${stage}</h2>
    <strong class="pair-count" aria-label="${pairLabel}">${pairNumber}<small>/${pairCount}</small></strong>
    <div class="hint"><button class="hint-toggle" aria-expanded="false" aria-controls="choice-tip">${t('Choose the best',female() ? 'Выбери лучшую' : 'Выбери лучшего',female() ? 'Choisis la meilleure' : 'Choisis le meilleur')} ⓘ</button>
    <div id="choice-tip" hidden><p>${t('Choose the stronger performance. Tough choice? Whose films would you watch again?',
    'Выбери того, у кого лучшее актёрское мастерство. Тяжёлый выбор? Чьи фильмы хочется пересмотреть?')}</p></div></div></div>
    <progress aria-label="${t('Bracket progress','Ход турнира')}" value="${matches.length}" max="${run.seed.length-1}"></progress>
    <div class="duel">${cards.join('')}</div>`);
  const hint = app.querySelector('.hint');
  const toggle = hint.querySelector('button');
  const setOpen = open => {
    hint.querySelector('#choice-tip').hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.onclick = () => setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  hint.onkeydown = e => { if (e.key === 'Escape') {setOpen(false);toggle.focus()} };
}
const tournamentId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const scoreUrl = () => 'https://big-championship-scores.championship-scores.workers.dev/rankings' + (female() ? '/actresses' : '');
const historyPrefix = () => key()+':completed:';
const syncing=new Map();
function historyRecords() {
  try {return Object.keys(localStorage).filter(k=>k.startsWith(historyPrefix())).map(read).filter(Boolean);}
  catch {return [];}
}
function rememberResult(result) {
  result.id ||= tournamentId();
  const recordKey=historyPrefix()+result.id;
  if (!read(recordKey)) save(recordKey,{id:result.id,seed:result.seed,votes:result.votes});
  syncHistory();
}
function syncHistory() {
  const prefix=historyPrefix(), url=scoreUrl();
  if (syncing.has(prefix)) return syncing.get(prefix);
  const request=(async()=>{
    for (const record of historyRecords()) {
      if(record.sent) continue;
      try {
        const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(record),signal:timeoutSignal()});
        if(!response.ok || !(await response.json()).accepted) break;
        save(prefix+record.id,{...record,sent:true});
      } catch {break;}
    }
  })().finally(()=>{syncing.delete(prefix)});
  syncing.set(prefix,request);
  return request;
}
function timeoutSignal() {
  if (typeof AbortSignal.timeout==='function') return AbortSignal.timeout(10000);
  const controller=new AbortController();
  setTimeout(()=>controller.abort(),10000);
  return controller.signal;
}
window.addEventListener('online',syncHistory);
function sumWins(records) {
  const wins=new Map();
  for(const record of records) {
    for(const id of record.seed) if(!wins.has(id)) wins.set(id,0);
    for(const id of record.votes) wins.set(id,(wins.get(id)||0)+1);
  }
  return wins;
}
let rankView='last', rankRequest=0, previewObserver;
const rankScrollKey=()=>key()+':ranking-scroll'+(rankView==='last'?'':':'+rankView);
const worldScores=new Map(), worldFetch=new Map();
function fetchWorldScores() {
  const cacheKey=key()+':world-points', url=scoreUrl();
  if (!worldFetch.has(cacheKey)) worldFetch.set(cacheKey,(async()=>{
    await syncHistory();
    const response=await fetch(url,{cache:'no-store',signal:timeoutSignal()});
    if(!response.ok) throw Error();
    const {points}=await response.json();
    save(cacheKey,points);
    const scores=new Map(Object.entries(points));
    worldScores.set(cacheKey,scores);
    return scores;
  })().finally(()=>worldFetch.delete(cacheKey)));
  return worldFetch.get(cacheKey);
}
async function standings(view=rankView) {
  const request=++rankRequest;
  const opening=!ranking.open;
  const tabs=[['last',t('Last tournament','Последний турнир')],['personal',t('My overall','Мой общий')],['world',t('Worldwide','Мировой')]];
  if(opening){
    ranking.querySelector('section').innerHTML=`<h2 id="ranking-title">${rankingTitle()}</h2>
      <div class="rank-tabs" role="group" aria-labelledby="ranking-title">${tabs.map(([id,label])=>`<button data-rank="${id}">${label}</button>`).join('')}</div>
      <div class="rank-panel"><p class="rank-message" role="status"></p><ol class="rank-list"></ol></div>`;
    ranking.showModal();
    if(view!=='world') fetchWorldScores().catch(()=>{});
  }
  const panel=ranking.querySelector('.rank-panel');
  if(!opening && view!==rankView) save(rankScrollKey(),panel.scrollTop);
  rankView=view;
  const offset=read(rankScrollKey())||0;
  for(const button of ranking.querySelectorAll('[data-rank]')) button.setAttribute('aria-pressed',String(button.dataset.rank===view));
  const message=panel.querySelector('.rank-message');
  const render=(wins)=>{
    message.textContent=wins.size ? t('One point for each duel won.','За победу в дуэли — одно очко.') :
      view==='world'?t('No completed tournaments yet.','Пока нет завершённых турниров.'):t('Finish a tournament to see your results.','Заверши турнир, чтобы увидеть результаты.');
    renderRankRows(panel,wins,view);
  };
  if(view!=='world'){
    render(sumWins(view==='personal'?historyRecords():lastResult?[lastResult]:[]));
    panel.scrollTop=offset;
    return;
  }
  const cached=worldScores.get(key()+':world-points');
  if(cached) {render(cached);panel.scrollTop=offset;}
  else {
    previewObserver?.disconnect();
    panel.querySelector('.rank-list').replaceChildren();
    message.textContent=t('Loading worldwide results…','Загружаем мировой рейтинг…');
  }
  try {
    const wins=await fetchWorldScores();
    if(!ranking.open || request!==rankRequest) return;
    render(wins);
    if(!cached) panel.scrollTop=offset;
  } catch {
    if(request===rankRequest) message.textContent=cached?t('Showing the last update. Tap Worldwide to refresh.','Показаны последние данные. Нажми «Мировой», чтобы обновить.'):t('Could not load the ranking. Tap Worldwide to retry.','Не удалось загрузить рейтинг. Нажми «Мировой», чтобы повторить.');
  }
}
function renderRankRows(panel,wins,view) {
  const groups=new Map();
  for(const [id,count] of wins){
    if(!actors.has(id)) continue;
    if(!groups.has(count)) groups.set(count,[]);
    groups.get(count).push(actors.get(id));
  }
  const rows = [...groups.keys()].sort((a,b)=>b-a).map((count,index)=>{
    const members = groups.get(count).map(actor=>{
      const source = view==='last' ? clipSource(actor,lastResult.seed.length / 2 ** count,lastResult) : actor.videos?.[0] || actor.video;
      return `<li><button data-works="${esc(actor.id)}" aria-haspopup="dialog">
        <video data-src="${esc(source)}" poster="${esc(source.replace(/\.mp4$/,'.jpg'))}" muted playsinline loop preload="none" aria-hidden="true"></video>
        <span class="rank-name">${esc(actorName(actor))}</span></button></li>`;
    }).join('');
    return `<li class="rank-group"><div class="rank-rail"><span class="place">${index+1}</span></div><div>
      <p class="rank-wins">${count} ${t(count===1?'point':'points',quantity(count,'очко','очка','очков'))}</p><ul>${members}</ul></div></li>`;
  }).join('');
  const list=panel.querySelector('.rank-list');
  if(list.renderedRows===rows && list.childElementCount) return;
  previewObserver?.disconnect();
  list.renderedRows=rows;
  list.innerHTML=rows;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) list.animate?.([{opacity:.55},{opacity:1}],{duration:150});

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (isIntersecting && ranking.open) {
          if (!target.hasAttribute('src')) target.src = target.dataset.src;
          target.play().catch(() => {});
        } else target.pause();
      }
    }, {root: panel});
    ranking.querySelectorAll('video').forEach(video => observer.observe(video));
    previewObserver = observer;
  }
}
function showWorks(id) {
  const actor = actors.get(id);
  const cards = WORKS[id].map(key => {
    const film = FILMS[key];
    const name = esc(t(film.en,film.ru));
    const badge = (label, rating, style, url) => rating ?
      `<a class="rating" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${name} · ${label} ${Number(rating).toFixed(1)}"><b class="${style}">${label}</b> ${Number(rating).toFixed(1)}</a>` : '';
    return `<li><img src="${language === 'ru' ? 'posters' : 'posters-en'}/${film.id}.jpg" onerror="this.onerror=null;this.src='posters/${film.id}.jpg'" alt="" width="84" height="126">
      <div><h3>${name}</h3><div class="ratings">${badge(t('KP','КП'),film.kp,'kp',film.url)}${badge('IMDb',film.im,'imdb','https://www.imdb.com/title/'+film.imdbId+'/')}</div></div></li>`;
  }).join('');
  modal(`<div class="filmography"><h2>${esc(actorName(actor))}</h2><p class="films-label">${t('KNOWN FOR','ИЗВЕСТНЫЕ РАБОТЫ')}</p>
    <ul class="works-list">${cards}</ul></div>`);
}
function pick(id) {
  if(scene !== 'duel' || performance.now()<lockUntil || !bracket(run).pair.includes(id)) return;
  lockUntil=performance.now()+350;
  app.querySelector('[data-pick="'+CSS.escape(id)+'"]').closest('.duel-card').classList.add('advance');
  run.votes.push(id); save(key(), run);
  if (run.votes.length === run.seed.length - 1) {
    lastResult = run;
    rememberResult(run);
    save(key(),run);
    save(key()+':result',run);
    save(key()+':ranking-scroll',0);
  }
  const activeRun=run;
  setTimeout(()=>{if(scene==='duel' && run===activeRun) showGame();},220);
}
document.addEventListener('click',event=>{
  const tip=app.querySelector('#choice-tip:not([hidden])');
  if(tip && !event.target.closest('.hint-toggle')) {
    tip.hidden=true;
    app.querySelector('.hint-toggle').setAttribute('aria-expanded','false');
    event.preventDefault();
    event.stopPropagation();
  }
},true);
const actions={setup,begin,resume:showGame,lobby,standings};
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button) return;
  // switch championship quietly so the menu keeps the opened half
  if(button.dataset.pack && button.dataset.pack!==pack.id) { selectPack(button.dataset.pack, true); save('big-championship:pack', pack.id); }
  if(button.dataset.rank) standings(button.dataset.rank);
  if(button.dataset.act) actions[button.dataset.act]();
  if(button.dataset.works) showWorks(button.dataset.works);
  if(button.dataset.pick) pick(button.dataset.pick);

});
dialog.addEventListener('close',()=>{ if (!dialog.open) dialog.querySelector('section').replaceChildren(); });
dialog.querySelector('.close').onclick=()=>dialog.close();
ranking.querySelector('.close').onclick=()=>ranking.close();
ranking.addEventListener('scroll',e=>{if(ranking.open && e.target.matches?.('.rank-panel')) save(rankScrollKey(),e.target.scrollTop)},true);
function outsideRanking(event) {
  const box = ranking.getBoundingClientRect();
  return event.target===ranking && (event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom);
}
let pressedBackdrop = false;
ranking.addEventListener('pointerdown',event=>{pressedBackdrop=outsideRanking(event)});
ranking.addEventListener('click',event=>{if(pressedBackdrop && outsideRanking(event)) ranking.close(); pressedBackdrop=false});
ranking.addEventListener('close',()=>{rankRequest++;previewObserver?.disconnect();ranking.querySelector('section').replaceChildren()});
document.querySelector('#home').onclick=lobby;
document.querySelector('#rules').onclick = () => modal(`<h2>${t('How to play','Как играть')}</h2>
  <p>${t('Choose a bracket size. In each pair, choose who you want to advance to the next round. Tap their name to see some of their best-known work. The final pick wins your championship.',
  'Выбери размер турнира. В каждой паре реши, кто пройдёт в следующий раунд. Нажми на имя, чтобы увидеть его известные работы. В финале твой выбор определит победителя.')}</p>
  <p>${t('Your bracket saves after every choice.','Турнир сохраняется после каждого выбора.')}</p>`);
// Language picker styled like the rest of the game (a native select can't be).
const languageButton = document.querySelector('#language'), languageMenu = document.querySelector('.lang-menu');
const languageOpen = open => { languageMenu.hidden = !open; languageButton.setAttribute('aria-expanded', open); };
languageButton.onclick = event => { event.stopPropagation(); languageOpen(languageMenu.hidden); };
languageMenu.onclick = event => {
  const choice = event.target.closest('[data-lang]');
  if (!choice) return;
  event.stopPropagation();
  languageOpen(false);
  if (choice.dataset.lang === language) return;
  language = choice.dataset.lang;
  save(languageKey,language);
  updateHeader();
  if (scene === 'lobby') lobby(); else showGame();
};
document.addEventListener('click', event => { if (!languageMenu.hidden && !event.target.closest('.lang')) languageOpen(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !languageMenu.hidden) { languageOpen(false); languageButton.focus(); } });
updateHeader();
window.gameBack=()=>{if(dialog.open){dialog.close();return true}if(ranking.open){ranking.close();return true}if(scene!=='lobby'){lobby();return true}return false};
selectPack(read('big-championship:pack'));





