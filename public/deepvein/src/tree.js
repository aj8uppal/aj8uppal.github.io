'use strict';
// ---------- immediate-mode UI ----------
const UI = {
  buttons: [], next: [], hoverId: null, pressId: null,
  mx: -1, my: -1, down: false,
};
function uiBegin() { UI.next = []; }
function uiEnd() { UI.buttons = UI.next; }
function uiHit(x, y) {
  for (let i = UI.buttons.length - 1; i >= 0; i--) {
    const b = UI.buttons[i];
    if (x >= b.x && y >= b.y && x < b.x + b.w && y < b.y + b.h) return b;
  }
  return null;
}
function button(ctx, id, x, y, w, h, label, opts = {}) {
  x = Math.round(x); y = Math.round(y);
  UI.next.push({ id, x, y, w, h, cb: opts.cb });
  const hover = UI.hoverId === id, press = UI.pressId === id && UI.down;
  const base = opts.color || '#5ee67a';
  const dis = opts.disabled;
  const col = dis ? '#4a4460' : hover ? shade(base, 0.2) : base;
  const py = press ? 1 : 0;
  rect(ctx, x + 1, y + 2, w - 2, h - 1, '#0a0614');
  rect(ctx, x, y + 1 + py, w, h - 2, '#0a0614');
  rect(ctx, x + 1, y + py, w - 2, h - 1, '#0a0614');
  rect(ctx, x + 1, y + 1 + py, w - 2, h - 3, col);
  rect(ctx, x + 2, y + 1 + py, w - 4, 1, shade(col, 0.45));
  rect(ctx, x + 1, y + h - 3 + py, w - 2, 1, shade(col, -0.35));
  if (opts.icon) {
    ctx.drawImage(opts.icon, Math.round(x + w / 2 - opts.icon.width / 2), Math.round(y + h / 2 - opts.icon.height / 2 - 1 + py));
  } else {
    const s = opts.scale || 1;
    Font.draw(ctx, label, x + w / 2, y + Math.round((h - 2 - 7 * s) / 2) + py, dis ? '#8a84a0' : (opts.text || '#1a1028'), { align: 'center', scale: s });
  }
  return { x, y, w, h };
}

// ---------- tree screen ----------
const SP = 34; // node spacing
const Tree = {
  camX: 0, camY: 0, tcx: 0, tcy: 0,
  sel: null, hover: null, drag: null,
  pops: {}, buyFx: {}, sparks: [], rings: [], texts: [],
  results: null, confirm: null, t: 0, toast: null,
};

function treeEnter(results) {
  Tree.results = results ? Object.assign({ t: 0, shown: 0 }, results) : null;
  Tree.sel = null; Tree.hover = null;
  Tree.sparks.length = 0; Tree.rings.length = 0; Tree.texts.length = 0;
  queueReveals(results ? 1.2 : 0.2);
  Sfx.setMusic('menu');
}
function queueReveals(delay) {
  let k = 0;
  for (const n of NODES) {
    if (!nodeVisible(Game.save, n)) continue;
    if (!Game.save.seen[n.id]) {
      Game.save.seen[n.id] = 1;
      Tree.pops[n.id] = -(delay + k * 0.12);
      k++;
    }
  }
}
const STAR_IDS = NODES.filter(n => n.star).map(n => n.id);
function starColumnTop() { return Game.save.stars > 0 || Game.save.stats.rebirths > 0 ? 50 : 30; }
function nodeScreen(n) {
  if (n.star) return { x: 19, y: starColumnTop() + 14 + STAR_IDS.indexOf(n.id) * 33 };
  return { x: Math.round(View.W / 2 + Tree.camX + n.x * SP), y: Math.round(treeCenterY() + Tree.camY + n.y * SP) };
}
function treeCenterY() { return Math.round(View.H * 0.42); }

function nodeState(n) {
  const save = Game.save;
  const lvl = lv(save, n.id);
  if (n.id === 'drill') return { lvl, max: 0, kind: 'root' };
  const locked = nodeLocked(save, n);
  const maxed = lvl >= n.max;
  const cost = maxed ? 0 : nodeCost(n, lvl);
  const wallet = n.cur === 'stars' ? save.stars : save.coins;
  return { lvl, max: n.max, locked, maxed, cost, afford: !locked && !maxed && wallet >= cost, cur: n.cur || 'coins' };
}

function tryBuy(n) {
  const st = nodeState(n);
  if (st.kind === 'root') { Sfx.click(); return false; }
  if (st.locked || st.maxed || !st.afford) {
    Sfx.deny();
    Tree.buyFx[n.id] = { t: 0, deny: true };
    return false;
  }
  const save = Game.save;
  if (st.cur === 'stars') save.stars -= st.cost; else save.coins -= st.cost;
  save.levels[n.id] = st.lvl + 1;
  const nowMax = save.levels[n.id] >= n.max;
  Tree.buyFx[n.id] = { t: 0 };
  const p = nodeScreen(n);
  const col = BRANCH[n.br].color;
  for (let k = 0; k < (nowMax ? 40 : 18); k++) {
    const a = rand(TAU), s = rand(30, nowMax ? 140 : 90);
    Tree.sparks.push({ x: p.x, y: p.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.3, 0.7), col: Math.random() < 0.3 ? '#ffffff' : nowMax ? '#ffd23f' : col });
  }
  Tree.rings.push({ x: p.x, y: p.y, t: 0, life: 0.35, col: nowMax ? '#ffd23f' : col });
  Tree.texts.push({ x: p.x, y: p.y - 14, text: nowMax ? 'MAX!' : 'LV ' + save.levels[n.id], col: nowMax ? '#ffd23f' : '#ffffff', t: 0 });
  if (nowMax) Sfx.maxed(); else Sfx.buy(st.lvl);
  // reveal children
  const before = Object.keys(Tree.pops).length;
  queueReveals(0.15);
  if (Object.keys(Tree.pops).length > before) setTimeout(() => Sfx.reveal(), 150);
  Game.persist();
  return true;
}

function treeUpdate(dt) {
  Tree.t += dt;
  Tree.camX += (Tree.tcx - Tree.camX) * Math.min(1, dt * 14);
  Tree.camY += (Tree.tcy - Tree.camY) * Math.min(1, dt * 14);
  for (const id in Tree.pops) { Tree.pops[id] += dt; if (Tree.pops[id] > 1) delete Tree.pops[id]; }
  for (const id in Tree.buyFx) { Tree.buyFx[id].t += dt; if (Tree.buyFx[id].t > 0.4) delete Tree.buyFx[id]; }
  for (let i = Tree.sparks.length - 1; i >= 0; i--) {
    const s = Tree.sparks[i]; s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= Math.pow(0.05, dt); s.vy = s.vy * Math.pow(0.05, dt) + 60 * dt;
    if (s.life <= 0) Tree.sparks.splice(i, 1);
  }
  for (let i = Tree.rings.length - 1; i >= 0; i--) { Tree.rings[i].t += dt; if (Tree.rings[i].t > Tree.rings[i].life) Tree.rings.splice(i, 1); }
  for (let i = Tree.texts.length - 1; i >= 0; i--) { Tree.texts[i].t += dt; if (Tree.texts[i].t > 0.9) Tree.texts.splice(i, 1); }
  if (Tree.results) {
    const r = Tree.results; r.t += dt;
    const target = r.coins;
    if (r.t > 0.5 && r.shown < target) {
      r.shown = Math.min(target, r.shown + Math.max(1, target * dt * 1.6));
      Sfx.count(Math.floor(r.shown / Math.max(1, target) * 12));
    }
  }
  if (Tree.toast) { Tree.toast.t += dt; if (Tree.toast.t > 3) Tree.toast = null; }
}

function drawNode(ctx, n, t) {
  const st = nodeState(n);
  const p = nodeScreen(n);
  let pop = 1;
  if (Tree.pops[n.id] !== undefined) {
    const k = Tree.pops[n.id];
    if (k < 0) return; // not yet revealed
    pop = ease.outBack(clamp(k / 0.35, 0, 1));
  }
  const br = BRANCH[n.br];
  const fx = Tree.buyFx[n.id];
  let ox = 0, oy = 0;
  if (fx && fx.deny) ox = Math.round(Math.sin(fx.t * 60) * 2 * (1 - fx.t / 0.4));
  if (st.afford) oy = Math.round(Math.sin(t * 5 + n.x + n.y) * 1);
  if (fx && !fx.deny && fx.t < 0.12) oy -= 2;
  const S = Math.max(2, Math.round((n.id === 'drill' ? 23 : 19) * pop));
  const x = p.x - Math.floor(S / 2) + ox, y = p.y - Math.floor(S / 2) + oy;
  const owned = st.lvl > 0 || st.kind === 'root';
  let border, fill;
  if (st.kind === 'root') { border = '#ffffff'; fill = '#3a2a6a'; }
  else if (st.locked) { border = '#3a3456'; fill = '#141026'; }
  else if (st.maxed) { border = '#ffd23f'; fill = br.dark; }
  else if (st.afford) { border = Math.floor(t * 3) % 2 ? br.color : shade(br.color, 0.35); fill = owned ? br.dark : '#221a3e'; }
  else { border = owned ? shade(br.color, -0.25) : '#5a527a'; fill = owned ? br.dark : '#1a1430'; }
  // glow for affordable
  if (st.afford) { ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 5); rect(ctx, x - 2, y - 2, S + 4, S + 4, br.color); ctx.globalAlpha = 1; }
  if (st.maxed) { ctx.globalAlpha = 0.18 + 0.1 * Math.sin(t * 3 + n.x); rect(ctx, x - 2, y - 2, S + 4, S + 4, '#ffd23f'); ctx.globalAlpha = 1; }
  rect(ctx, x - 1, y, S + 2, S, '#0a0614'); rect(ctx, x, y - 1, S, S + 2, '#0a0614');
  rect(ctx, x, y, S, S, border);
  rect(ctx, x + 1, y + 1, S - 2, S - 2, fill);
  rect(ctx, x + 1, y + 1, S - 2, 1, shade(fill, 0.25));
  if (fx && !fx.deny && fx.t < 0.1) rect(ctx, x + 1, y + 1, S - 2, S - 2, '#ffffff');
  if (pop >= 0.9) {
    const icon = st.locked ? Sprites.lock : Sprites.icons[n.icon];
    if (icon) {
      if (!owned && !st.afford && !st.locked) ctx.globalAlpha = 0.55;
      ctx.drawImage(icon, Math.round(p.x - icon.width / 2 + ox), Math.round(p.y - icon.height / 2 + oy));
      ctx.globalAlpha = 1;
    }
    // level badge
    if (st.lvl > 0 && !st.maxed && st.kind !== 'root') {
      const txt = String(st.lvl), w = Font.width(txt) + 3;
      rect(ctx, x + S - w + 2, y - 3, w, 9, '#0a0614');
      Font.draw(ctx, txt, x + S - w + 4, y - 2, '#ffffff');
    }
    // label under node
    if (st.kind !== 'root') {
      let label, col;
      if (st.locked) { label = 'D' + n.d; col = '#6a6290'; }
      else if (st.maxed) { label = 'MAX'; col = '#ffd23f'; }
      else { label = (st.cur === 'stars' ? '*' : '@') + fmt(st.cost); col = st.afford ? '#ffffff' : '#ff7a7a'; }
      Font.draw(ctx, label, p.x, y + S + 3, col, { align: 'center', outline: '#0a0614' });
    }
  }
}

function drawTreeLines(ctx, t) {
  const save = Game.save;
  for (const n of NODES) {
    if (!n.p || !nodeVisible(save, n)) continue;
    if (Tree.pops[n.id] !== undefined && Tree.pops[n.id] < 0) continue;
    const par = NODE[n.p];
    const a = nodeScreen(par), b = nodeScreen(n);
    const owned = lv(save, n.id) > 0;
    const col = owned ? BRANCH[n.br].color : '#3a3058';
    let k = 1;
    if (Tree.pops[n.id] !== undefined) k = clamp(Tree.pops[n.id] / 0.3, 0, 1);
    const ex = lerp(a.x, b.x, k), ey = lerp(a.y, b.y, k);
    pixLine(ctx, a.x, a.y, ex, ey, '#0a0614', 3);
    pixLine(ctx, a.x, a.y, ex, ey, col, 2);
    if (owned) { // energy flow
      for (let q = 0; q < 2; q++) {
        const f = ((t * 0.8 + q * 0.5 + n.x * 0.13) % 1);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(lerp(a.x, b.x, f)), Math.round(lerp(a.y, b.y, f)), 2, 2);
      }
    }
  }
}

function drawTreeBg(ctx, t) {
  const theme = layerTheme(Game.save.depth);
  drawBackdrop(ctx, theme, t, Tree.camX, Tree.camY);
  ctx.globalAlpha = 0.6;
  ctx.fillStyle = 'rgba(10,6,20,0.55)'; ctx.fillRect(0, 0, View.W, View.H);
  ctx.globalAlpha = 1;
  // dotted grid
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  const ox = ((View.W / 2 + Tree.camX) % SP + SP) % SP, oy = ((treeCenterY() + Tree.camY) % SP + SP) % SP;
  for (let y = oy - SP / 2; y < View.H; y += SP / 2) for (let x = ox - SP / 2; x < View.W; x += SP / 2) ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
}

function drawTree(ctx, t) {
  uiBegin();
  drawTreeBg(ctx, t);
  drawTreeLines(ctx, t);
  for (const n of NODES) if (!n.star && nodeVisible(Game.save, n)) drawNode(ctx, n, t);
  if (nodeVisible(Game.save, NODE.sdmg)) {
    // fixed golden star column (never pans)
    const top = starColumnTop();
    ctx.globalAlpha = 0.9;
    panel(ctx, 2, top - 2, 34, STAR_IDS.length * 33 + 8, '#1e1a0c', '#6b5a16', '#fff07a');
    ctx.globalAlpha = 1;
    for (const id of STAR_IDS) drawNode(ctx, NODE[id], t);
  }
  for (const r of Tree.rings) {
    const k = r.t / r.life, rr = 8 + k * 22;
    ctx.globalAlpha = 1 - k; ellipseLine(ctx, r.x, r.y, rr, rr, r.col); ellipseLine(ctx, r.x, r.y, rr + 1, rr + 1, r.col); ctx.globalAlpha = 1;
  }
  for (const s of Tree.sparks) { ctx.fillStyle = s.col; ctx.fillRect(Math.round(s.x), Math.round(s.y), 2, 2); }
  for (const tx of Tree.texts) Font.draw(ctx, tx.text, tx.x, tx.y - tx.t * 20, tx.col, { align: 'center', outline: '#0a0614' });

  drawTreeHUD(ctx, t);
  if (Tree.results) drawResults(ctx, t);
  if (Tree.confirm) drawConfirm(ctx, t);
  uiEnd();
}

function drawTreeHUD(ctx, t) {
  const W = View.W, H = View.H, save = Game.save;
  // top-left wallet
  ctx.drawImage(Sprites.coinIcon, 5, 5, 14, 14);
  Font.draw(ctx, fmt(save.coins), 22, 5, '#ffd23f', { scale: 2, outline: '#1a1028' });
  if (save.stars > 0 || save.stats.rebirths > 0) {
    ctx.drawImage(Sprites.starIcon, 5, 22, 14, 14);
    Font.draw(ctx, fmt(save.stars), 22, 22, '#fff07a', { scale: 2, outline: '#1a1028' });
  }
  // top-right toggles
  const bw = 16;
  button(ctx, 'music', W - 4 - bw, 4, bw, 15, '', { color: save.settings.music ? '#4fb4ff' : '#4a4460', icon: Sprites.uiMusic, cb: () => toggleSetting('music') });
  button(ctx, 'sfx', W - 8 - bw * 2, 4, bw, 15, '', { color: save.settings.sfx ? '#4fb4ff' : '#4a4460', icon: Sprites.uiSfx, cb: () => toggleSetting('sfx') });
  Font.draw(ctx, 'DEPTH ' + save.depth, W - 8 - bw * 2 - 4, 5, '#ffffff', { align: 'right', outline: '#1a1028' });
  Font.draw(ctx, layerTheme(save.depth).name, W - 8 - bw * 2 - 4, 13, layerTheme(save.depth).mote, { align: 'right', outline: '#1a1028' });
  // rebirth
  const gain = starsForRebirth(save);
  if (gain > 0) {
    const label = 'REBIRTH +' + gain + '*';
    const w = Font.width(label) + 10;
    button(ctx, 'rebirth', W - 4 - w, 24, w, 15, label, { color: '#fff07a', cb: () => { Tree.confirm = { t: 0, gain }; Sfx.click(); } });
  }
  // bottom: info panel + dig button
  const digW = 74, digH = 24;
  const digX = Math.round(W / 2 - digW / 2), digY = H - digH - (Game.input.mouse ? 12 : 6);
  const pulse = Math.sin(t * 6) > 0 ? 0 : 1;
  button(ctx, 'dig', digX, digY - pulse, digW, digH, 'DIG!', { color: '#ffd23f', scale: 2, cb: () => Game.startRun() });
  if (Game.input.mouse) Font.draw(ctx, 'SPACE', W / 2, digY + digH + 1, '#6a6290', { align: 'center' });
  const n = Tree.hover || Tree.sel;
  if (n) drawInfoPanel(ctx, NODE[n], digY - 4, t);
  else drawHint(ctx, digY - 4, t);
  if (Tree.toast) {
    const k = Tree.toast.t;
    if (!(k > 2.5 && Math.floor(k * 20) % 2)) Font.draw(ctx, Tree.toast.text, W / 2, 44, Tree.toast.col || '#ffffff', { align: 'center', outline: '#1a1028' });
  }
  // tutorial pointers
  if (save.stats.runs >= 1 && save.stats.runs <= 3 && !Tree.results && !Tree.confirm) {
    let target = null;
    for (const nd of NODES) { const s = nodeState(nd); if (nodeVisible(save, nd) && s.afford) { if (!target || s.cost < nodeState(target).cost) target = nd; } }
    const by = Math.round(Math.sin(t * 8) * 2);
    if (target) {
      const p = nodeScreen(target);
      drawArrow(ctx, p.x, p.y - 16 + by, '#ffffff');
      Font.draw(ctx, 'BUY!', p.x, p.y - 30 + by, '#ffffff', { align: 'center', outline: '#1a1028' });
    } else {
      drawArrow(ctx, W / 2, digY - 8 + by, '#ffd23f');
    }
  }
}

function drawArrow(ctx, x, y, col) {
  x = Math.round(x); y = Math.round(y);
  for (let k = 0; k < 5; k++) { rect(ctx, x - k - 1, y - k - 1, k * 2 + 3, 1, '#1a1028'); }
  for (let k = 0; k < 4; k++) rect(ctx, x - k, y - k - 1, k * 2 + 1, 1, col);
  rect(ctx, x - 1, y - 9, 3, 5, '#1a1028'); rect(ctx, x, y - 9, 1, 5, col);
}

function drawHint(ctx, bottom, t) {
  const save = Game.save;
  const lines = [];
  if (save.stats.runs === 0) return;
  const tip = Game.input.mouse ? 'CLICK A NODE TO BUY. DRAG TO PAN.' : 'TAP A NODE, TAP AGAIN TO BUY. DRAG TO PAN.';
  lines.push(tip);
  const w = Math.min(View.W - 12, 240);
  const ls = lines.flatMap(l => Font.wrap(l, w - 10));
  const h = ls.length * 9 + 8;
  const y = bottom - h;
  ctx.globalAlpha = 0.85;
  panel(ctx, View.W / 2 - w / 2, y, w, h, '#140f26', '#2e2650', '#3e3466');
  ctx.globalAlpha = 1;
  ls.forEach((l, i) => Font.draw(ctx, l, View.W / 2, y + 5 + i * 9, '#8a80b0', { align: 'center' }));
}

function drawInfoPanel(ctx, n, bottom, t) {
  const st = nodeState(n);
  const W = View.W;
  const w = Math.min(W - 10, 250);
  const inner = w - 36;
  const descL = Font.wrap(n.desc, inner);
  let effect = '';
  if (n.show) effect = st.maxed ? n.show(st.lvl) : n.show(st.lvl) + ' > ' + n.show(st.lvl + 1);
  const effL = effect ? Font.wrap(effect, inner) : [];
  const h = 14 + descL.length * 9 + effL.length * 9 + 16;
  const x = Math.round(W / 2 - w / 2), y = bottom - h;
  const br = BRANCH[n.br];
  panel(ctx, x, y, w, h, '#1c1534', br.dark, br.color);
  const icon = Sprites.icons[n.icon];
  rect(ctx, x + 5, y + 5, 24, 24, '#0a0614');
  rect(ctx, x + 6, y + 6, 22, 22, br.dark);
  if (icon) ctx.drawImage(icon, x + 17 - icon.width, y + 17 - icon.height, icon.width * 2, icon.height * 2);
  Font.draw(ctx, n.name, x + 33, y + 5, br.color, { outline: '#0a0614' });
  if (st.kind !== 'root') Font.draw(ctx, st.maxed ? 'MAX' : 'LV ' + st.lvl + '/' + n.max, x + w - 6, y + 5, st.maxed ? '#ffd23f' : '#ffffff', { align: 'right' });
  let yy = y + 15;
  for (const l of descL) { Font.draw(ctx, l, x + 33, yy, '#d8d0f0'); yy += 9; }
  for (const l of effL) { Font.draw(ctx, l, x + 33, yy, '#7affa0'); yy += 9; }
  if (st.kind === 'root') return;
  // cost / buy
  const by = y + h - 15;
  if (st.locked) Font.draw(ctx, 'REACH DEPTH ' + n.d + ' TO UNLOCK', x + 33, by + 2, '#ff7a7a');
  else if (!st.maxed) {
    const cs = (st.cur === 'stars' ? '*' : '@') + ' ' + fmt(st.cost);
    Font.draw(ctx, cs, x + 33, by + 2, st.afford ? '#ffd23f' : '#ff7a7a');
    if (!Game.input.mouse) {
      button(ctx, 'buy', x + w - 46, by - 2, 40, 14, 'BUY', { color: st.afford ? '#5ee67a' : '#4a4460', disabled: !st.afford, cb: () => tryBuy(n) });
    } else Font.draw(ctx, st.afford ? 'CLICK TO BUY' : 'NEED ' + fmt(st.cost - (st.cur === 'stars' ? Game.save.stars : Game.save.coins)) + ' MORE', x + w - 6, by + 2, st.afford ? '#7affa0' : '#8a80b0', { align: 'right' });
  }
}

function drawResults(ctx, t) {
  const r = Tree.results, W = View.W, H = View.H;
  const k = ease.outBack(clamp(r.t / 0.35, 0, 1));
  ctx.globalAlpha = 0.6; rect(ctx, 0, 0, W, H, '#0a0614'); ctx.globalAlpha = 1;
  const rows = [['CUBES BROKEN', fmt(r.cubes)], ['BEST COMBO', r.combo + 'X']];
  if (r.gold) rows.push(['GOLD CUBES', fmt(r.gold)]);
  if (r.newBest) rows.push(['NEW BEST COMBO!', '']);
  const w = Math.min(W - 16, 220), h = 30 + rows.length * 10 + (r.cleared ? 52 : 42);
  const x = Math.round(W / 2 - w / 2), y = Math.round(H / 2 - h / 2 + (1 - k) * 40);
  panel(ctx, x, y, w, h, '#1c1534', r.cleared ? '#8a6a14' : '#5a4a8a', r.cleared ? '#ffd23f' : '#8a78c8');
  Font.draw(ctx, r.cleared ? 'LAYER CLEARED!' : 'DIG COMPLETE', W / 2, y + 8, r.cleared ? '#ffd23f' : '#ffffff', { align: 'center', scale: 2, outline: '#0a0614' });
  let yy = y + 30;
  for (const [a, b] of rows) { Font.draw(ctx, a, x + 10, yy, '#a89cd0'); Font.draw(ctx, b, x + w - 10, yy, '#ffffff', { align: 'right' }); yy += 10; }
  yy += 3;
  ctx.drawImage(Sprites.coinIcon, x + 10, yy, 14, 14);
  Font.draw(ctx, '+' + fmt(r.shown), x + 28, yy, '#ffd23f', { scale: 2, outline: '#0a0614' });
  if (r.cleared) Font.draw(ctx, 'NEXT: DEPTH ' + Game.save.depth + ' - ' + layerTheme(Game.save.depth).name, W / 2, yy + 19, '#ffd23f', { align: 'center' });
  if (r.t > 0.8 && Math.floor(t * 3) % 2) Font.draw(ctx, Game.input.mouse ? 'CLICK TO CONTINUE' : 'TAP TO CONTINUE', W / 2, y + h - 11, '#8a80b0', { align: 'center' });
  UI.next.push({ id: 'results', x: 0, y: 0, w: W, h: H, cb: () => { if (r.t > 0.4) { Tree.results = null; Sfx.click(); } } });
}

function drawConfirm(ctx, t) {
  const c = Tree.confirm, W = View.W, H = View.H;
  ctx.globalAlpha = 0.7; rect(ctx, 0, 0, W, H, '#0a0614'); ctx.globalAlpha = 1;
  UI.next.push({ id: 'block', x: 0, y: 0, w: W, h: H, cb: () => {} });
  const w = Math.min(W - 16, 230), h = 112;
  const x = Math.round(W / 2 - w / 2), y = Math.round(H / 2 - h / 2);
  panel(ctx, x, y, w, h, '#1c1534', '#8a7a14', '#fff07a');
  Font.draw(ctx, 'REBIRTH?', W / 2, y + 8, '#fff07a', { align: 'center', scale: 2, outline: '#0a0614' });
  const lines = Font.wrap('RESET COINS, UPGRADES AND DEPTH. GAIN ' + c.gain + ' STARS FOR PERMANENT STAR UPGRADES!', w - 20);
  lines.forEach((l, i) => Font.draw(ctx, l, W / 2, y + 30 + i * 9, '#d8d0f0', { align: 'center' }));
  button(ctx, 'no', x + 12, y + h - 26, 80, 18, 'NOT YET', { color: '#8a84a0' , cb: () => { Tree.confirm = null; Sfx.click(); } });
  button(ctx, 'yes', x + w - 92, y + h - 26, 80, 18, 'REBIRTH!', { color: '#fff07a', cb: () => { Tree.confirm = null; Game.rebirth(); } });
}

function toggleSetting(k) {
  Game.save.settings[k] = !Game.save.settings[k];
  Sfx.setOn(k, Game.save.settings[k]);
  Sfx.click();
  Game.persist();
}

// ---------- tree input ----------
function treePointer(type, x, y, isMouse) {
  if (type === 'down') {
    Tree.drag = { sx: x, sy: y, cx: Tree.tcx, cy: Tree.tcy, moved: false };
    const b = uiHit(x, y); UI.pressId = b ? b.id : null;
    return;
  }
  if (type === 'move') {
    if (Tree.drag && UI.down) {
      const dx = x - Tree.drag.sx, dy = y - Tree.drag.sy;
      if (!Tree.drag.moved && Math.abs(dx) + Math.abs(dy) > 5 && !Tree.results && !Tree.confirm) Tree.drag.moved = true;
      if (Tree.drag.moved) { Tree.tcx = Tree.drag.cx + dx; Tree.tcy = Tree.drag.cy + dy; clampCam(); Tree.camX = Tree.tcx; Tree.camY = Tree.tcy; }
    }
    if (isMouse) {
      const b = uiHit(x, y);
      UI.hoverId = b ? b.id : null;
      const n = (!b || b.id === 'results') && !Tree.results && !Tree.confirm ? nodeAt(x, y) : null;
      if (n !== Tree.hover) { Tree.hover = n; if (n) Sfx.hover(); }
    }
    return;
  }
  if (type === 'up') {
    const drag = Tree.drag; Tree.drag = null;
    if (drag && drag.moved) { UI.pressId = null; return; }
    const b = uiHit(x, y);
    UI.pressId = null;
    if (b) { if (b.cb) b.cb(); return; }
    const n = nodeAt(x, y);
    if (n) {
      if (isMouse) { Tree.sel = n; tryBuy(NODE[n]); }
      else if (Tree.sel === n) tryBuy(NODE[n]);
      else { Tree.sel = n; Sfx.click(); }
    } else if (!isMouse) Tree.sel = null;
  }
}
function nodeAt(x, y) {
  for (const n of NODES) {
    if (!nodeVisible(Game.save, n)) continue;
    if (Tree.pops[n.id] !== undefined && Tree.pops[n.id] < 0) continue;
    const p = nodeScreen(n);
    if (Math.abs(x - p.x) <= 12 && Math.abs(y - p.y) <= 12) return n.id;
  }
  return null;
}
function clampCam() {
  let minX = 0, maxX = 0, minY = 0, maxY = 0;
  for (const n of NODES) if (!n.star && nodeVisible(Game.save, n)) { minX = Math.min(minX, n.x); maxX = Math.max(maxX, n.x); minY = Math.min(minY, n.y); maxY = Math.max(maxY, n.y); }
  Tree.tcx = clamp(Tree.tcx, -maxX * SP - 20, -minX * SP + 20);
  Tree.tcy = clamp(Tree.tcy, -maxY * SP - 40, -minY * SP + 40);
}
