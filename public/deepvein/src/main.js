'use strict';
// Keep the original key so existing players retain their progress after the rename.
const SAVE_KEY = 'corebreaker.save.v1';

const Game = {
  save: null, state: 'title', run: null, demo: null, demoBot: {}, coinsShown: 0,
  input: { mouse: !(window.matchMedia && matchMedia('(pointer: coarse)').matches), x: -1, y: -1, down: false, touchOffset: 0 },
  t: 0, endT: 0, trans: null, lastWarn: 99, saveT: 0, tutT: 0,

  persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.save)); } catch (e) { /* storage unavailable */ }
  },
  load() {
    let s = null;
    try { const raw = localStorage.getItem(SAVE_KEY); if (raw) s = JSON.parse(raw); } catch (e) { s = null; }
    const base = newSave();
    if (s && typeof s === 'object') {
      Object.assign(base, s);
      base.stats = Object.assign(newSave().stats, s.stats || {});
      base.settings = Object.assign(newSave().settings, s.settings || {});
      base.levels = s.levels || {}; base.seen = s.seen || {};
    }
    this.save = base;
  },

  transition(fn) {
    if (this.trans) return;
    this.trans = { t: 0, fn, done: false };
  },

  startRun() {
    if (this.state === 'run' || this.trans) return;
    Sfx.click();
    this.transition(() => {
      this.state = 'run';
      fxReset();
      this.coinsShown = 0;
      this.run = newRun(this.save);
      const p = this.input;
      if (p.x >= 0) { const w = screenToWorld(p.x, p.y - p.touchOffset); this.run.cx = clamp(w.x, -0.5, GW + 0.5); this.run.cy = clamp(w.y, -0.5, GH + 0.5); }
      this.endT = 0; this.lastWarn = 99; this.tutT = 0;
      Sfx.setMusic('run'); Sfx.setIntensity(0);
      setTimeout(() => Sfx.go(), 150);
      banner('DIG!', '#ffd23f', { life: 0.9, scale: 4, y: 0.42 });
    });
  },

  finishRun() {
    const run = this.run, save = this.save;
    save.coins += run.coins;
    save.stats.runs++;
    save.stats.cubes += run.cubes;
    save.stats.totalCoins += run.coins;
    const newBest = run.bestCombo > save.stats.bestCombo && save.stats.runs > 1;
    save.stats.bestCombo = Math.max(save.stats.bestCombo, run.bestCombo);
    if (run.cleared) {
      save.depth++;
      save.stats.bestDepth = Math.max(save.stats.bestDepth, save.depth);
    }
    this.persist();
    const results = { cubes: run.cubes, combo: run.bestCombo, coins: run.coins, cleared: run.cleared, gold: run.gold + run.diamonds, newBest };
    this.transition(() => {
      this.state = 'tree';
      this.coinsShown = 0;
      fxReset();
      treeEnter(results);
    });
  },

  rebirth() {
    const save = this.save, gain = starsForRebirth(save);
    if (gain <= 0) return;
    Sfx.layer();
    this.transition(() => {
      save.stars += gain;
      save.stats.rebirths++;
      save.coins = 0;
      const keep = {};
      for (const n of NODES) if (n.star && save.levels[n.id]) keep[n.id] = save.levels[n.id];
      save.levels = keep;
      save.depth = 1;
      const seen = {};
      for (const n of NODES) if (n.star && save.seen[n.id]) seen[n.id] = 1;
      save.seen = seen;
      Tree.camX = Tree.camY = Tree.tcx = Tree.tcy = 0;
      this.persist();
      treeEnter(null);
      Tree.toast = { text: '+' + gain + ' STARS! SPEND THEM ON THE GOLDEN NODES', t: 0, col: '#fff07a' };
    });
  },
};

// ---------- canvas / scaling ----------
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: false });
let SCALE = 1;
function resize() {
  const dpr = window.devicePixelRatio || 1;
  const cw = window.innerWidth, ch = window.innerHeight;
  const dw = Math.floor(cw * dpr), dh = Math.floor(ch * dpr);
  const target = Math.min(dw, dh) < 900 ? 235 : 250;
  SCALE = Math.max(1, Math.round(Math.min(dw, dh) / target));
  View.W = Math.ceil(dw / SCALE); View.H = Math.ceil(dh / SCALE);
  canvas.width = View.W; canvas.height = View.H;
  canvas.style.width = (View.W * SCALE / dpr) + 'px';
  canvas.style.height = (View.H * SCALE / dpr) + 'px';
  ctx.imageSmoothingEnabled = false;
  layoutView();
  View.bgKey = '';
}
window.addEventListener('resize', resize);

// ---------- input ----------
function toLocal(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * View.W, y: (e.clientY - r.top) / r.height * View.H };
}
function onPointer(type, e) {
  const p = toLocal(e);
  const isMouse = e.pointerType === 'mouse';
  const inp = Game.input;
  inp.mouse = isMouse;
  inp.x = p.x; inp.y = p.y;
  inp.touchOffset = isMouse ? 0 : 18;
  if (type === 'down') { inp.down = true; UI.down = true; Sfx.init(); }
  if (type === 'up') { inp.down = false; }
  if (Game.trans) { if (type === 'up') UI.down = false; return; }
  if (Game.state === 'title') {
    if (type === 'up') startFromTitle();
  } else if (Game.state === 'tree') {
    treePointer(type, p.x, p.y, isMouse);
  }
  if (type === 'up') UI.down = false;
}
canvas.addEventListener('pointerdown', e => { e.preventDefault(); canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId); onPointer('down', e); });
canvas.addEventListener('pointermove', e => { e.preventDefault(); onPointer('move', e); });
canvas.addEventListener('pointerup', e => { e.preventDefault(); onPointer('up', e); });
canvas.addEventListener('pointercancel', e => { onPointer('up', e); });
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('wheel', e => {
  if (Game.state !== 'tree') return;
  e.preventDefault();
  Tree.tcx -= e.deltaX * 0.5; Tree.tcy -= e.deltaY * 0.5; clampCam();
}, { passive: false });
window.addEventListener('keydown', e => {
  Sfx.init();
  if (e.code === 'Space' || e.code === 'Enter') {
    e.preventDefault();
    if (Game.state === 'title') startFromTitle();
    else if (Game.state === 'tree') {
      if (Tree.confirm) return;
      if (Tree.results) { if (Tree.results.t > 0.4) Tree.results = null; }
      else Game.startRun();
    }
  }
  if (e.code === 'Escape') { if (Tree.confirm) Tree.confirm = null; else if (Tree.results) Tree.results = null; }
  if (e.code === 'KeyM') toggleSetting('music');
});
document.addEventListener('visibilitychange', () => { if (document.hidden && Game.save) Game.persist(); });

function startFromTitle() {
  Sfx.init();
  Sfx.setOn('sfx', Game.save.settings.sfx); Sfx.setOn('music', Game.save.settings.music);
  if (Game.save.stats.runs === 0) Game.startRun();
  else {
    Sfx.click();
    Game.transition(() => { Game.state = 'tree'; fxReset(); treeEnter(null); });
  }
}

// ---------- title / attract mode ----------
const DEMO_SAVE = (() => {
  const s = newSave();
  Object.assign(s.levels, { power: 6, sharp: 2, size: 5, speed: 6, crowd: 5, spawn: 5, tall: 3, tnt: 4, gold: 4, drone: 2, crit: 3, pulse: 2 });
  return s;
})();
let demoLayer = 1;
function newDemo() {
  const theme = demoLayer;
  Game.demo = newRun(DEMO_SAVE, { demo: true, depth: theme });
  Game.demo.timeLeft = 9999;
  // make demo cubes easy so the attract loop is lively
  for (const b of Game.demo.blocks) for (const c of b.cubes) { c.hp = c.max = 3; }
  Game.demo.L = theme;
  Game.demoBot = {};
  Game.demoT = 0;
  demoLayer = demoLayer % 10 + 1;
}
function updateTitle(dt) {
  if (!Game.demo) newDemo();
  const d = Game.demo;
  Game.demoT += dt;
  // keep cube HP low in demo
  for (const b of d.blocks) for (const c of b.cubes) if (c.max > 3) { c.hp = c.max = 3; }
  botStep(d, Game.demoBot, dt, 6);
  updateRun(d, dt);
  d.events = d.events.filter(e => e.t !== 'end' && e.t !== 'milestone' && e.t !== 'coreSpawn');
  fxConsume(d, d.events); d.events.length = 0;
  fxUpdate(dt, d);
  Game.coinsShown = 0;
  if (Game.demoT > 9) { fxReset(); newDemo(); }
}
function drawTitle(t) {
  const d = Game.demo;
  if (d) drawRunScene(ctx, d, t);
  const W = View.W, H = View.H;
  ctx.globalAlpha = 0.35; rect(ctx, 0, 0, W, H, '#0a0614'); ctx.globalAlpha = 1;
  const s1 = W < 300 ? 4 : 5;
  const ly = Math.round(H * (H > W ? 0.14 : 0.08));
  drawLogoLine('DEEPVEIN', W / 2, ly, s1, t, 0);
  const sub = 'DRILL. SMASH. UPGRADE. GO DEEPER.';
  Font.draw(ctx, sub, W / 2, ly + 7 * s1 + 16, '#c9a8ff', { align: 'center', outline: '#0a0614' });
  if (Math.floor(t * 2.2) % 2 === 0) {
    const msg = (Game.input.mouse ? 'CLICK' : 'TAP') + (Game.save.stats.runs ? ' TO CONTINUE' : ' TO PLAY');
    Font.draw(ctx, msg, W / 2, H * 0.78, '#ffffff', { align: 'center', scale: 2, outline: '#0a0614', shadow: '#0a0614' });
  }
  if (Game.save.stats.runs) Font.draw(ctx, 'DEPTH ' + Game.save.depth + '  -  BEST COMBO ' + Game.save.stats.bestCombo + 'X', W / 2, H * 0.78 + 22, '#8a80b0', { align: 'center', outline: '#0a0614' });
  Font.draw(ctx, 'V1.0', W - 4, H - 10, '#4a4466', { align: 'right' });
}
const LOGO_COLS = ['#ffd23f', '#ff9a3c', '#ff5d5d', '#ff5fd0', '#c77dff', '#4fb4ff', '#5ee67a'];
function drawLogoLine(text, cx, y, s, t, off) {
  const w = Font.width(text, s);
  const pos = [];
  let x = cx - w / 2;
  for (let i = 0; i < text.length; i++) {
    pos.push({ ch: text[i], x, y: y + Math.round(Math.sin(t * 3 + (i + off) * 0.6) * 3), col: LOGO_COLS[(i + off + Math.floor(t * 4)) % LOGO_COLS.length] });
    x += Font.width(text[i], s) + s;
  }
  // outline + drop shadow pass first so letters never overdraw each other
  for (const p of pos) {
    Font.draw(ctx, p.ch, p.x, p.y + s * 2, '#0a0614', { scale: s, outline: '#0a0614' });
    Font.draw(ctx, p.ch, p.x, p.y, '#0a0614', { scale: s, outline: '#0a0614' });
  }
  for (const p of pos) {
    Font.draw(ctx, p.ch, p.x, p.y, p.col, { scale: s });
    Font.draw(ctx, p.ch, p.x, p.y - Math.max(1, s >> 2), shade(p.col, 0.35), { scale: s });
    Font.draw(ctx, p.ch, p.x, p.y + 0, p.col, { scale: s });
  }
}

// ---------- run frame ----------
function updateRunState(dt) {
  const run = Game.run;
  const inp = Game.input;
  if (run.state === 'play' && inp.x >= 0) {
    const w = screenToWorld(inp.x, inp.y - inp.touchOffset);
    run.cx = clamp(w.x, -0.5, GW + 0.5); run.cy = clamp(w.y, -0.5, GH + 0.5);
  }
  let simDt = dt;
  if (FX.slowmo > 0) { FX.slowmo -= dt; simDt = dt * 0.3; }
  updateRun(run, simDt);
  // countdown beeps
  if (run.state === 'play') {
    const s = Math.ceil(run.timeLeft);
    if (s <= 3 && s < Game.lastWarn && s > 0) { Sfx.tickWarn(s); }
    Game.lastWarn = s;
  }
  Sfx.setIntensity(run.combo >= 8 || run.core ? 1 : 0);
  fxConsume(run, run.events); run.events.length = 0;
  fxUpdate(dt, run);
  Game.tutT += dt;
  if (run.state === 'over') {
    Game.endT += dt;
    if ((Game.endT > 1.3 && FX.coins.length === 0) || Game.endT > 3) {
      if (!Game.trans) Game.finishRun();
    }
  }
}
function drawRunFrame(t) {
  const run = Game.run;
  drawRunScene(ctx, run, t);
  drawRunHUD(ctx, run, t);
  // first-run tutorial
  if (Game.save.stats.runs === 0 && run.cubes < 3 && Game.tutT < 10 && run.state === 'play') {
    const s = worldToScreen(run.cx, run.cy, 0);
    const msg = Game.input.mouse ? 'MOVE THE DRILL OVER BLOCKS!' : 'DRAG THE DRILL OVER BLOCKS!';
    Font.draw(ctx, msg, View.W / 2, View.H - 22, '#ffffff', { align: 'center', outline: '#0a0614' });
    if (Math.floor(t * 4) % 2) ellipseLine(ctx, s.x, s.y, run.st.radius * 14.14 + 3, run.st.radius * 7.07 + 2, '#ffd23f');
  }
  drawFlash(ctx);
}

// ---------- transition (diamond wipe) ----------
function drawTransition(dt) {
  const tr = Game.trans; if (!tr) return;
  tr.t += dt;
  const D = 0.32;
  let k;
  if (tr.t < D) k = tr.t / D;
  else { if (!tr.done) { tr.done = true; tr.fn(); } k = 1 - (tr.t - D) / D; }
  if (tr.t > D * 2) { Game.trans = null; return; }
  const cell = 16;
  ctx.fillStyle = '#0a0614';
  for (let gy = -1; gy <= View.H / (cell / 2) + 1; gy++) {
    for (let gx = -1; gx <= View.W / cell + 1; gx++) {
      const cx = gx * cell + (gy % 2 ? cell / 2 : 0), cy = gy * (cell / 2);
      const kk2 = tr.t < D ? clamp(k * 1.5 - (cx / View.W) * 0.5, 0, 1) : clamp(k * 1.5 - (1 - cx / View.W) * 0.5, 0, 1);
      const r = Math.round(kk2 * cell);
      if (r <= 0) continue;
      for (let y = -r / 2; y <= r / 2; y++) {
        const hw = Math.round(r - Math.abs(y) * 2);
        if (hw > 0) ctx.fillRect(Math.round(cx - hw), Math.round(cy + y), hw * 2, 1);
      }
    }
  }
}

// ---------- main loop ----------
let lastT = performance.now();
function frame(now) {
  let dt = (now - lastT) / 1000; lastT = now;
  if (dt > 0.1) dt = 0.1;
  Game.t += dt;
  const t = Game.t;
  ctx.imageSmoothingEnabled = false;
  try {
    if (Game.state === 'title') { updateTitle(dt); drawTitle(t); }
    else if (Game.state === 'run') { updateRunState(dt); drawRunFrame(t); }
    else if (Game.state === 'tree') {
      treeUpdate(dt); drawTree(ctx, t);
      Game.saveT += dt;
      if (Game.saveT > 10) { Game.saveT = 0; Game.persist(); }
    }
    Game.save.stats.playTime += dt;
    drawTransition(dt);
  } catch (err) {
    console.error(err); // keep the loop alive no matter what
  }
  requestAnimationFrame(frame);
}

// ---------- boot ----------
function boot() {
  Game.load();
  Font.build();
  buildAllSprites();
  resize();
  Sfx.on.sfx = Game.save.settings.sfx; Sfx.on.music = Game.save.settings.music;
  Sfx.setMusic('menu');
  requestAnimationFrame(t => { lastT = t; frame(t); });
}
boot();
