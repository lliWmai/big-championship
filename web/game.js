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
let language = read(languageKey) || (navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en');
const t = (en, ru) => language === 'ru' ? ru : en;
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
  document.querySelector('#language').value = language;
  document.querySelector('#language').setAttribute('aria-label',t('Language','Язык'));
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
function selectPack(id) {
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
  save('big-championship:pack', pack.id);
}
function modal(html) {
  dialog.querySelector('section').innerHTML = html;
  if (!dialog.open) dialog.showModal();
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
function show(html) {
  document.body.classList.toggle('in-duel', scene === 'duel');
  app.innerHTML = html;
  window.scrollTo(0, 0);
}
const COVERS = {
  'hollywood-creator-v1': ['cover-al-pacino.jpg','performances/andrew-garfield.jpg','performances/anthony-hopkins.jpg','performances/ben-affleck.jpg'],
  'best-actress-v1': ['cover-anne-hathaway.jpg','cover-amy-adams.jpg','cover-cameron-diaz.jpg','cover-megan-fox.jpg']
};
let openHalf = '';
function lobbyHalf() {
  const ongoing = run && run.votes.length < run.seed.length-1;
  const name = female() ? t('Best<br>actress','Лучшая<br>актриса') : t('Best<br>actor','Лучший<br>актёр');
  const people = female() ? t('ACTRESSES',quantity(actors.size,'АКТРИСА','АКТРИСЫ','АКТРИС')) : t('ACTORS',quantity(actors.size,'АКТЁР','АКТЁРА','АКТЁРОВ'));
  const act = (name,style,label,extra='') => `<button type="button" class="${style}" data-pack="${esc(pack.id)}" data-act="${name}"${extra}>${label}</button>`;
  return `<div class="side ${female()?'s-actresses':'s-actors'}" role="group" tabindex="0" data-half="${esc(pack.id)}" aria-label="${esc(title(pack))}">
    <div class="layer grid" aria-hidden="true">${(COVERS[pack.id] || pack.actors.slice(0,4).map(a => a.photo)).map(src => `<img src="${esc(src)}" alt="" draggable="false">`).join('')}</div>
    <div class="layer tint"></div>
    <div class="copy">
      <h1>${name}</h1>
      <p class="count"><strong>${actors.size}</strong>${people}</p>
      <div class="acts">
        ${ongoing ? act('resume','enter',t('Resume bracket','Продолжить турнир')) : act('setup','enter',t('Enter championship','Начать турнир'))}
        ${ongoing ? act('setup','again',t('Start a new bracket','Новый турнир')) : run ? act('resume','again',t('View champion','Победитель')) : ''}
        ${act('standings','rank',rankingTitle(),' aria-haspopup="dialog"')}
      </div>
    </div>
  </div>`;
}
function lobby() {
  scene = 'lobby';
  // Each half shows its own saved bracket; the current championship stays selected.
  const current = [pack,actors,run,lastResult];
  const halves = PACKS.map(p => {
    if (p === current[0]) [pack,actors,run,lastResult] = current; else selectPack(p.id);
    return lobbyHalf();
  });
  [pack,actors,run,lastResult] = current;
  save('big-championship:pack', pack.id);
  show(`<section class="split" aria-label="${t('Choose a championship','Выбор чемпионата')}">${halves.join('')}<div class="seam"></div></section>`);
  splitMenu(app.querySelector('.split'));
}
function splitMenu(split) {
  const sides = [...split.querySelectorAll('.side')], first = sides[0].dataset.half;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (n,a,b) => Math.min(Math.max(n,a),b);
  const state = new Map(sides.map(side => [side,{dx:0,dy:0,lx:null,ly:null,x:0,y:0}]));
  let px=0, py=0, aimX=0, aimY=0, frame=0, until=0, opening=false;
  const open = id => {
    openHalf = id;
    split.classList.toggle('a', id === first);
    split.classList.toggle('b', Boolean(id) && id !== first);
    split.style.setProperty('--seam', (!id ? .5 : id === first ? 1.7/2.25 : .55/2.25)*100+'%');
  };
  const tick = now => {
    px += (aimX-px)*(calm?1:.12); py += (aimY-py)*(calm?1:.12);
    let busy = Math.abs(aimX-px)+Math.abs(aimY-py) > .001 || now < until;
    for (const side of sides) {
      const grid = side.querySelector('.grid'), pan = state.get(side);
      let x=0, y=0;
      if (side.dataset.half === openHalf) {
        // Let the portraits travel only as far as they still cover the half.
        const zoom=1.2, w=grid.offsetWidth, h=grid.offsetHeight;
        const left=grid.offsetLeft+w*(1-zoom)/2, top=grid.offsetTop+h*(1-zoom)/2;
        const baseX=px*-26+(openHalf===first?-14:14), baseY=py*-18;
        const width=Math.max(w,grid.scrollWidth)*zoom, height=Math.max(h,grid.scrollHeight)*zoom;
        x=clamp(-pan.dx*1.6, Math.min(side.clientWidth-left-width-baseX,0), Math.max(-left-baseX,0));
        y=clamp(-pan.dy*1.6, Math.min(side.clientHeight-top-height-baseY,0), Math.max(-top-baseY,0));
        pan.dx=-x/1.6; pan.dy=-y/1.6;
      }
      pan.x += (x-pan.x)*(calm?1:.1); pan.y += (y-pan.y)*(calm?1:.1);
      busy ||= Math.abs(x-pan.x)+Math.abs(y-pan.y) > .2;
      grid.style.setProperty('--tx',pan.x.toFixed(1)+'px');
      grid.style.setProperty('--ty',pan.y.toFixed(1)+'px');
      side.style.setProperty('--px',px.toFixed(3));
      side.style.setProperty('--py',py.toFixed(3));
    }
    frame = busy && split.isConnected ? requestAnimationFrame(tick) : 0;
  };
  const wake = (ms=0) => { until=Math.max(until,performance.now()+ms); frame ||= requestAnimationFrame(tick); };
  const choose = (side,event) => {
    Object.assign(state.get(side),{dx:0,dy:0,lx:event?.clientX ?? null,ly:event?.clientY ?? null});
    open(side.dataset.half); wake(800);
  };
  for (const side of sides) {
    const pan = state.get(side), opened = () => side.dataset.half === openHalf;
    side.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse') choose(side,event)});
    side.addEventListener('focusin',()=>{if(!opened()) choose(side)});
    side.addEventListener('pointerdown',event=>{
      opening = false;
      if (event.pointerType==='mouse') return;
      if (!opened()) { opening = true; choose(side,event); }
      else { pan.lx=event.clientX; pan.ly=event.clientY; }
    });
    side.addEventListener('pointermove',event=>{
      if (!opened() || event.pointerType!=='mouse' && !event.buttons) return;
      if (pan.lx!==null) { pan.dx+=event.clientX-pan.lx; pan.dy+=event.clientY-pan.ly; }
      pan.lx=event.clientX; pan.ly=event.clientY; wake();
    });
  }
  // The tap that opens a half must not also press a button that appears under the finger.
  split.addEventListener('click',event=>{
    if (opening && event.detail) { event.preventDefault(); event.stopPropagation(); }
    opening = false;
  },true);
  split.addEventListener('pointermove',event=>{
    if (event.pointerType!=='mouse') return;
    const box=split.getBoundingClientRect();
    aimX=(event.clientX-box.left)/box.width*2-1; aimY=(event.clientY-box.top)/box.height*2-1; wake();
  });
  split.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){open('');aimX=aimY=0;wake(800)}});
  open(openHalf);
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
    for (const id of next.pair) upcoming.add(clipSource(actors.get(id),next.round.length).replace(/\.mp4$/,'.jpg'));
  }
  for (const src of upcoming) { const image=new Image(); image.src=src; }
  show(`<div class="match-info"><h2 class="stage">${stage}</h2>
    <strong class="pair-count" aria-label="${pairLabel}">${pairNumber}<small>/${pairCount}</small></strong>
    <div class="hint"><button class="hint-toggle" aria-expanded="false" aria-controls="choice-tip">${t('Choose the best',female() ? 'Выбери лучшую' : 'Выбери лучшего')} ⓘ</button>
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
    return `<li><img src="posters/${film.id}.jpg" alt="" width="84" height="126">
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
  if(button.dataset.pack && button.dataset.pack!==pack.id) selectPack(button.dataset.pack);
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
document.querySelector('#language').onchange = event => {
  language = event.target.value;
  save(languageKey,language);
  updateHeader();
  if (scene === 'lobby') lobby(); else showGame();
};
updateHeader();
window.gameBack=()=>{if(dialog.open){dialog.close();return true}if(ranking.open){ranking.close();return true}if(scene!=='lobby'){lobby();return true}return false};
selectPack(read('big-championship:pack'));
lobby();





