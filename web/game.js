'use strict';
if (location.href.startsWith('file:///android_asset/')) {
  document.documentElement.classList.add('android-app');
}
// Phones held sideways get a compact layout (html.short), upright ones a stacked menu (html.tall)
// and stacked duels (html.upright). Chrome on Android can open a page
// sideways while still reporting the upright height: the layout then runs far below the screen
// until a reload. A page taller than the screen's short side gives that away; cap it (--vh is 1% of the height).
const shapes = {
  short: matchMedia('(max-height:520px) and (orientation:landscape)'),
  tall: matchMedia('(max-width:700px) and (min-height:521px)'),
  upright: matchMedia('(max-width:640px) and (orientation:portrait)')
};
function fitScreen() {
  const root = document.documentElement, side = Math.min(screen.width, screen.height);
  const stale = matchMedia('(pointer: coarse)').matches && side <= 520 && innerWidth > side * 1.2 && innerHeight > side;
  for (const name in shapes) root.classList.toggle(name, stale ? name === 'short' : shapes[name].matches);
  // leave room for the status and address bars, which the page can't measure in this state
  if (stale) root.style.setProperty('--vh', (side - 92) / 100 + 'px');
  else root.style.removeProperty('--vh');
}
fitScreen();
for (const name of ['resize', 'orientationchange', 'pageshow']) addEventListener(name, fitScreen);
for (const name in shapes) shapes[name].addEventListener('change', fitScreen);
window.visualViewport?.addEventListener('resize', fitScreen);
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
  'Back to the previous pair':'Revenir au duel précédent', 'Bracket progress':'Progression du tournoi', 'Championships':'Championnats',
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
// Split main menu. The halves resize with CSS; every frame the pictures are placed from the
// halves' current size, so the border, zoom and picture move as one and no gap can open.
// Computers: the early look, and the opened half's picture can be dragged up to its edges.
// Touch screens: a tap pins a half, and sliding a finger pans it. There the halves never change
// size: the second one slides over the first, and the border, pictures and text are all moved
// here in the same frame, so the text can't shake against the moving edge.
let menuOpen = ''; // the half pinned by a tap survives a redraw (e.g. language change)
const menuDrag = {}; // where each half's picture was dragged on a computer; kept for this launch only
function splitMenu(split) {
  const sides = [...split.querySelectorAll('.side')];
  const pc = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const narrow = {get matches() { return document.documentElement.classList.contains('tall'); }};
  const OPEN = pc ? 1.12 : 1.2, REST = 1.06, GLIDE = 130, GROW = 1.7/2.25, SHRINK = .55/2.25;
  split.classList.toggle('drag', pc);
  split.classList.toggle('touch', !pc);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const edge = {at:0, from:0, to:0, start:0, t:1}; // touch: where the border is, along the split
  // the same curve as the CSS transitions, cubic-bezier(.2,.7,.2,1)
  const ease = x => {
    if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1;
    let a = 0, b = 1, u = x;
    for (let n = 0; n < 20; n++) { u = (a + b) / 2; if (.6*u*(1-u)*(1-u) + .6*u*u*(1-u) + u*u*u < x) a = u; else b = u; }
    return 2.1*u*(1-u)*(1-u) + 3*u*u*(1-u) + u*u*u;
  };
  let active = '', px = 0, py = 0, tpx = 0, tpy = 0, raf = 0, until = 0, opening = false, drag = null, swallow = false;
  const clamp = (n, a, b) => a > b ? (a + b) / 2 : Math.min(Math.max(n, a), b);
  const st = new Map(sides.map(s => [s, {sc:REST, sc0:REST, sh:0, sh0:0, from:0, to:0, dx:0, dy:0, vx:0, vy:0, fx:0, fy:0, ox:0, oy:0, lx:null, ly:null, cs:1, cs0:1, cs1:1, dr:1, dr0:1, dr1:1}]));
  // Grid geometry doesn't change while the halves resize (only where it hangs from), so read it rarely.
  let geo = new Map();
  // exact (fractional) sizes: whole-pixel ones leave a hairline gap at the edges
  const box = el => el.getBoundingClientRect();
  const measure = () => sides.forEach((s, i) => {
    const g = s.querySelector('.grid'), f = g.children[i === 0 ? 1 : 0], keep = g.style.transform;
    g.style.transform = 'none';
    const r = box(s), b = box(g), fb = f ? box(f) : b;
    // the portraits can reach past the grid box, so the edges come from the pictures themselves
    let W = b.width, H = b.height;
    for (const img of g.children) { const q = box(img); W = Math.max(W, q.right - b.left); H = Math.max(H, q.bottom - b.top); }
    geo.set(s, {w:r.width, h:r.height, Wb:b.width, Hb:b.height, W, H, gl:b.left - r.left, gt:b.top - r.top,
      fx:fb.left - b.left + fb.width / 2, fy:fb.top - b.top + fb.height * .45});
    g.style.transform = keep;
    const acts = s.querySelector('.acts'); // how far a closed half slides its buttons out of view
    if (acts) { st.get(s).ah = acts.offsetHeight; s.style.setProperty('--ah', acts.offsetHeight + 'px'); }
  });
  // the visible part of a half
  const area = (s, i) => {
    if (pc) { const r = box(s); return {w:r.width, h:r.height}; }
    const W = split.clientWidth, H = split.clientHeight;
    return narrow.matches ? {w:W, h:i ? H - edge.at : edge.at} : {w:i ? W - edge.at : edge.at, h:H};
  };
  const size = s => { const a = area(s, sides.indexOf(s)); return narrow.matches ? a.h : a.w; };
  // how far this half's switch has got, 0 to 1
  const progress = s => {
    if (!pc) return edge.t;
    const p = st.get(s), span = p.to - p.from;
    return span ? Math.min(Math.max((size(s) - p.from) / span, 0), 1) : 1;
  };
  const edgeFor = k => (narrow.matches ? split.clientHeight : split.clientWidth) * (!k ? .5 : sides[0].dataset.k === k ? GROW : SHRINK);
  // touch: move the border and everything that hangs on it
  const layout = () => {
    const H = split.clientHeight, b = edge.at, up = narrow.matches;
    const xy = (x, y) => `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
    sides.forEach((s, i) => {
      const p = st.get(s);
      p.cs = p.cs0 + (p.cs1 - p.cs0) * edge.t; p.dr = p.dr0 + (p.dr1 - p.dr0) * edge.t;
      // text and shading stay by the visible bottom (upright) or outer side (sideways) of the half
      const x = i && !up ? -b : 0, y = up ? (i ? -b : b - H) : 0;
      if (i) s.style.transform = up ? xy(0, b) : xy(b, 0);
      s.querySelector('.tint').style.transform = xy(x, y);
      s.querySelector('.copy').style.transform = xy(x, y + (p.ah || 0) * p.dr) + ` scale(${p.cs.toFixed(4)})`;
    });
    split.querySelector('.seam').style.transform = up ? xy(0, b - 1) : xy(b - 1, 0);
  };
  const shiftFor = (s, i, k) => narrow.matches ? 0 : (i === 0 ? -1 : 1) * (k && s.dataset.k !== k ? 40 : 14);
  // place one half: base is the wanted offset; returns the offset actually used (never past the edges)
  const place = (s, i, w, h, sc, extraX, extraY, baseX, baseY) => {
    const m = geo.get(s);
    const gl = m.gl + (pc && i === 1 && !narrow.matches ? w - m.w : 0), gt = m.gt + (pc && i === 1 && narrow.matches ? h - m.h : 0);
    const vl = gl + m.Wb * (1 - sc) / 2, vt = gt + m.Hb * (1 - sc) / 2;
    const x = clamp(baseX + extraX, w - (vl + m.W * sc), -vl), y = clamp(baseY + extraY, h - (vt + m.H * sc), -vt);
    return {x, y, vl, vt};
  };
  const lead = (s, i, w, h, sc, extraX, extraY) => {
    const m = geo.get(s), p = place(s, i, w, h, sc, 0, 0, 0, 0);
    return {x:w / 2 - (p.vl + m.fx * sc) - extraX, y:h / 2 - (p.vt + m.fy * sc) - extraY};
  };
  const offset = (s, t) => {
    const p = st.get(s), on = s.dataset.k === active;
    return {x:p.ox * (1 - t) + (on ? p.vx : 0), y:p.oy * (1 - t) + (on ? p.vy : 0)};
  };
  let last = 0;
  const tick = now => {
    if (!split.isConnected) { raf = 0; return; }
    const dt = Math.min(Math.max(now - (last || now - 16), 1), 50); last = now;
    px += (tpx - px) * .12; py += (tpy - py) * .12;
    let busy = Math.abs(tpx - px) + Math.abs(tpy - py) > .002 || now < until;
    if (!pc) {
      edge.t = still ? 1 : ease((now - edge.start) / 750);
      edge.at = edge.from + (edge.to - edge.from) * edge.t;
      if (edge.t < 1) busy = true;
      layout();
    }
    sides.forEach((s, i) => {
      const p = st.get(s), g = s.querySelector('.grid'), {w, h} = area(s, i);
      if (!geo.has(s)) return;
      // progress of this half's resize decides how far zoom and shift have moved
      const t = progress(s);
      const sc = p.sc0 + (p.sc - p.sc0) * t, shift = p.sh0 + (p.sh - p.sh0) * t;
      const ex = px * -26 + shift, ey = py * -18, k = s.dataset.k;
      // the picture follows the lead face; a drag or pan is kept as an offset from there
      // a drag or pan sets where the picture should go; it glides there instead of snapping
      if (k === active) {
        const md = pc ? menuDrag[k] || (menuDrag[k] = {x:0, y:0}) : null, gx = md ? md.x : p.dx, gy = md ? md.y : p.dy;
        const k1 = 1 - Math.exp(-dt / GLIDE); // same feel at 60 and 120 Hz
        p.vx += (gx - p.vx) * k1; p.vy += (gy - p.vy) * k1;
        if (Math.abs(gx - p.vx) + Math.abs(gy - p.vy) < .3) { p.vx = gx; p.vy = gy; } else busy = true;
      }
      // (the offset the half had before the switch fades out with the same progress, so nothing jumps)
      const d = lead(s, i, w, h, sc, ex, ey), o = offset(s, t);
      let at = place(s, i, w, h, sc, ex, ey, d.x + o.x, d.y + o.y);
      if (k === active && !pc) {
        // a finger pan is counted from where the picture already stands, and a pan past the edge doesn't build up
        const at0 = place(s, i, w, h, sc, ex, ey, d.x + o.x - p.vx, d.y + o.y - p.vy);
        const goal = place(s, i, w, h, sc, ex, ey, at0.x - ex + p.dx, at0.y - ey + p.dy);
        p.dx = goal.x - at0.x; p.dy = goal.y - at0.y;
        at = place(s, i, w, h, sc, ex, ey, at0.x - ex + p.vx, at0.y - ey + p.vy);
        p.vx = at.x - at0.x; p.vy = at.y - at0.y;
      }
      p.ux = at.x - ex - d.x; p.uy = at.y - ey - d.y; // where the picture really stands, for the next switch
      g.style.setProperty('--tx', at.x.toFixed(1) + 'px');
      g.style.setProperty('--ty', at.y.toFixed(1) + 'px');
      g.style.setProperty('--sc', sc.toFixed(4));
      s.style.setProperty('--px', px.toFixed(3)); s.style.setProperty('--py', py.toFixed(3));
    });
    raf = busy ? requestAnimationFrame(tick) : 0;
    if (!raf) last = 0;
  };
  const kick = (ms = 0) => { until = Math.max(until, performance.now() + ms); if (!raf) raf = requestAnimationFrame(tick); };
  const set = k => {
    if (k === active) return;
    const total = narrow.matches ? split.clientHeight : split.clientWidth;
    sides.forEach((s, i) => {
      const p = st.get(s), t = progress(s);
      // start from wherever the last animation got to, so a quick switch back doesn't jump
      p.sc0 = p.sc0 + (p.sc - p.sc0) * t; p.sh0 = p.sh0 + (p.sh - p.sh0) * t;
      const o = p.ux === undefined ? offset(s, t) : {x:p.ux, y:p.uy}; p.ox = o.x; p.oy = o.y; p.dx = p.dy = p.vx = p.vy = 0;
      p.from = size(s); p.to = total * (!k ? .5 : s.dataset.k === k ? GROW : SHRINK);
      p.sc = s.dataset.k === k ? OPEN : REST; p.sh = shiftFor(s, i, k);
      // a closed half's text shrinks and its buttons sink out of view
      p.cs0 = p.cs; p.dr0 = p.dr; p.cs1 = k && s.dataset.k !== k ? .62 : 1; p.dr1 = !k ? 1 : s.dataset.k === k ? 0 : .62;
    });
    if (!pc) { edge.from = edge.at; edge.to = edgeFor(k); edge.start = performance.now(); edge.t = 0; }
    active = menuOpen = k;
    sides.forEach(s => { s.classList.toggle('on', s.dataset.k === k); s.classList.toggle('off', !!k && s.dataset.k !== k); });
    const i = sides.findIndex(s => s.dataset.k === k);
    split.style.setProperty('--seam', (i < 0 ? 50 : i === 0 ? GROW * 100 : SHRINK * 100) + '%');
    kick(900);
  };
  sides.forEach((s, i) => {
    s.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !drag) set(s.dataset.k); });
    s.addEventListener('focusin', () => set(s.dataset.k));
    s.addEventListener('pointerdown', e => {
      opening = swallow = false;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      // the tap that opens a closed half only opens it
      if (active !== s.dataset.k) { if (e.pointerType !== 'mouse') { opening = true; set(s.dataset.k); } return; }
      const p = st.get(s);
      if (pc) { const d = menuDrag[s.dataset.k] || {x:0, y:0}; drag = {s, id:e.pointerId, x0:e.clientX, y0:e.clientY, dx:d.x, dy:d.y, moved:false}; }
      else { p.lx = e.clientX; p.ly = e.clientY; p.lt = performance.now(); p.fx = p.fy = 0; }
    });
    s.addEventListener('pointermove', e => {
      const p = st.get(s);
      if (!pc) {
        if (s.dataset.k !== active || !e.buttons || p.lx === null) return;
        const mx = e.clientX - p.lx, my = e.clientY - p.ly, now = performance.now(), dt = Math.max(now - (p.lt || now - 16), 1);
        p.dx += mx; p.dy += my; p.lx = e.clientX; p.ly = e.clientY; p.lt = now;
        p.fx = p.fx * .6 + mx / dt * .4; p.fy = p.fy * .6 + my / dt * .4; kick(); // finger speed, for a soft fling on release
        return;
      }
      if (!drag || drag.s !== s || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 8) return;
        drag.moved = true; s.classList.add('dragging');
        try { s.setPointerCapture(e.pointerId); } catch {}
      }
      // keep the stored spot inside the edges so dragging back responds at once
      const r = box(s), w = r.width, h = r.height, ex = px * -26 + p.sh, ey = py * -18, l = lead(s, i, w, h, p.sc, ex, ey);
      const at = place(s, i, w, h, p.sc, ex, ey, l.x + drag.dx + dx, l.y + drag.dy + dy);
      menuDrag[s.dataset.k] = {x:at.x - ex - l.x, y:at.y - ey - l.y}; kick();
    });
    const end = e => {
      if (!pc) {
        const p = st.get(s);
        if (p.lx !== null && performance.now() - p.lt < 80) { p.dx += p.fx * 140; p.dy += p.fy * 140; kick(); }
        p.lx = null; p.fx = p.fy = 0; return;
      }
      if (!drag || drag.s !== s || drag.id !== e.pointerId) return;
      if (drag.moved) swallow = true; // a drag that ends on a button must not press it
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
    tpx = (e.clientX - r.left) / r.width * 2 - 1; tpy = (e.clientY - r.top) / r.height * 2 - 1; kick();
  });
  // leaving the menu with the mouse keeps the opened half and its picture where they are
  const refresh = () => { measure(); kick(); };
  measure();
  active = '__';
  set(menuOpen); // a redraw (e.g. language change) keeps the opened half
  sides.forEach(s => { const p = st.get(s); p.sc0 = p.sc; p.sh0 = p.sh; p.from = p.to; p.cs0 = p.cs1; p.dr0 = p.dr1; }); // no animation on first paint
  edge.at = edge.from = edge.to; edge.start = -1e4; edge.t = 1;
  tick(performance.now());
  let lastW = split.clientWidth, lastH = split.clientHeight;
  new ResizeObserver(() => {
    if (!split.isConnected || (split.clientWidth === lastW && split.clientHeight === lastH)) return;
    lastW = split.clientWidth; lastH = split.clientHeight;
    const total = narrow.matches ? lastH : lastW;
    sides.forEach(s => { const p = st.get(s); p.from = p.to = total * (!active ? .5 : s.dataset.k === active ? GROW : SHRINK); p.sc0 = p.sc; p.sh0 = p.sh = shiftFor(s, sides.indexOf(s), active); p.cs0 = p.cs1; p.dr0 = p.dr1; });
    edge.at = edge.from = edge.to = edgeFor(active); edge.start = -1e4; edge.t = 1;
    refresh();
  }).observe(split);
  sides.forEach(s => s.querySelectorAll('img').forEach(img => img.complete || img.addEventListener('load', refresh, {once:true})));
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
  // One step back per pair: allowed again only after a new choice.
  const canUndo = run.votes.length > 0 && run.back !== false;
  show(`<div class="match-info"><div class="stage-box"><button class="undo" data-act="undo" ${canUndo ? '' : 'disabled'} aria-label="${t('Back to the previous pair','Вернуться к предыдущей паре')}"></button><h2 class="stage">${stage}</h2></div>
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
  run.votes.push(id); run.back = true; save(key(), run);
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
function undo() {
  if (scene !== 'duel' || performance.now() < lockUntil || !run.votes.length || run.back === false) return;
  lockUntil = performance.now() + 350;
  run.votes.pop(); run.back = false; save(key(), run);
  showGame();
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
const actions={setup,begin,resume:showGame,lobby,standings,undo};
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





