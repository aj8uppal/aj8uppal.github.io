'use strict';
// ================= WORLD =================
const GW = 11, GH = 11;           // field tiles
const CORE_I = 5, CORE_J = 5;     // core sits on the center tile (clears a 3x3 zone)

// ================= LAYERS =================
// style drives procedural cube decoration (see sprites.js)
const LAYERS = [
  { name: 'TOPSOIL',   cube: '#b5733f', style: 'speckle', floorA: '#4b6b3c', floorB: '#42613a', slab: '#6b4a2e', bgTop: '#0e1030', bgBot: '#2c5163', mote: '#9be37a' },
  { name: 'STONE',     cube: '#8f98ad', style: 'stone',   floorA: '#535a6e', floorB: '#4b5264', slab: '#343a4c', bgTop: '#0a0d1e', bgBot: '#2c3658', mote: '#c8d2ea' },
  { name: 'SANDSTONE', cube: '#e8a85e', style: 'strata',  floorA: '#a8764a', floorB: '#9c6c43', slab: '#6e4630', bgTop: '#241236', bgBot: '#8a4250', mote: '#ffd28a' },
  { name: 'FROST',     cube: '#94e4f7', style: 'ice',     floorA: '#dcf2ff', floorB: '#c9e7fb', slab: '#5d8fb8', bgTop: '#071634', bgBot: '#2c64a0', mote: '#ffffff' },
  { name: 'JUNGLE',    cube: '#4cc26a', style: 'moss',    floorA: '#2f5a3a', floorB: '#295234', slab: '#3e3022', bgTop: '#061a16', bgBot: '#1f5a40', mote: '#c2ff7a' },
  { name: 'MAGMA',     cube: '#4a3236', style: 'magma',   floorA: '#2e2226', floorB: '#281d21', slab: '#1c1316', bgTop: '#1a0608', bgBot: '#7a1e14', mote: '#ff8a3a' },
  { name: 'AMETHYST',  cube: '#ad78f5', style: 'crystal', floorA: '#3e2d63', floorB: '#372858', slab: '#251a40', bgTop: '#0c0620', bgBot: '#4a2a86', mote: '#e2b8ff' },
  { name: 'ABYSS',     cube: '#2fbfb0', style: 'speckle', floorA: '#123c48', floorB: '#0f3540', slab: '#0a2430', bgTop: '#020a14', bgBot: '#0c3a52', mote: '#7affea' },
  { name: 'VOID',      cube: '#2c2142', style: 'void',    floorA: '#1a1428', floorB: '#161122', slab: '#0d0a16', bgTop: '#000000', bgBot: '#2a0f3a', mote: '#ff5fd0' },
  { name: 'THE CORE',  cube: '#ffe7a3', style: 'core',    floorA: '#b8542a', floorB: '#a84b25', slab: '#6e2a14', bgTop: '#2a0a04', bgBot: '#e0602a', mote: '#fff3b0' },
];
const _themeCache = {};
function layerTheme(L) {
  if (_themeCache[L]) return _themeCache[L];
  const idx = (L - 1) % LAYERS.length, cycle = Math.floor((L - 1) / LAYERS.length);
  const base = LAYERS[idx];
  let t = Object.assign({}, base);
  if (cycle > 0) {
    const d = cycle * 47;
    for (const k of ['cube', 'floorA', 'floorB', 'slab', 'bgTop', 'bgBot', 'mote']) t[k] = hueShift(base[k], d);
    t.name = base.name + ' ' + roman(cycle + 1);
  }
  t.L = L; t.idx = idx;
  _themeCache[L] = t;
  return t;
}

// ================= LAYER SCALING =================
const cubeHP = L => 2 * Math.pow(5, L - 1);
const cubeValue = L => Math.pow(3, L - 1);
const coreGoal = L => Math.min(160, 25 + 15 * (L - 1));
const coreHP = L => cubeHP(L) * (25 + 10 * L);
const coreValue = L => cubeValue(L) * 120;

// cube types: n normal, g gold, d diamond, t tnt, c clock
const CUBE = {
  n: { hp: 1.0, val: 1 },
  g: { hp: 1.5, val: 0 },  // val from stats.goldMult
  d: { hp: 3.0, val: 0 },  // val from stats.diamondMult
  t: { hp: 0.6, val: 1 },
  c: { hp: 0.6, val: 1 },
};

// ================= UPGRADE TREE =================
const BRANCH = {
  core:  { color: '#ffffff', dark: '#3a3a5a', name: '' },
  dmg:   { color: '#ff5d5d', dark: '#5a1a28', name: 'DAMAGE' },
  area:  { color: '#4fb4ff', dark: '#173563', name: 'DRILL' },
  time:  { color: '#5ee67a', dark: '#16502e', name: 'TIME' },
  econ:  { color: '#ffd23f', dark: '#5e4612', name: 'WEALTH' },
  spawn: { color: '#c77dff', dark: '#3f1d63', name: 'SPAWNING' },
  tech:  { color: '#ff9a3c', dark: '#5e2e10', name: 'GADGETS' },
  star:  { color: '#fff07a', dark: '#5e5214', name: 'STAR' },
};

// p = parent id, d = depth required, cost = [base, growth], cur = 'coins' | 'stars'
const NODES = [
  { id: 'drill', name: 'THE DRILL', br: 'core', icon: 'drill', x: 0, y: 0, max: 0,
    desc: 'YOUR TRUSTY DRILL. BUY UPGRADES AROUND IT, THEN DIG!' },

  // ---- DAMAGE (north) ----
  { id: 'power', name: 'DRILL POWER', br: 'dmg', icon: 'power', x: 0, y: -1, p: 'drill', max: 60, cost: [5, 1.6],
    desc: '+1 BASE DAMAGE PER HIT.', show: l => 'BASE DMG ' + (1 + l) },
  { id: 'sharp', name: 'SHARP BITS', br: 'dmg', icon: 'sharp', x: 0, y: -2, p: 'power', max: 50, cost: [50, 2.6],
    desc: 'ALL DAMAGE X1.25 PER LEVEL.', show: l => fmtMult(Math.pow(1.25, l)) + ' DMG' },
  { id: 'crit', name: 'CRITICAL', br: 'dmg', icon: 'crit', x: 1, y: -2, p: 'sharp', max: 10, cost: [100, 2.6],
    desc: 'CHANCE FOR A HIT TO CRIT.', show: l => fmtPct(0.05 * l) + ' CRIT' },
  { id: 'critdmg', name: 'CRIT POWER', br: 'dmg', icon: 'critdmg', x: 2, y: -2, p: 'crit', max: 15, cost: [400, 2.8],
    desc: 'CRITS HIT EVEN HARDER.', show: l => fmtMult(2 + 0.25 * l) + ' CRIT' },
  { id: 'cracker', name: 'CORE CRACKER', br: 'dmg', icon: 'cracker', x: -1, y: -2, p: 'sharp', max: 15, cost: [500, 2.6], d: 2,
    desc: 'BONUS DAMAGE TO THE CORE.', show: l => fmtMult(1 + 0.5 * l) + ' VS CORE' },
  { id: 'titan', name: 'TITAN DRILL', br: 'dmg', icon: 'titan', x: 0, y: -3, p: 'sharp', max: 8, cost: [30000, 12], d: 4,
    desc: 'DOUBLES ALL DAMAGE.', show: l => fmtMult(Math.pow(2, l)) + ' DMG' },
  { id: 'overdrive', name: 'OVERDRIVE', br: 'dmg', icon: 'overdrive', x: 0, y: -4, p: 'titan', max: 4, cost: [300000000.0, 40], d: 7,
    desc: 'TRIPLES ALL DAMAGE.', show: l => fmtMult(Math.pow(3, l)) + ' DMG' },

  // ---- DRILL / AREA (east) ----
  { id: 'size', name: 'DRILL SIZE', br: 'area', icon: 'size', x: 1, y: 0, p: 'drill', max: 12, cost: [6, 2.4],
    desc: 'BIGGER DRILL RADIUS.', show: l => 'RADIUS ' + (1.0 + 0.12 * l).toFixed(2) },
  { id: 'speed', name: 'TURBO', br: 'area', icon: 'speed', x: 2, y: 0, p: 'size', max: 15, cost: [40, 2.6],
    desc: 'DRILL HITS FASTER.', show: l => (1 / (0.45 * Math.pow(0.93, l))).toFixed(1) + ' HITS/S' },
  { id: 'pulse', name: 'SHOCKWAVE', br: 'area', icon: 'pulse', x: 3, y: 0, p: 'speed', max: 5, cost: [3000, 4], d: 3,
    desc: 'EVERY FEW HITS, A HUGE 3X BLAST.', show: l => l ? 'EVERY ' + (8 - l) + ' HITS' : 'OFF' },
  { id: 'pulsepow', name: 'MEGAWAVE', br: 'area', icon: 'pulsepow', x: 4, y: 0, p: 'pulse', max: 15, cost: [100000.0, 3], d: 5,
    desc: 'SHOCKWAVES HIT HARDER.', show: l => fmtMult(3 * (1 + 0.3 * l)) + ' BLAST' },

  // ---- TIME (south) ----
  { id: 'battery', name: 'BATTERY', br: 'time', icon: 'battery', x: 0, y: 1, p: 'drill', max: 20, cost: [8, 2.2],
    desc: '+1 SECOND PER DIG.', show: l => (10 + l) + ' SECONDS' },
  { id: 'clock', name: 'TIME CUBES', br: 'time', icon: 'clock', x: 0, y: 2, p: 'battery', max: 8, cost: [150, 3], d: 2,
    desc: 'BLUE CUBES THAT ADD TIME.', show: l => fmtPct(0.012 * l) + ' CHANCE' },
  { id: 'clockval', name: 'HOURGLASS', br: 'time', icon: 'hourglass', x: 0, y: 3, p: 'clock', max: 6, cost: [1000, 3.5],
    desc: 'TIME CUBES GIVE MORE TIME.', show: l => '+' + (1 + 0.5 * l) + 'S EACH' },
  { id: 'combo', name: 'COMBO KING', br: 'time', icon: 'combo', x: 1, y: 2, p: 'clock', max: 10, cost: [700, 3],
    desc: 'COMBOS BOOST COINS. LONGER WINDOW.', show: l => '+' + (20 * l) + '% AT 100 COMBO' },

  // ---- WEALTH (west) ----
  { id: 'value', name: 'COIN VALUE', br: 'econ', icon: 'value', x: -1, y: 0, p: 'drill', max: 40, cost: [10, 2.0],
    desc: 'EVERY CUBE IS WORTH MORE.', show: l => fmtMult(1 + 0.5 * l) + ' COINS' },
  { id: 'gold', name: 'GOLD VEINS', br: 'econ', icon: 'gold', x: -2, y: 0, p: 'value', max: 10, cost: [40, 3],
    desc: 'MORE GOLD CUBES (10X COINS).', show: l => fmtPct(0.03 + 0.02 * l) + ' GOLD' },
  { id: 'lucky', name: 'LUCKY DROP', br: 'econ', icon: 'lucky', x: -2, y: -1, p: 'gold', max: 10, cost: [250, 3.2],
    desc: 'CHANCE TO DOUBLE CUBE COINS.', show: l => fmtPct(0.06 * l) + ' DOUBLE' },
  { id: 'goldval', name: 'PURE GOLD', br: 'econ', icon: 'goldval', x: -3, y: 0, p: 'gold', max: 10, cost: [2000, 3.2], d: 3,
    desc: 'GOLD CUBES WORTH MORE.', show: l => fmtMult(10 + 3 * l) + ' GOLD' },
  { id: 'diamond', name: 'DIAMONDS', br: 'econ', icon: 'diamond', x: -4, y: 0, p: 'goldval', max: 10, cost: [100000.0, 3.5], d: 5,
    desc: 'RARE DIAMOND CUBES. 100X COINS!', show: l => fmtPct(0.0025 * l) + ' DIAMOND' },
  { id: 'vault', name: 'THE VAULT', br: 'econ', icon: 'vault', x: -3, y: -1, p: 'goldval', max: 5, cost: [2000000.0, 15], d: 6,
    desc: 'ALL COINS X1.5 PER LEVEL.', show: l => fmtMult(Math.pow(1.5, l)) + ' COINS' },

  // ---- SPAWNING (south-west) ----
  { id: 'spawn', name: 'CUBE RAIN', br: 'spawn', icon: 'spawn', x: -1, y: 1, p: 'value', max: 15, cost: [25, 2.5],
    desc: 'CUBES DROP IN FASTER.', show: l => (1 / (0.6 * Math.pow(0.88, l))).toFixed(1) + ' PER SEC' },
  { id: 'crowd', name: 'CROWDED', br: 'spawn', icon: 'crowd', x: -2, y: 1, p: 'spawn', max: 10, cost: [80, 3],
    desc: 'MORE PILLARS ON THE FIELD.', show: l => (18 + 3 * l) + ' MAX PILLARS' },
  { id: 'tall', name: 'SKYSCRAPERS', br: 'spawn', icon: 'tall', x: -1, y: 2, p: 'spawn', max: 6, cost: [300, 4.5], d: 2,
    desc: 'TALLER PILLARS = MORE CUBES.', show: l => 'UP TO ' + (2 + l) + ' HIGH' },

  // ---- GADGETS (diagonals) ----
  { id: 'tnt', name: 'TNT CUBES', br: 'tech', icon: 'tnt', x: 1, y: 1, p: 'size', max: 8, cost: [400, 2.8], d: 2,
    desc: 'RED CUBES THAT EXPLODE!', show: l => fmtPct(0.015 * l) + ' TNT' },
  { id: 'tntboom', name: 'BIGGER BOOM', br: 'tech', icon: 'tntboom', x: 2, y: 2, p: 'tnt', max: 10, cost: [2500, 3],
    desc: 'TNT BLASTS BIGGER & HARDER.', show: l => fmtMult(3 + 1 * l) + ' BLAST' },
  { id: 'zap', name: 'CHAIN ZAP', br: 'tech', icon: 'zap', x: 2, y: 1, p: 'speed', max: 8, cost: [3000, 2.8], d: 3,
    desc: 'HITS MAY ARC LIGHTNING.', show: l => fmtPct(0.1 * l) + ' ZAP' },
  { id: 'zapcount', name: 'FORKED ZAP', br: 'tech', icon: 'zapcount', x: 3, y: 1, p: 'zap', max: 5, cost: [10000.0, 3.5],
    desc: 'LIGHTNING JUMPS FURTHER.', show: l => (1 + l) + ' JUMPS' },
  { id: 'drone', name: 'DRONES', br: 'tech', icon: 'drone', x: -1, y: -1, p: 'power', max: 5, cost: [20000.0, 5], d: 4,
    desc: 'LITTLE HELPERS THAT DRILL.', show: l => l + ' DRONES' },
  { id: 'dronepow', name: 'DRONE LASERS', br: 'tech', icon: 'dronepow', x: -2, y: -2, p: 'drone', max: 15, cost: [50000.0, 3],
    desc: 'DRONES HIT HARDER.', show: l => fmtMult(1 + 0.4 * l) + ' DRONE DMG' },
  { id: 'meteor', name: 'METEORS', br: 'tech', icon: 'meteor', x: -1, y: -3, p: 'cracker', max: 8, cost: [150000.0, 3.5], d: 5,
    desc: 'METEORS STRIKE THE FIELD.', show: l => l ? 'EVERY ' + (5 * Math.pow(0.85, l - 1)).toFixed(1) + 'S' : 'OFF' },
  { id: 'meteorpow', name: 'BIG ROCKS', br: 'tech', icon: 'meteorpow', x: -2, y: -3, p: 'meteor', max: 15, cost: [400000.0, 3],
    desc: 'METEORS HIT HARDER.', show: l => fmtMult(10 + 3 * l) + ' IMPACT' },

  // ---- STAR (prestige) — bought with stars ----
  { id: 'sdmg', name: 'STAR POWER', br: 'star', icon: 'star', x: 3, y: -3, max: 99, cost: [1, 1.55], cur: 'stars', star: true,
    desc: 'PERMANENT: X1.5 DAMAGE PER LEVEL.', show: l => fmtMult(Math.pow(1.5, l)) + ' DMG' },
  { id: 'scoin', name: 'STAR WEALTH', br: 'star', icon: 'starcoin', x: -3, y: -3, max: 99, cost: [1, 1.55], cur: 'stars', star: true,
    desc: 'PERMANENT: X1.5 COINS PER LEVEL.', show: l => fmtMult(Math.pow(1.5, l)) + ' COINS' },
  { id: 'stime', name: 'STAR TIME', br: 'star', icon: 'startime', x: 3, y: 3, max: 10, cost: [2, 1.7], cur: 'stars', star: true,
    desc: 'PERMANENT: +2 SECONDS PER DIG.', show: l => '+' + (2 * l) + 'S' },
  { id: 'sspawn', name: 'STAR RAIN', br: 'star', icon: 'starspawn', x: -3, y: 3, max: 10, cost: [2, 1.7], cur: 'stars', star: true,
    desc: 'PERMANENT: +3 PILLARS, FASTER RAIN.', show: l => '+' + (3 * l) + ' PILLARS' },
];
const NODE = {};
for (const n of NODES) NODE[n.id] = n;
for (const n of NODES) n.children = NODES.filter(c => c.p === n.id).map(c => c.id);

const COST_K = 1.3; // global cost steepness (tuned via headless bot sim)
function nodeCost(n, lvl) { return niceCost(n.cost[0] * Math.pow(n.cost[1], lvl * (n.star ? 1 : COST_K))); }

// ================= SAVE =================
function newSave() {
  return {
    v: 1, coins: 0, stars: 0, depth: 1, levels: {},
    stats: { runs: 0, cubes: 0, bestCombo: 0, totalCoins: 0, rebirths: 0, bestDepth: 1, playTime: 0 },
    settings: { music: true, sfx: true },
    seen: {},
  };
}
const lv = (save, id) => save.levels[id] || 0;

function starsForRebirth(save) {
  const d = save.depth;
  if (d < 6) return 0;
  return Math.floor(Math.pow(d - 4, 1.8));
}

// ================= STATS =================
function computeStats(save) {
  const L = id => lv(save, id);
  const s = {};
  s.dmg = (1 + L('power')) * Math.pow(1.25, L('sharp')) * Math.pow(2, L('titan')) * Math.pow(3, L('overdrive')) * Math.pow(1.5, L('sdmg'));
  s.critChance = Math.min(0.9, 0.05 * L('crit'));
  s.critMult = 2 + 0.25 * L('critdmg');
  s.radius = 1.0 + 0.12 * L('size');
  s.interval = 0.45 * Math.pow(0.93, L('speed'));
  s.pulseEvery = L('pulse') ? 8 - L('pulse') : 0;
  s.pulseMult = 3 * (1 + 0.3 * L('pulsepow'));
  s.time = 10 + L('battery') + 2 * L('stime');
  s.clockChance = 0.012 * L('clock');
  s.clockTime = 1 + 0.5 * L('clockval');
  s.comboBonus = 0.002 * L('combo'); // per combo step, capped at 100 combo
  s.comboWindow = 1.0 + 0.08 * L('combo');
  s.coinMult = (1 + 0.5 * L('value')) * Math.pow(1.5, L('vault')) * Math.pow(1.5, L('scoin'));
  s.goldChance = 0.03 + 0.02 * L('gold');
  s.goldMult = 10 + 3 * L('goldval');
  s.diamondChance = 0.0025 * L('diamond');
  s.diamondMult = 100;
  s.luckyChance = 0.06 * L('lucky');
  s.spawnInterval = 0.6 * Math.pow(0.88, L('spawn')) * Math.pow(0.95, L('sspawn'));
  s.maxBlocks = 18 + 3 * L('crowd') + 3 * L('sspawn');
  s.maxHeight = 2 + L('tall');
  s.tntChance = 0.015 * L('tnt');
  s.tntRadius = 1.4 + 0.08 * L('tntboom');
  s.tntMult = 3 + 1 * L('tntboom');
  s.zapChance = 0.1 * L('zap');
  s.zapJumps = 1 + L('zapcount');
  s.zapMult = 1;
  s.drones = L('drone');
  s.droneMult = 1 + 0.4 * L('dronepow');
  s.droneRate = 0.45;
  s.meteorInterval = L('meteor') ? 5 * Math.pow(0.85, L('meteor') - 1) : 0;
  s.meteorMult = 10 + 3 * L('meteorpow');
  s.meteorRadius = 1.6;
  s.bossMult = 1 + 0.5 * L('cracker');
  return s;
}

// node visibility / state helpers
function nodeVisible(save, n) {
  if (n.star) return save.stats.rebirths > 0 || save.stars > 0;
  if (!n.p) return true;
  return n.p === 'drill' || lv(save, n.p) > 0;
}
function nodeLocked(save, n) { return n.d && save.stats.bestDepth < n.d; }
