'use strict';
// Pure gameplay simulation. No DOM. Emits events consumed by fx/audio.
const GRAV = 70;           // cube-units / s^2 for falling pillars
const CORE_ZONE = 1;       // core clears tiles within this chebyshev distance

function inCoreZone(i, j) { return Math.abs(i - CORE_I) <= CORE_ZONE && Math.abs(j - CORE_J) <= CORE_ZONE; }

function newRun(save, opts = {}) {
  const st = computeStats(save);
  const L = opts.depth || save.depth;
  const run = {
    st, L, theme: layerTheme(L), demo: !!opts.demo,
    t: 0, timeLeft: st.time, timeStart: st.time,
    blocks: [], grid: new Array(GW * GH).fill(null),
    cx: GW / 2, cy: GH / 2, active: true,
    drillT: 0.15, ticks: 0,
    spawnT: 0.5,
    cubes: 0, coins: 0, combo: 0, comboT: 0, bestCombo: 0,
    goal: coreGoal(L), prog: 0, core: null, cleared: false,
    drones: [], meteors: [], meteorT: st.meteorInterval ? st.meteorInterval * 0.6 : 0,
    pending: [], events: [],
    state: 'play', finaleT: 0, endReason: null,
    gold: 0, diamonds: 0, tnts: 0,
  };
  const initial = Math.min(st.maxBlocks, 9 + Math.floor(st.maxBlocks * 0.4));
  for (let k = 0; k < initial; k++) spawnBlock(run, 0.05 + k * 0.045);
  for (let k = 0; k < st.drones; k++) {
    const a = k / Math.max(1, st.drones) * TAU;
    run.drones.push({ x: GW / 2 + Math.cos(a) * 2, y: GH / 2 + Math.sin(a) * 2, z: 2.2, target: null, cool: rand(0.3), ph: a, shot: 0 });
  }
  return run;
}

function rollCube(run) {
  const st = run.st;
  let type = 'n';
  if (chance(st.tntChance)) type = 't';
  else if (chance(st.clockChance)) type = 'c';
  else if (chance(st.diamondChance)) type = 'd';
  else if (chance(st.goldChance)) type = 'g';
  const hp = cubeHP(run.L) * CUBE[type].hp;
  return { type, hp, max: hp };
}

function spawnBlock(run, delay = 0) {
  const free = [];
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    if (run.grid[j * GW + i]) continue;
    if (run.core && inCoreZone(i, j)) continue;
    free.push(j * GW + i);
  }
  if (!free.length) return null;
  const idx = pick(free), i = idx % GW, j = (idx / GW) | 0;
  const h = 1 + Math.floor(Math.pow(Math.random(), 1.15) * run.st.maxHeight);
  const cubes = [];
  for (let k = 0; k < h; k++) cubes.push(rollCube(run));
  const b = { i, j, x: i + 0.5, y: j + 0.5, cubes, z: 5 + rand(3), vz: 0, delay, landed: false, flash: 0, jig: 0, alive: true, burstAt: -1, id: Math.random() };
  run.grid[idx] = b;
  run.blocks.push(b);
  return b;
}

function removeBlock(run, b) {
  if (!b.alive) return;
  b.alive = false;
  run.grid[b.j * GW + b.i] = null;
  const k = run.blocks.indexOf(b);
  if (k >= 0) run.blocks.splice(k, 1);
  run.events.push({ t: 'gone', x: b.x, y: b.y });
}

const COMBO_MILESTONES = [10, 25, 50, 100, 150, 200, 300, 500, 750, 1000];

function breakCube(run, b, cube, level, src) {
  const st = run.st;
  run.cubes++;
  run.combo++;
  run.comboT = st.comboWindow;
  if (run.combo > run.bestCombo) run.bestCombo = run.combo;
  let mult = 1;
  if (cube.type === 'g') { mult = st.goldMult; run.gold++; }
  else if (cube.type === 'd') { mult = st.diamondMult; run.diamonds++; }
  const lucky = chance(st.luckyChance);
  const comboMul = 1 + st.comboBonus * Math.min(run.combo, 100);
  const value = cubeValue(run.L) * mult * st.coinMult * comboMul * (lucky ? 2 : 1);
  run.coins += value;
  run.events.push({ t: 'break', x: b.x, y: b.y, z: level, ct: cube.type, value, lucky, combo: run.combo, src });
  if (COMBO_MILESTONES.indexOf(run.combo) >= 0) run.events.push({ t: 'milestone', n: run.combo });

  if (cube.type === 't') { run.tnts++; run.pending.push({ t: 0.13, kind: 'tnt', x: b.x, y: b.y, z: level }); }
  if (cube.type === 'c' && run.state === 'play') {
    const add = st.clockTime;
    run.timeLeft += add;
    run.events.push({ t: 'clock', x: b.x, y: b.y, z: level, add });
  }
  if (!run.core && !run.cleared && run.state === 'play' && !run.demo) {
    run.prog++;
    if (run.prog >= run.goal) spawnCore(run);
  }
}

function damageBlock(run, b, dmg, src) {
  if (!b.alive) return;
  while (dmg > 0 && b.cubes.length) {
    const top = b.cubes[b.cubes.length - 1];
    if (dmg >= top.hp) {
      dmg -= top.hp;
      b.cubes.pop();
      breakCube(run, b, top, b.cubes.length, src);
    } else { top.hp -= dmg; dmg = 0; }
  }
  if (!b.cubes.length) removeBlock(run, b);
}

function hitBlock(run, b, base, src) {
  if (!b.alive) return;
  const st = run.st;
  const crit = chance(st.critChance);
  const dmg = base * (crit ? st.critMult : 1);
  if (b.flash < -0.05) b.flash = 0.05;
  b.jig = 0.12;
  run.events.push({ t: 'hit', x: b.x, y: b.y, z: b.cubes.length - 1, crit, dmg, src, b });
  damageBlock(run, b, dmg, src);
  if (src === 'drill' && st.zapChance > 0 && chance(st.zapChance)) zap(run, b);
}

function zap(run, from) {
  const st = run.st;
  const pts = [{ x: from.x, y: from.y, z: Math.max(0, from.cubes.length) }];
  let cur = from; const used = new Set([from]);
  for (let k = 0; k < st.zapJumps; k++) {
    let best = null, bd = 1e9;
    for (const b of run.blocks) {
      if (used.has(b) || !b.landed) continue;
      const d = dist2(cur.x, cur.y, b.x, b.y) + Math.random() * 2;
      if (d < 3.2 * 3.2 && d < bd) { bd = d; best = b; }
    }
    if (!best) break;
    used.add(best);
    pts.push({ x: best.x, y: best.y, z: best.cubes.length });
    cur = best;
  }
  if (pts.length < 2) return;
  run.events.push({ t: 'zap', pts });
  for (const b of used) if (b !== from) hitBlock(run, b, st.dmg * st.zapMult, 'zap');
}

function areaDamage(run, x, y, r, dmg, src, coreToo = true) {
  const r2 = (r + 0.3) * (r + 0.3);
  const targets = run.blocks.filter(b => b.landed && dist2(x, y, b.x, b.y) <= r2);
  for (const b of targets) hitBlock(run, b, dmg, src);
  if (coreToo && run.core && run.core.landed && dist2(x, y, run.core.x, run.core.y) <= (r + 1.3) * (r + 1.3)) hitCore(run, dmg, src);
  return targets.length;
}

function drillTick(run) {
  const st = run.st;
  run.ticks++;
  const isPulse = st.pulseEvery > 0 && run.ticks % st.pulseEvery === 0;
  const r = st.radius * (isPulse ? 1.7 : 1);
  const dmg = st.dmg * (isPulse ? st.pulseMult : 1);
  const r2 = (r + 0.3) * (r + 0.3);
  let hits = 0;
  const targets = run.blocks.filter(b => b.landed && dist2(run.cx, run.cy, b.x, b.y) <= r2);
  for (const b of targets) { hitBlock(run, b, dmg, isPulse ? 'pulse' : 'drill'); hits++; }
  if (run.core && run.core.landed && dist2(run.cx, run.cy, run.core.x, run.core.y) <= (r + 1.25) * (r + 1.25)) {
    hitCore(run, dmg, 'drill'); hits++;
  }
  run.events.push({ t: isPulse ? 'pulse' : 'tick', x: run.cx, y: run.cy, r, hits });
}

// ---------------- CORE ----------------
function spawnCore(run) {
  const hp = coreHP(run.L);
  run.core = { x: CORE_I + 0.5, y: CORE_J + 0.5, hp, max: hp, segs: 3, z: 14, vz: 0, landed: false, flash: 0, jig: 0, t: 0 };
  // blast away anything in the zone (they pay out)
  for (const b of run.blocks.slice()) {
    if (inCoreZone(b.i, b.j)) {
      while (b.cubes.length) { const c = b.cubes.pop(); breakCube(run, b, c, b.cubes.length, 'core'); }
      removeBlock(run, b);
    }
  }
  run.events.push({ t: 'coreSpawn' });
}

function hitCore(run, base, src) {
  const c = run.core, st = run.st;
  if (!c || !c.landed || c.hp <= 0) return;
  const crit = chance(st.critChance);
  const dmg = base * st.bossMult * (crit ? st.critMult : 1);
  c.hp -= dmg; c.jig = 0.15;
  if (c.flash < -0.12) c.flash = 0.05;
  run.events.push({ t: 'coreHit', crit, dmg, src });
  const segs = Math.max(0, Math.ceil((c.hp / c.max) * 3 - 1e-9));
  while (c.segs > segs) {
    c.segs--;
    const value = coreValue(run.L) / 3 * st.coinMult;
    run.coins += value;
    run.events.push({ t: 'coreChunk', seg: c.segs, value });
  }
  if (c.hp <= 0) coreKill(run);
}

function coreKill(run) {
  run.cleared = true;
  run.state = 'finale';
  run.finaleT = 0;
  run.events.push({ t: 'coreKill', x: run.core.x, y: run.core.y });
  run.core = null;
  // every pillar bursts outward in a wave
  for (const b of run.blocks) b.burstAt = 0.5 + Math.sqrt(dist2(b.x, b.y, CORE_I + 0.5, CORE_J + 0.5)) * 0.09;
}

// ---------------- UPDATE ----------------
function updateRun(run, dt) {
  if (run.state === 'over') return;
  run.t += dt;
  const st = run.st;

  if (run.state === 'play') {
    run.timeLeft -= dt;
    if (run.timeLeft <= 0) { run.timeLeft = 0; endRun(run, 'time'); }
  }

  // falling pillars
  for (const b of run.blocks) {
    if (b.delay > 0) { b.delay -= dt; continue; }
    if (b.flash > -1) b.flash -= dt;
    if (b.jig > 0) b.jig -= dt;
    if (!b.landed || b.z > 0) {
      b.vz -= GRAV * dt; b.z += b.vz * dt;
      if (b.z <= 0) {
        b.z = 0;
        if (!b.landed) { b.landed = true; run.events.push({ t: 'land', x: b.x, y: b.y, h: b.cubes.length }); b.vz = -b.vz * 0.18; if (b.vz < 1) b.vz = 0; }
        else b.vz = 0;
      }
    }
  }

  // core
  const c = run.core;
  if (c) {
    c.t += dt;
    if (c.flash > -1) c.flash -= dt;
    if (c.jig > 0) c.jig -= dt;
    if (!c.landed) {
      c.vz -= GRAV * 0.8 * dt; c.z += c.vz * dt;
      if (c.z <= 0) { c.z = 0; c.landed = true; c.vz = 0; run.events.push({ t: 'coreLand', x: c.x, y: c.y }); }
    }
  }

  if (run.state === 'play') {
    // spawning
    run.spawnT -= dt;
    if (run.spawnT <= 0) {
      if (run.blocks.length < st.maxBlocks) spawnBlock(run);
      run.spawnT += st.spawnInterval;
      if (run.spawnT < -0.5) run.spawnT = 0;
    }
    // drill
    if (run.active) {
      run.drillT -= dt;
      while (run.drillT <= 0) { run.drillT += st.interval; drillTick(run); }
    }
    // drones
    for (const d of run.drones) updateDrone(run, d, dt);
    // meteors
    if (st.meteorInterval) {
      run.meteorT -= dt;
      if (run.meteorT <= 0) { run.meteorT += st.meteorInterval; launchMeteor(run); }
    }
  }
  for (let k = run.meteors.length - 1; k >= 0; k--) {
    const m = run.meteors[k];
    m.t += dt;
    if (m.t >= m.fall) {
      run.meteors.splice(k, 1);
      run.events.push({ t: 'meteorHit', x: m.x, y: m.y, r: st.meteorRadius });
      if (run.state === 'play') areaDamage(run, m.x, m.y, st.meteorRadius, st.dmg * st.meteorMult, 'meteor');
    }
  }

  // pending (tnt chain)
  for (let k = run.pending.length - 1; k >= 0; k--) {
    const p = run.pending[k];
    p.t -= dt;
    if (p.t <= 0) {
      run.pending.splice(k, 1);
      if (p.kind === 'tnt') {
        run.events.push({ t: 'tnt', x: p.x, y: p.y, z: p.z, r: st.tntRadius });
        areaDamage(run, p.x, p.y, st.tntRadius, st.dmg * st.tntMult, 'tnt');
      }
    }
  }

  // combo
  if (run.combo > 0) {
    run.comboT -= dt;
    if (run.comboT <= 0) { run.events.push({ t: 'comboEnd', n: run.combo }); run.combo = 0; }
  }

  // finale: chain-burst everything
  if (run.state === 'finale') {
    run.finaleT += dt;
    for (const b of run.blocks.slice()) {
      if (b.burstAt >= 0 && run.finaleT >= b.burstAt) {
        while (b.cubes.length) { const cb = b.cubes.pop(); breakCube(run, b, cb, b.cubes.length, 'finale'); }
        removeBlock(run, b);
      }
    }
    if (run.finaleT > 1.0 && !run.blocks.length && !run.pending.length) {
      if (run.finaleT > 2.2) endRun(run, 'cleared');
    }
  }
}

function endRun(run, reason) {
  if (run.state === 'over') return;
  run.state = 'over';
  run.endReason = reason;
  run.events.push({ t: 'end', reason });
}

// ---------------- DRONES ----------------
function updateDrone(run, d, dt) {
  const st = run.st;
  d.ph += dt * 3;
  if (d.shot > 0) d.shot -= dt;
  const tgtCore = run.core && run.core.landed;
  if (d.target && (!d.target.alive)) d.target = null;
  if (!d.target && !tgtCore) {
    // prefer tallest pillar near-ish
    let best = null, bs = -1e9;
    for (const b of run.blocks) {
      if (!b.landed) continue;
      const s = b.cubes.length - Math.sqrt(dist2(d.x, d.y, b.x, b.y)) * 0.4 + Math.random() * 2;
      if (s > bs) { bs = s; best = b; }
    }
    d.target = best;
  }
  let tx, ty;
  if (tgtCore) { tx = run.core.x + Math.cos(d.ph) * 1.2; ty = run.core.y + Math.sin(d.ph) * 1.2; }
  else if (d.target) { tx = d.target.x; ty = d.target.y; }
  else { tx = run.cx + Math.cos(d.ph) * 1.5; ty = run.cy + Math.sin(d.ph) * 1.5; }
  const dx = tx - d.x, dy = ty - d.y, dd = Math.sqrt(dx * dx + dy * dy);
  const sp = 7 * dt;
  if (dd > sp) { d.x += dx / dd * sp; d.y += dy / dd * sp; } else { d.x = tx; d.y = ty; }
  d.cool -= dt;
  if (d.cool <= 0 && dd < 1.6) {
    if (tgtCore) {
      d.cool = st.droneRate;
      d.shot = 0.1;
      run.events.push({ t: 'droneShot', x: d.x, y: d.y, z: d.z, tx: run.core.x, ty: run.core.y, tz: 2 });
      hitCore(run, st.dmg * st.droneMult, 'drone');
    } else if (d.target && d.target.landed) {
      d.cool = st.droneRate;
      d.shot = 0.1;
      const b = d.target;
      run.events.push({ t: 'droneShot', x: d.x, y: d.y, z: d.z, tx: b.x, ty: b.y, tz: b.cubes.length });
      hitBlock(run, b, st.dmg * st.droneMult, 'drone');
    }
  }
}

// ---------------- METEORS ----------------
function launchMeteor(run) {
  // aim at the densest cluster
  let best = null, bs = -1;
  for (const b of run.blocks) {
    if (!b.landed) continue;
    let s = 0;
    for (const o of run.blocks) if (dist2(b.x, b.y, o.x, o.y) < 2.6) s += o.cubes.length;
    s += Math.random() * 3;
    if (s > bs) { bs = s; best = b; }
  }
  let x, y;
  if (run.core && run.core.landed && Math.random() < 0.6) { x = run.core.x; y = run.core.y; }
  else if (best) { x = best.x; y = best.y; }
  else { x = rand(1, GW - 1); y = rand(1, GH - 1); }
  run.meteors.push({ x, y, t: 0, fall: 0.6, sx: rand(-1, 1) });
  run.events.push({ t: 'meteorLaunch', x, y });
}

// ---------------- BOT (attract mode + balance testing) ----------------
function botStep(run, bot, dt, speed = 9) {
  bot.t = (bot.t || 0) - dt;
  if (bot.t <= 0) {
    bot.t = 0.22;
    const r = run.st.radius + 0.3, r2 = r * r;
    let bx = GW / 2, by = GH / 2, bs = -1;
    if (run.core && run.core.landed) { bx = run.core.x; by = run.core.y; bs = 1e9; }
    else {
      for (const c of run.blocks) {
        if (!c.landed) continue;
        let s = 0;
        for (const o of run.blocks) if (o.landed && dist2(c.x, c.y, o.x, o.y) <= r2) s += Math.min(3, o.cubes.length);
        s -= Math.sqrt(dist2(c.x, c.y, run.cx, run.cy)) * 0.15;
        if (s > bs) { bs = s; bx = c.x; by = c.y; }
      }
    }
    bot.tx = bx; bot.ty = by;
  }
  if (bot.tx === undefined) return;
  const dx = bot.tx - run.cx, dy = bot.ty - run.cy, d = Math.sqrt(dx * dx + dy * dy), sp = speed * dt;
  if (d > sp) { run.cx += dx / d * sp; run.cy += dy / d * sp; } else { run.cx = bot.tx; run.cy = bot.ty; }
}
