'use strict';
// Scene rendering for runs + shared drawing helpers.
const View = { W: 320, H: 240, fieldX: 0, fieldY: 0, fg: null, bg: null, bgKey: '', motes: [], rocks: [] };

function layoutView() {
  View.fg = fieldGeom();
  View.fieldX = Math.round(View.W / 2 - View.fg.w / 2);
  const portrait = View.H > View.W * 1.15;
  View.fieldY = Math.round((View.H - View.fg.floorH) / 2 + (portrait ? 18 : 22));
}
function worldToScreen(wx, wy, zpx = 0) {
  return { x: View.fieldX + View.fg.ox + (wx - wy) * (TILE_W / 2), y: View.fieldY + (wx + wy) * (TILE_H / 2) - zpx };
}
function screenToWorld(sx, sy) {
  const dx = (sx - View.fieldX - View.fg.ox) / (TILE_W / 2), dy = (sy - View.fieldY) / (TILE_H / 2);
  return { x: (dx + dy) / 2, y: (dy - dx) / 2 };
}

// ---------- primitives ----------
function rect(ctx, x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
function ellipseFill(ctx, cx, cy, rx, ry, col) {
  ctx.fillStyle = col;
  const r = Math.round(ry);
  for (let y = -r; y <= r; y++) {
    const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.01))));
    ctx.fillRect(Math.round(cx - hw), Math.round(cy + y), hw * 2, 1);
  }
}
function ellipseLine(ctx, cx, cy, rx, ry, col, dash = 0, phase = 0) {
  ctx.fillStyle = col;
  const n = Math.max(16, Math.ceil((rx + ry) * 2.2));
  for (let k = 0; k < n; k++) {
    if (dash && Math.floor((k + phase) / dash) % 2) continue;
    const a = k / n * TAU;
    ctx.fillRect(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), 1, 1);
  }
}
function pixLine(ctx, x0, y0, x1, y1, col, w = 1) {
  ctx.fillStyle = col;
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx + dy, guard = 0;
  for (;;) {
    ctx.fillRect(x0, y0, w, w);
    if ((x0 === x1 && y0 === y1) || guard++ > 2000) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}
// chunky 8-bit panel
function panel(ctx, x, y, w, h, fill = '#1c1534', border = '#5a4a8a', hi = '#8a78c8') {
  x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
  rect(ctx, x + 1, y, w - 2, h, '#0a0614');
  rect(ctx, x, y + 1, w, h - 2, '#0a0614');
  rect(ctx, x + 1, y + 1, w - 2, h - 2, border);
  rect(ctx, x + 2, y + 2, w - 4, h - 4, fill);
  rect(ctx, x + 2, y + 1, w - 4, 1, hi);
}
function bar(ctx, x, y, w, h, frac, col, back = '#0a0614', border = '#ffffff') {
  x = Math.round(x); y = Math.round(y);
  rect(ctx, x - 1, y - 1, w + 2, h + 2, '#0a0614');
  rect(ctx, x, y, w, h, back);
  const fw = Math.round(w * clamp(frac, 0, 1));
  if (fw > 0) { rect(ctx, x, y, fw, h, col); rect(ctx, x, y, fw, 1, shade(col, 0.4)); rect(ctx, x, y + h - 1, fw, 1, shade(col, -0.3)); }
}

// ---------- background ----------
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function buildBackdrop(top, bot, key) {
  if (View.bgKey === key + View.W + 'x' + View.H && View.bg) return View.bg;
  const W = View.W, H = View.H;
  const c = makeCanvas(W, H), cx = c.getContext('2d');
  const id = cx.createImageData(W, H);
  const N = 7, cols = [];
  for (let i = 0; i < N; i++) cols.push(hexToRgb(mix(top, bot, i / (N - 1))));
  for (let y = 0; y < H; y++) {
    const lv = (y / H) * (N - 1), b = Math.floor(lv), fr = lv - b;
    for (let x = 0; x < W; x++) {
      const th = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
      const col = cols[Math.min(N - 1, fr > th ? b + 1 : b)];
      const i = (y * W + x) * 4;
      id.data[i] = col[0]; id.data[i + 1] = col[1]; id.data[i + 2] = col[2]; id.data[i + 3] = 255;
    }
  }
  cx.putImageData(id, 0, 0);
  // stars
  const rng = srng(key.length * 7 + 3);
  for (let k = 0; k < (W * H) / 900; k++) {
    const x = Math.floor(rng() * W), y = Math.floor(rng() * H * 0.6);
    cx.fillStyle = rng() < 0.3 ? '#ffffff' : shade(top, 0.5);
    cx.fillRect(x, y, 1, 1);
  }
  View.bg = c; View.bgKey = key + View.W + 'x' + View.H;
  // motes + distant rocks
  View.motes = [];
  for (let k = 0; k < 40; k++) View.motes.push({ x: rand(W), y: rand(H), s: rand(4, 14), p: rand(TAU), z: Math.random() < 0.25 ? 2 : 1 });
  View.rocks = [];
  for (let k = 0; k < 6; k++) View.rocks.push({ x: rand(W), y: rand(H * 0.15, H * 0.85), p: rand(TAU), sz: Math.random() < 0.5 ? 1 : 2, sp: rand(1, 3) });
  return c;
}
function drawBackdrop(ctx, theme, t, px = 0, py = 0) {
  ctx.drawImage(buildBackdrop(theme.bgTop, theme.bgBot, 'L' + theme.L), 0, 0);
  // distant floating rocks (parallax)
  const rockCol = shade(theme.bgBot, -0.35);
  for (const r of View.rocks) {
    const x = Math.round(((r.x + t * r.sp + px * 0.03 * r.sz) % (View.W + 40)) - 20);
    const y = Math.round(r.y + Math.sin(t * 0.8 + r.p) * 2 + py * 0.03 * r.sz);
    const w = 6 * r.sz;
    for (let k = 0; k < w; k++) {
      const hw = Math.floor((w - Math.abs(k - w / 2) * 1.6));
      ctx.fillStyle = rockCol; ctx.fillRect(x + k, y, 1, Math.max(1, Math.floor(hw / 2)));
    }
    ctx.fillStyle = shade(theme.bgBot, -0.15); ctx.fillRect(x + 1, y, w - 2, 1);
  }
  // motes
  ctx.fillStyle = theme.mote;
  for (const m of View.motes) {
    m.y -= m.s * (1 / 60) * m.z; if (m.y < -2) { m.y = View.H + 2; m.x = rand(View.W); }
    const tw = Math.sin(t * 3 + m.p);
    if (tw < -0.3) continue;
    ctx.globalAlpha = 0.35 + 0.35 * tw;
    ctx.fillRect(Math.round(m.x + Math.sin(t + m.p) * 3), Math.round(m.y), m.z, m.z);
  }
  ctx.globalAlpha = 1;
}

// ---------- run scene ----------
function cubeVariant(b, k) { return (b.i * 7 + b.j * 3 + k) % 3; }

function drawPillar(ctx, run, b) {
  if (b.delay > 0) return;
  const s = worldToScreen(b.x, b.y, 0);
  let x = s.x, y = s.y - Math.round(b.z * CUBE_STEP);
  if (b.jig > 0) x += Math.random() < 0.5 ? -1 : 1;
  const n = b.cubes.length;
  for (let k = 0; k < n; k++) {
    const c = b.cubes[k];
    const spr = getCube(run.theme, c.type, cubeVariant(b, k));
    const dx = x - 8, dy = y - 13 - k * CUBE_STEP;
    const top = k === n - 1;
    ctx.drawImage(top && b.flash > 0 ? spr.flash : spr.img, dx, dy);
    if (top && c.hp < c.max) {
      const f = c.hp / c.max;
      const stage = f < 0.3 ? 2 : f < 0.6 ? 1 : f < 0.9 ? 0 : -1;
      if (stage >= 0) ctx.drawImage(Sprites.cracks[stage], dx, dy);
    }
  }
  // glint on special cubes
  for (let k = 0; k < n; k++) {
    const ty = b.cubes[k].type;
    if ((ty === 'g' || ty === 'd') && ((run.t * 2 + b.i * 0.3 + k * 0.7) % 2.2) < 0.12) {
      ctx.fillStyle = '#ffffff';
      const gx = x - 3, gy = y - 10 - k * CUBE_STEP;
      ctx.fillRect(gx, gy - 2, 1, 5); ctx.fillRect(gx - 2, gy, 5, 1);
    }
    if (ty === 't' && Math.floor(run.t * 8 + b.i) % 2 === 0 && k === n - 1) {
      ctx.fillStyle = '#ffe36a'; ctx.fillRect(x, y - 15 - k * CUBE_STEP, 1, 1);
    }
  }
}

function drawCore(ctx, run) {
  const c = run.core; if (!c) return;
  const s = worldToScreen(c.x, c.y, 0);
  let x = s.x, y = s.y - Math.round(c.z * CUBE_STEP);
  if (c.jig > 0) x += Math.random() < 0.5 ? -1 : 1;
  const spr = Sprites.core, top = Sprites.coreTop;
  // pulsing glow on floor
  const pr = 2.2 + Math.sin(run.t * 6) * 0.15;
  const g = worldToScreen(c.x, c.y, 0);
  ctx.globalAlpha = 0.25; ellipseFill(ctx, g.x, g.y, pr * 14.1, pr * 7.07, '#ff5fd0'); ctx.globalAlpha = 1;
  ellipseLine(ctx, g.x, g.y, pr * 14.1, pr * 7.07, '#ff9ae6', 3, Math.floor(run.t * 10));
  for (let k = 0; k < c.segs; k++) {
    const sp = k === c.segs - 1 ? top : spr;
    const bob = k === c.segs - 1 ? Math.round(Math.sin(run.t * 3) * 1) : 0;
    ctx.drawImage(c.flash > 0 ? sp.flash : sp.img, x - 18, y - 24 - k * 14 + bob);
  }
  // eye on the top face
  const ey = y - 15 - (c.segs - 1) * 14;
  if (c.segs > 0) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 1, ey, 2, 2); ctx.fillStyle = '#1a1028'; ctx.fillRect(x - 1 + Math.round(Math.sin(run.t * 1.3)), ey + 1, 1, 1); }
}

function drawShadows(ctx, run) {
  ctx.fillStyle = 'rgba(10,6,20,0.35)';
  for (const b of run.blocks) {
    if (b.delay > 0 || b.z <= 0.05) continue;
    const s = worldToScreen(b.x, b.y, 0);
    const k = clamp(1 - b.z / 10, 0.3, 1);
    ellipseFill(ctx, s.x, s.y, 7 * k, 3.5 * k, 'rgba(10,6,20,0.4)');
  }
  for (const p of FX.parts) {
    if (p.z < 2 || p.kind === 'dust' || p.kind === 'spark') continue;
    const s = worldToScreen(p.x, p.y, 0);
    ctx.fillStyle = 'rgba(10,6,20,0.35)'; ctx.fillRect(Math.round(s.x), Math.round(s.y), 2, 1);
  }
  for (const c of FX.coins) {
    if (c.st !== 'pop') continue;
    const s = worldToScreen(c.x, c.y, 0);
    ctx.fillStyle = 'rgba(10,6,20,0.4)'; ctx.fillRect(Math.round(s.x) - 2, Math.round(s.y), 4, 1);
  }
  for (const d of run.drones) {
    const s = worldToScreen(d.x, d.y, 0);
    ellipseFill(ctx, s.x, s.y, 3, 1.5, 'rgba(10,6,20,0.35)');
  }
  for (const m of run.meteors) {
    const s = worldToScreen(m.x, m.y, 0), k = m.t / m.fall;
    ellipseFill(ctx, s.x, s.y, 2 + k * 10, 1 + k * 5, 'rgba(40,10,10,' + (0.2 + k * 0.3).toFixed(2) + ')');
  }
  if (run.core && run.core.z > 0) {
    const s = worldToScreen(run.core.x, run.core.y, 0);
    const k = clamp(1 - run.core.z / 16, 0.2, 1);
    ellipseFill(ctx, s.x, s.y, 30 * k, 15 * k, 'rgba(10,6,20,0.45)');
  }
}

function drawCursor(ctx, run, t) {
  const s = worldToScreen(run.cx, run.cy, 0);
  const r = run.st.radius;
  const rx = r * 14.14, ry = r * 7.07;
  const hot = FX.drillPlunge > 0;
  ctx.globalAlpha = hot ? 0.28 : 0.14;
  ellipseFill(ctx, s.x, s.y, rx, ry, '#fff3b0');
  ctx.globalAlpha = 1;
  ellipseLine(ctx, s.x, s.y + 1, rx, ry, 'rgba(10,6,20,0.5)');
  ellipseLine(ctx, s.x, s.y, rx, ry, hot ? '#ffffff' : '#ffe9a0');
  ellipseLine(ctx, s.x, s.y, rx - 1, ry - 0.5, hot ? '#ffffff' : 'rgba(255,233,160,0.6)', 2, Math.floor(t * 14));
  ellipseFill(ctx, s.x, s.y, 2, 1, '#ffffff');
}
// faint ring drawn over pillars so the drill area is never hidden
function drawCursorOverlay(ctx, run, t) {
  const s = worldToScreen(run.cx, run.cy, 0);
  const r = run.st.radius;
  ctx.globalAlpha = 0.45;
  ellipseLine(ctx, s.x, s.y, r * 14.14, r * 7.07, '#ffe9a0', 2, Math.floor(t * 14));
  ctx.globalAlpha = 1;
}

function drawDrill(ctx, run, t) {
  const s = worldToScreen(run.cx, run.cy, 0);
  const plunge = FX.drillPlunge > 0 ? 4 : 0;
  const bob = Math.round(Math.sin(t * 4) * 2);
  const frame = Math.floor(t * 20) % 4;
  const x = Math.round(s.x - 6), y = Math.round(s.y - 34 + bob + plunge);
  // tether line
  for (let yy = y + 18; yy < s.y - 1; yy += 3) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(Math.round(s.x), yy, 1, 1); }
  ctx.drawImage(Sprites.drill[frame], x, y);
  if (plunge) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 5, y + 18, 3, 1); }
}

function drawPart(ctx, p) {
  const s = worldToScreen(p.x, p.y, p.z);
  if (p.life < 0.2 && Math.floor(p.life * 30) % 2) return;
  if (p.kind === 'dust') { ctx.globalAlpha = clamp(p.life / p.max, 0, 1) * 0.6; }
  ctx.fillStyle = p.kind === 'fire' && p.life < p.max * 0.4 ? '#5a4a4a' : p.color;
  const sz = p.kind === 'fire' ? Math.max(1, Math.round(p.size * p.life / p.max + 0.5)) : p.size;
  ctx.fillRect(Math.round(s.x - sz / 2), Math.round(s.y - sz / 2), sz, sz);
  ctx.globalAlpha = 1;
}

function drawRunScene(ctx, run, t) {
  const theme = run.theme;
  const sh = FX.shake;
  const ox = sh > 0.3 ? Math.round(rand(-sh, sh)) : 0, oy = sh > 0.3 ? Math.round(rand(-sh, sh)) : 0;
  drawBackdrop(ctx, theme, t);
  ctx.save();
  ctx.translate(ox, oy);
  ctx.drawImage(buildField(theme), View.fieldX, View.fieldY);
  // floor rings
  for (const r of FX.rings) {
    const k = r.t / r.life, rr = r.r * lerp(1, r.grow, ease.outCubic(k));
    const s = worldToScreen(r.x, r.y, 0);
    ctx.globalAlpha = 1 - k;
    ellipseLine(ctx, s.x, s.y, rr * 14.14, rr * 7.07, r.color);
    if (r.width > 1) ellipseLine(ctx, s.x, s.y, rr * 14.14 + 1, rr * 7.07 + 0.5, r.color);
    ctx.globalAlpha = 1;
  }
  if (run.state === 'play' && run.active) drawCursor(ctx, run, t);
  drawShadows(ctx, run);
  // depth sorted objects
  const list = [];
  for (const b of run.blocks) list.push({ d: b.x + b.y, k: 0, o: b });
  for (const p of FX.parts) list.push({ d: p.x + p.y + 0.01, k: 1, o: p });
  for (const c of FX.coins) if (c.st === 'pop') list.push({ d: c.x + c.y + 0.02, k: 2, o: c });
  if (run.core) list.push({ d: run.core.x + run.core.y + 1.2, k: 3, o: run.core });
  list.sort((a, b) => a.d - b.d);
  for (const it of list) {
    if (it.k === 0) drawPillar(ctx, run, it.o);
    else if (it.k === 1) drawPart(ctx, it.o);
    else if (it.k === 2) { const s = worldToScreen(it.o.x, it.o.y, it.o.z); ctx.drawImage(Sprites.coin[it.o.f | 0], Math.round(s.x - 3), Math.round(s.y - 6)); }
    else drawCore(ctx, run);
  }
  if (run.state === 'play' && run.active && !run.demo) drawCursorOverlay(ctx, run, t);
  // air layer: meteors, drones, lasers, bolts
  for (const m of run.meteors) {
    const k = m.t / m.fall;
    const s = worldToScreen(m.x + m.sx * (1 - k) * 3, m.y - (1 - k) * 3, (1 - k * k) * 160);
    for (let i = 1; i < 8; i++) { ctx.fillStyle = i < 3 ? '#ffe36a' : i < 5 ? '#ff9a3c' : 'rgba(255,90,40,0.5)'; ctx.fillRect(Math.round(s.x - m.sx * i * 2), Math.round(s.y - i * 3), 3, 3); }
    ctx.drawImage(Sprites.icons.meteor, Math.round(s.x - 4), Math.round(s.y - 4));
  }
  for (const L of FX.lasers) {
    const a = worldToScreen(L.x, L.y, L.z), b = worldToScreen(L.tx, L.ty, L.tz);
    pixLine(ctx, a.x, a.y + 3, b.x, b.y, '#ff4a4a');
    pixLine(ctx, a.x, a.y + 2, b.x, b.y - 1, '#ffd0d0');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(b.x) - 1, Math.round(b.y) - 1, 3, 3);
  }
  for (const d of run.drones) {
    const s = worldToScreen(d.x, d.y, d.z * CUBE_STEP + Math.sin(d.ph * 2) * 2);
    ctx.drawImage(Sprites.drone[Math.floor(t * 20) % 2], Math.round(s.x - 4), Math.round(s.y - 4));
  }
  for (const b of FX.bolts) {
    const k = b.t / b.life;
    for (let i = 0; i < b.pts.length - 1; i++) {
      const p0 = worldToScreen(b.pts[i].x, b.pts[i].y, (b.pts[i].z + 0.5) * CUBE_STEP), p1 = worldToScreen(b.pts[i + 1].x, b.pts[i + 1].y, (b.pts[i + 1].z + 0.5) * CUBE_STEP);
      let px = p0.x, py = p0.y;
      const segs = 5;
      for (let s = 1; s <= segs; s++) {
        const nx = lerp(p0.x, p1.x, s / segs) + (s < segs ? rand(-4, 4) : 0), ny = lerp(p0.y, p1.y, s / segs) + (s < segs ? rand(-4, 4) : 0);
        pixLine(ctx, px, py, nx, ny, k < 0.5 ? '#ffffff' : '#7af0ff');
        if (k < 0.5) pixLine(ctx, px + 1, py, nx + 1, ny, '#7af0ff');
        px = nx; py = ny;
      }
    }
  }
  if (run.state === 'play' && run.active && !run.demo) drawDrill(ctx, run, t);
  else if (run.demo) drawDrill(ctx, run, t);
  // world popups
  for (const p of FX.pops) {
    if (!p.world) continue;
    const s = worldToScreen(p.x, p.y, p.z);
    const k = p.t / p.life;
    if (k > 0.75 && Math.floor(p.t * 24) % 2) continue;
    const sc = p.scale;
    Font.draw(ctx, p.text, s.x, s.y - (k < 0.1 ? (0.1 - k) * 30 : 0), p.color, { align: 'center', scale: sc, outline: '#1a1028' });
  }
  ctx.restore();
}

// ---------- HUD ----------
function drawRunHUD(ctx, run, t) {
  const W = View.W, narrow = W < 330;
  // coins
  const coins = Game.save.coins + Game.coinsShown;
  const bump = FX.hudBump > 0 ? -1 : 0;
  ctx.drawImage(Sprites.coinIcon, 5, 5 + bump, 14, 14);
  Font.draw(ctx, fmt(coins), 22, 5 + bump, FX.hudBump > 0.5 ? '#ffffff' : '#ffd23f', { scale: 2, outline: '#1a1028' });
  FX.coinTarget.x = 12; FX.coinTarget.y = 12;
  // depth (top right)
  Font.draw(ctx, 'DEPTH ' + run.L, W - 5, 5, '#ffffff', { align: 'right', outline: '#1a1028' });
  Font.draw(ctx, run.theme.name, W - 5, 14, run.theme.mote, { align: 'right', outline: '#1a1028' });
  // timer
  const tw = narrow ? W - 40 : Math.min(150, W * 0.32);
  const tx = Math.round(W / 2 - tw / 2), ty = narrow ? 26 : 8;
  const frac = run.timeLeft / Math.max(run.timeStart, 0.001);
  const low = run.timeLeft < 3 && run.state === 'play';
  const tcol = low ? (Math.floor(t * 8) % 2 ? '#ff4a4a' : '#ffffff') : frac > 0.5 ? '#5ee67a' : frac > 0.25 ? '#ffd23f' : '#ff5d5d';
  bar(ctx, tx, ty, tw, 6, frac, tcol);
  const tsc = FX.timeBump > 0 ? 2 : 1;
  Font.draw(ctx, run.timeLeft.toFixed(1) + 'S', W / 2, ty + 9, FX.timeBump > 0 ? '#7ab4ff' : '#ffffff', { align: 'center', outline: '#1a1028', scale: tsc });
  // core meter / core hp
  let cy = ty + 20 + (tsc > 1 ? 7 : 0);
  if (!run.demo) {
    if (run.core) {
      const cw = Math.min(W - 30, 200);
      const fr = run.core.hp / run.core.max;
      Font.draw(ctx, 'THE CORE', W / 2, cy, '#ff9ae6', { align: 'center', outline: '#1a1028' });
      bar(ctx, W / 2 - cw / 2, cy + 9, cw, 5, fr, '#ff4fa8');
      cy += 19;
    } else if (!run.cleared) {
      const cw = narrow ? W - 40 : Math.min(150, W * 0.32);
      const fr = run.prog / run.goal;
      bar(ctx, W / 2 - cw / 2, cy, cw, 3, fr, '#c77dff', '#1a1028');
      Font.draw(ctx, 'CORE ' + run.prog + '/' + run.goal, W / 2, cy + 5, '#c9a8ff', { align: 'center', outline: '#1a1028' });
      cy += 15;
    }
  }
  // combo
  if (run.combo >= 3) {
    const sc = run.combo >= 25 ? 2 : 1;
    const col = run.combo >= 100 ? MILESTONE_COL[Math.floor(t * 10) % MILESTONE_COL.length] : run.combo >= 50 ? '#ff9a3c' : run.combo >= 25 ? '#ffd23f' : run.combo >= 10 ? '#7affa0' : '#ffffff';
    const by = cy + 2 - (FX.comboBump > 0.5 ? 2 : 0);
    Font.draw(ctx, run.combo + 'X COMBO', W / 2, by, col, { align: 'center', scale: sc, outline: '#1a1028', shadow: '#1a1028' });
  }
  // banners
  drawBanners(ctx, t);
  // screen popups
  for (const p of FX.pops) if (!p.world) Font.draw(ctx, p.text, p.sx, p.sy, p.color, { align: 'center', scale: p.scale, outline: '#1a1028' });
  // coins in flight (screen space)
  for (const c of FX.coins) if (c.st === 'fly') ctx.drawImage(Sprites.coin[c.f | 0], Math.round(c.sx - 3), Math.round(c.sy - 3));
}

function drawBanners(ctx, t) {
  for (const b of FX.banners) {
    const k = b.t / b.life;
    const inK = clamp(b.t / 0.25, 0, 1);
    const y = Math.round(View.H * (b.y || 0.4));
    const sc = b.scale;
    let yy = y - Math.round((1 - ease.outBack(inK)) * 30);
    if (k > 0.8 && Math.floor(b.t * 20) % 2) continue;
    const col = b.color;
    // fit to width
    let s = sc; while (s > 1 && Font.width(b.text, s) > View.W - 12) s--;
    Font.draw(ctx, b.text, View.W / 2, yy, col, { align: 'center', scale: s, outline: '#1a1028', shadow: '#1a1028' });
    if (b.sub) Font.draw(ctx, b.sub, View.W / 2, yy + 7 * s + 6, '#ffffff', { align: 'center', outline: '#1a1028' });
  }
}

function drawFlash(ctx) {
  if (FX.flash > 0) {
    ctx.globalAlpha = Math.min(0.8, FX.flash);
    ctx.fillStyle = FX.flashColor; ctx.fillRect(0, 0, View.W, View.H);
    ctx.globalAlpha = 1;
  }
}
