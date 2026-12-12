'use strict';
// Visual effects: particles (world space w/ height), coins, popups, rings, bolts, shake.
const FX = {
  parts: [], coins: [], pops: [], rings: [], bolts: [], lasers: [], banners: [],
  shake: 0, flash: 0, flashColor: '#ffffff', slowmo: 0, hudBump: 0, comboBump: 0, timeBump: 0,
  coinTarget: { x: 20, y: 10 },
  popAgg: new Map(),
};
const PART_CAP = 1100, COIN_CAP = 240;

function fxReset() {
  FX.parts.length = 0; FX.coins.length = 0; FX.pops.length = 0; FX.rings.length = 0;
  FX.bolts.length = 0; FX.lasers.length = 0; FX.banners.length = 0; FX.popAgg.clear();
  FX.shake = 0; FX.flash = 0; FX.slowmo = 0;
}
function addShake(a) { FX.shake = Math.min(10, Math.max(FX.shake, a)); }

// world particle: x,y tiles; z px; v in tiles/s & px/s
function spawnPart(o) {
  if (FX.parts.length >= PART_CAP) return;
  FX.parts.push(Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 420, bounce: 0.35, life: 1, max: 1, size: 2, color: '#fff', kind: 'chunk', fric: 0.9 }, o));
}
function chunkBurst(x, y, zpx, colors, n, power = 1) {
  for (let k = 0; k < n; k++) {
    const a = rand(TAU), sp = rand(0.6, 2.4) * power;
    const life = rand(0.5, 1.1);
    spawnPart({ x, y, z: zpx + rand(-3, 3), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: rand(60, 170) * power, life, max: life, size: Math.random() < 0.35 ? 3 : 2, color: pick(colors) });
  }
}
function sparkBurst(x, y, zpx, color, n, sp = 3) {
  for (let k = 0; k < n; k++) {
    const a = rand(TAU), s = rand(0.5, 1) * sp, life = rand(0.15, 0.4);
    spawnPart({ kind: 'spark', x, y, z: zpx, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: rand(-40, 120), g: 120, life, max: life, size: 1, color });
  }
}
function dustPuff(x, y, n, color = '#d8d0c0') {
  for (let k = 0; k < n; k++) {
    const a = rand(TAU), life = rand(0.3, 0.6);
    spawnPart({ kind: 'dust', x: x + Math.cos(a) * 0.3, y: y + Math.sin(a) * 0.3, z: 1, vx: Math.cos(a) * 1.2, vy: Math.sin(a) * 1.2, vz: rand(10, 30), g: 0, life, max: life, size: 2, color, fric: 0.85 });
  }
}
function spawnCoins(x, y, zpx, value, k) {
  if (FX.coins.length >= COIN_CAP) { Game.coinsShown += value; return; }
  const per = value / k;
  for (let i = 0; i < k; i++) {
    const a = rand(TAU), sp = rand(0.5, 1.6);
    FX.coins.push({ x, y, z: zpx, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: rand(90, 160), st: 'pop', t: 0, wait: rand(0.35, 0.6), v: per, f: (Math.random() * 4) | 0, sx: 0, sy: 0, fx: 0, fy: 0, arc: rand(-40, 40) });
  }
}
function popText(x, y, zpx, text, color, opts = {}) {
  FX.pops.push(Object.assign({ x, y, z: zpx, text, color, t: 0, life: 0.9, vz: 38, scale: 1, world: true }, opts));
}
function popScreen(sx, sy, text, color, opts = {}) {
  FX.pops.push(Object.assign({ sx, sy, text, color, t: 0, life: 1, vz: 20, scale: 1, world: false }, opts));
}
function ring(x, y, r, color, life = 0.3, width = 1, grow = 1.6) {
  FX.rings.push({ x, y, r, color, t: 0, life, width, grow });
}
function banner(text, color, opts = {}) {
  FX.banners.push(Object.assign({ text, color, t: 0, life: 1.6, scale: 3, sub: null }, opts));
}

const MILESTONE_TEXT = { 10: 'NICE!', 25: 'GREAT!', 50: 'AWESOME!', 100: 'INSANE!', 150: 'UNREAL!', 200: 'GODLIKE!', 300: 'LEGENDARY!', 500: 'COSMIC!', 750: 'TRANSCENDENT!', 1000: 'INFINITE!' };
const MILESTONE_COL = ['#7affa0', '#4fd8ff', '#ffd23f', '#ff9a3c', '#ff5d5d', '#ff5fd0', '#c77dff', '#ffffff'];

// translate sim events into juice
function fxConsume(run, events) {
  const theme = run.theme;
  for (const e of events) {
    switch (e.t) {
      case 'hit': {
        if (e.src === 'drill' || e.src === 'pulse') Sfx.hit(e.crit);
        const z = (Math.max(0, e.z) + 1) * CUBE_STEP;
        if (Math.random() < 0.6) chunkBurst(e.x, e.y, z, cubeColors(theme, 'n'), 1, 0.6);
        if (e.crit) {
          sparkBurst(e.x, e.y, z + 4, '#ffe36a', 5, 3);
          if (!FX._lastCrit || run.t - FX._lastCrit > 0.08) {
            FX._lastCrit = run.t;
            popText(e.x, e.y, z + 8, fmt(e.dmg) + '!', '#ff5d5d', { life: 0.6, vz: 50 });
          }
        }
        break;
      }
      case 'break': {
        const z = (e.z + 0.5) * CUBE_STEP;
        const cols = cubeColors(theme, e.ct);
        chunkBurst(e.x, e.y, z, cols, e.src === 'finale' ? 4 : 7, e.src === 'finale' ? 1.3 : 1);
        if (e.ct === 'g' || e.ct === 'd') sparkBurst(e.x, e.y, z, e.ct === 'g' ? '#fff3a0' : '#c8ffff', 10, 3.5);
        Sfx.brk(e.combo, e.ct);
        const k = e.ct === 'd' ? 6 : e.ct === 'g' ? 4 : e.lucky ? 2 : 1;
        spawnCoins(e.x, e.y, z, e.value, k);
        // aggregate coin popups per pillar
        const key = e.x * 100 + e.y;
        const ex = FX.popAgg.get(key);
        if (ex && ex.t < 0.25 && FX.pops.indexOf(ex) >= 0) { ex.v += e.value; ex.text = '+' + fmt(ex.v); ex.t = Math.min(ex.t, 0.05); }
        else if (e.ct === 'g' || e.ct === 'd' || FX.pops.length < 9) {
          const col = e.ct === 'd' ? '#9ff8ff' : e.ct === 'g' ? '#ffe36a' : e.lucky ? '#7affa0' : '#ffd23f';
          const p = { x: e.x, y: e.y, z: z + 6, text: '+' + fmt(e.value), color: col, t: 0, life: 0.8, vz: 34, scale: (e.ct === 'd' || e.ct === 'g') ? 2 : 1, world: true, v: e.value };
          FX.pops.push(p); FX.popAgg.set(key, p);
        }
        FX.comboBump = 1;
        break;
      }
      case 'land':
        dustPuff(e.x, e.y, 4, shade(theme.floorA, 0.3));
        if (!run.demo) Sfx.land();
        break;
      case 'tick':
        if (e.hits) { FX.drillPlunge = 0.07; ring(e.x, e.y, run.st.radius, 'rgba(255,255,255,0.5)', 0.18, 1, 1.15); }
        break;
      case 'pulse':
        FX.drillPlunge = 0.12;
        ring(e.x, e.y, 0.2, '#ffffff', 0.35, 2, e.r / 0.2);
        ring(e.x, e.y, 0.2, '#4fb4ff', 0.45, 1, e.r / 0.2 * 1.1);
        addShake(3); Sfx.pulse();
        break;
      case 'tnt':
        Sfx.boom(1);
        addShake(5);
        ring(e.x, e.y, 0.3, '#ffe36a', 0.3, 2, e.r / 0.3);
        ring(e.x, e.y, 0.3, '#ff5d2a', 0.4, 1, e.r / 0.3 * 1.15);
        for (let k = 0; k < 16; k++) {
          const a = rand(TAU), s = rand(1, 4), life = rand(0.3, 0.7);
          spawnPart({ kind: 'fire', x: e.x, y: e.y, z: (e.z + 0.5) * CUBE_STEP, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: rand(40, 200), g: 200, life, max: life, size: 3, color: pick(['#ffe36a', '#ff9a3c', '#ff5d2a', '#ffffff']) });
        }
        FX.flash = Math.max(FX.flash, 0.15); FX.flashColor = '#ffd080';
        break;
      case 'zap':
        FX.bolts.push({ pts: e.pts, t: 0, life: 0.18 });
        Sfx.zap();
        for (const p of e.pts) sparkBurst(p.x, p.y, (p.z + 0.5) * CUBE_STEP, '#c8f4ff', 3, 2);
        break;
      case 'clock':
        popText(e.x, e.y, (e.z + 1) * CUBE_STEP + 8, '+' + e.add + 'S', '#7ab4ff', { scale: 2, life: 1.0 });
        sparkBurst(e.x, e.y, (e.z + 0.5) * CUBE_STEP, '#a8d0ff', 12, 3);
        Sfx.clock(); FX.timeBump = 1;
        break;
      case 'milestone': {
        const i = COMBO_MILESTONES.indexOf(e.n);
        banner(MILESTONE_TEXT[e.n] || 'WOW!', MILESTONE_COL[Math.min(i, MILESTONE_COL.length - 1)], { life: 1.1, scale: 2, y: 0.58, sub: e.n + ' COMBO' });
        Sfx.milestone(e.n);
        break;
      }
      case 'droneShot':
        FX.lasers.push({ x: e.x, y: e.y, z: e.z * CUBE_STEP, tx: e.tx, ty: e.ty, tz: (e.tz + 0.3) * CUBE_STEP, t: 0, life: 0.08 });
        Sfx.pew();
        break;
      case 'meteorLaunch': Sfx.whistle(); break;
      case 'meteorHit':
        Sfx.boom(1.4); addShake(6);
        ring(e.x, e.y, 0.3, '#ffffff', 0.3, 2, e.r / 0.3);
        ring(e.x, e.y, 0.3, '#ff9a3c', 0.5, 1, e.r / 0.3 * 1.2);
        dustPuff(e.x, e.y, 10, '#8a7a6a');
        for (let k = 0; k < 20; k++) {
          const a = rand(TAU), s = rand(1, 4), life = rand(0.4, 0.9);
          spawnPart({ kind: 'fire', x: e.x, y: e.y, z: 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: rand(60, 220), g: 300, life, max: life, size: 3, color: pick(['#ffe36a', '#ff9a3c', '#a0663a', '#ffffff']) });
        }
        break;
      case 'coreSpawn':
        Sfx.coreSpawn();
        banner('THE CORE AWAKENS', '#ff5fd0', { life: 1.8, scale: 2, y: 0.5, sub: 'BREAK IT TO GO DEEPER!' });
        addShake(4);
        break;
      case 'coreLand':
        Sfx.coreLand(); addShake(9);
        ring(e.x, e.y, 0.5, '#ff5fd0', 0.5, 2, 6);
        dustPuff(e.x, e.y, 20, '#e0c0e0');
        FX.flash = 0.25; FX.flashColor = '#ff9ae6';
        break;
      case 'coreHit':
        Sfx.coreHit();
        if (Math.random() < 0.5) chunkBurst(CORE_I + 0.5, CORE_J + 0.5, rand(10, 40), ['#ff4fa8', '#ffd0f0', '#ffffff'], 2, 0.8);
        if (e.crit && (!FX._lastCC || performance.now() - FX._lastCC > 90)) { FX._lastCC = performance.now(); popText(CORE_I + 0.5, CORE_J + 0.5, 50, fmt(e.dmg) + '!', '#ff5d5d', { life: 0.6, vz: 50 }); }
        break;
      case 'coreChunk': {
        Sfx.coreChunk(); addShake(7);
        const z = (e.seg + 0.5) * 14;
        chunkBurst(CORE_I + 0.5, CORE_J + 0.5, z, ['#ff4fa8', '#ffd0f0', '#ffffff', '#b02a78'], 30, 1.8);
        sparkBurst(CORE_I + 0.5, CORE_J + 0.5, z, '#ffffff', 20, 4);
        spawnCoins(CORE_I + 0.5, CORE_J + 0.5, z, e.value, 14);
        popText(CORE_I + 0.5, CORE_J + 0.5, z + 20, '+' + fmt(e.value), '#ffd23f', { scale: 2, life: 1.2 });
        FX.flash = 0.2; FX.flashColor = '#ffffff';
        break;
      }
      case 'coreKill':
        Sfx.coreKill(); addShake(10);
        FX.slowmo = 0.7; FX.flash = 0.6; FX.flashColor = '#ffffff';
        for (let k = 0; k < 4; k++) ring(e.x, e.y, 0.5, k % 2 ? '#ff5fd0' : '#ffffff', 0.6 + k * 0.15, 2, 14);
        chunkBurst(e.x, e.y, 20, ['#ff4fa8', '#ffd0f0', '#ffffff', '#ffd23f'], 60, 2.5);
        banner('LAYER CLEARED!', '#ffd23f', { life: 2.6, scale: 3, y: 0.45, sub: 'DESCENDING TO DEPTH ' + (run.L + 1) });
        setTimeout(() => Sfx.layer(), 500);
        break;
      case 'comboEnd': break;
      case 'end':
        if (e.reason === 'time') { Sfx.timeUp(); banner("TIME'S UP!", '#ffffff', { life: 1.4, scale: 3, y: 0.4 }); }
        break;
    }
  }
}

function fxUpdate(dt, run) {
  // particles
  const P = FX.parts;
  for (let i = P.length - 1; i >= 0; i--) {
    const p = P[i];
    p.life -= dt;
    if (p.life <= 0) { P[i] = P[P.length - 1]; P.pop(); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vz -= p.g * dt; p.z += p.vz * dt;
    if (p.kind === 'dust') { p.vx *= Math.pow(0.1, dt); p.vy *= Math.pow(0.1, dt); }
    if (p.z <= 0 && p.g > 0) {
      p.z = 0;
      if (p.vz < -30) { p.vz = -p.vz * p.bounce; p.vx *= 0.6; p.vy *= 0.6; }
      else { p.vz = 0; p.vx *= Math.pow(0.02, dt); p.vy *= Math.pow(0.02, dt); }
    }
  }
  // coins
  const C = FX.coins;
  for (let i = C.length - 1; i >= 0; i--) {
    const c = C[i];
    c.t += dt;
    if (c.st === 'pop') {
      c.x += c.vx * dt; c.y += c.vy * dt;
      c.vz -= 520 * dt; c.z += c.vz * dt;
      if (c.z <= 0) { c.z = 0; if (c.vz < -40) { c.vz = -c.vz * 0.45; c.vx *= 0.5; c.vy *= 0.5; } else { c.vz = 0; c.vx *= 0.8; c.vy *= 0.8; } }
      if (c.t >= c.wait) {
        const s = worldToScreen(c.x, c.y, c.z);
        c.st = 'fly'; c.t = 0; c.fx = s.x; c.fy = s.y; c.dur = rand(0.35, 0.55);
      }
    } else {
      const k = Math.min(1, c.t / c.dur), e = k * k;
      const tx = FX.coinTarget.x, ty = FX.coinTarget.y;
      c.sx = lerp(c.fx, tx, e) + Math.sin(k * Math.PI) * c.arc;
      c.sy = lerp(c.fy, ty, e) - Math.sin(k * Math.PI) * 18;
      if (k >= 1) {
        Game.coinsShown += c.v;
        FX.hudBump = 1;
        Sfx.coin((Game.coinTick = (Game.coinTick || 0) + 1));
        C[i] = C[C.length - 1]; C.pop();
      }
    }
    if (c.st === 'pop' || c.st === 'fly') c.f = (c.f + dt * 14) % 4;
  }
  // popups
  for (let i = FX.pops.length - 1; i >= 0; i--) {
    const p = FX.pops[i];
    p.t += dt;
    if (p.world) p.z += p.vz * dt * (1 - p.t / p.life); else p.sy -= p.vz * dt;
    if (p.t >= p.life) FX.pops.splice(i, 1);
  }
  for (let i = FX.rings.length - 1; i >= 0; i--) { const r = FX.rings[i]; r.t += dt; if (r.t >= r.life) FX.rings.splice(i, 1); }
  for (let i = FX.bolts.length - 1; i >= 0; i--) { const b = FX.bolts[i]; b.t += dt; if (b.t >= b.life) FX.bolts.splice(i, 1); }
  for (let i = FX.lasers.length - 1; i >= 0; i--) { const b = FX.lasers[i]; b.t += dt; if (b.t >= b.life) FX.lasers.splice(i, 1); }
  for (let i = FX.banners.length - 1; i >= 0; i--) { const b = FX.banners[i]; b.t += dt; if (b.t >= b.life) FX.banners.splice(i, 1); }
  FX.shake = Math.max(0, FX.shake - dt * 30);
  FX.flash = Math.max(0, FX.flash - dt * 2.2);
  FX.hudBump = Math.max(0, FX.hudBump - dt * 6);
  FX.comboBump = Math.max(0, FX.comboBump - dt * 7);
  FX.timeBump = Math.max(0, FX.timeBump - dt * 4);
  if (FX.drillPlunge > 0) FX.drillPlunge -= dt;
  if (FX.popAgg.size > 200) FX.popAgg.clear();
}
