'use strict';
// Procedural pixel-art sprites. Everything is generated at startup — no image assets.
const TILE_W = 20, TILE_H = 10;   // floor tile diamond
const CUBE_N = 4, CUBE_H = 8;     // standard cube: 16 wide, 8 tall sides
const CUBE_STEP = CUBE_H;         // vertical offset per stacked cube

function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

const Sprites = {
  cubes: {},        // key -> {img, flash, w, h}
  cracks: [],       // [stage] canvases for standard cube
  coin: [], coinIcon: null, starIcon: null,
  drill: [], drone: [], icons: {}, lock: null,
  core: null, coreFlash: null,
  field: null, fieldKey: '',
};

// ---------- cube geometry ----------
function cubeMask(n, H) {
  const W = 4 * n, Hh = 2 * n + H + 2, cx = 2 * n;
  const face = new Int8Array(W * Hh);
  for (let y = 0; y < 2 * n; y++) {
    const hw = 1 + 2 * Math.min(y, 2 * n - 1 - y);
    for (let x = cx - hw; x <= cx + hw - 1; x++) face[(y + 1) * W + x] = 1;
  }
  for (let x = 1; x <= W - 2; x++) {
    const d = x < cx ? cx - 1 - x : x - cx;
    const bottom = 2 * n - 1 - Math.ceil(d / 2);
    for (let k = 1; k <= H; k++) face[(bottom + k + 1) * W + x] = x < cx ? 2 : 3;
  }
  return { W, Hh, cx, face, n, H };
}

function cubePalette(base) {
  return {
    T: shade(base, 0.2), TH: shade(base, 0.45), TB: shade(base, 0.3),
    L: base, LH: shade(base, 0.14), LD: shade(base, -0.38),
    R: shade(base, -0.3), RD: shade(base, -0.55),
    O: shade(base, -0.8),
  };
}

// returns 2D color grid (array of hex or null)
function cubeGrid(m, pal) {
  const { W, Hh, cx, face } = m;
  const g = new Array(W * Hh).fill(null);
  const F = (x, y) => (x < 0 || y < 0 || x >= W || y >= Hh) ? 0 : face[y * W + x];
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
    const f = F(x, y); if (!f) continue;
    let c;
    if (f === 1) {
      const below = F(x, y + 1);
      if (below === 2 || below === 3) c = pal.TH;
      else if (!F(x, y - 1)) c = pal.TB;
      else c = pal.T;
    } else if (f === 2) {
      c = !F(x, y + 1) ? pal.LD : (x === cx - 1 ? pal.LH : pal.L);
    } else {
      c = !F(x, y + 1) ? pal.RD : pal.R;
    }
    g[y * W + x] = c;
  }
  return g;
}

function outlineGrid(m, g, color) {
  const { W, Hh, face } = m;
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
    if (face[y * W + x]) continue;
    const n = (x > 0 && face[y * W + x - 1]) || (x < W - 1 && face[y * W + x + 1]) || (y > 0 && face[(y - 1) * W + x]) || (y < Hh - 1 && face[(y + 1) * W + x]);
    if (n) g[y * W + x] = color;
  }
}

function gridToCanvas(m, g) {
  const c = makeCanvas(m.W, m.Hh), ctx = c.getContext('2d');
  const id = ctx.createImageData(m.W, m.Hh);
  for (let i = 0; i < g.length; i++) {
    const col = g[i]; if (!col) continue;
    if (col[0] === 'r') { // rgba(r,g,b,a)
      const p = col.slice(5, -1).split(',').map(Number);
      id.data[i * 4] = p[0]; id.data[i * 4 + 1] = p[1]; id.data[i * 4 + 2] = p[2]; id.data[i * 4 + 3] = Math.round(p[3] * 255);
    } else {
      const [r, gg, b] = hexToRgb(col);
      id.data[i * 4] = r; id.data[i * 4 + 1] = gg; id.data[i * 4 + 2] = b; id.data[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(id, 0, 0);
  return c;
}

// decoration per style; mutates grid
function decorate(m, g, style, pal, base, rng, extra) {
  const { W, Hh, face, cx } = m;
  const each = (fn) => { for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const f = face[y * W + x]; if (f) fn(x, y, f, y * W + x); } };
  const faceCol = f => f === 1 ? pal.T : f === 2 ? pal.L : pal.R;
  const isEdge = (i) => { const c = g[i]; return c === pal.TH || c === pal.TB || c === pal.LD || c === pal.RD || c === pal.LH; };
  const speck = (pd, pl, amt = 0.16) => each((x, y, f, i) => {
    if (isEdge(i)) return;
    const r = rng();
    if (r < pd) g[i] = shade(faceCol(f), -amt);
    else if (r < pd + pl) g[i] = shade(faceCol(f), amt);
  });
  switch (style) {
    case 'speckle': speck(0.12, 0.06); break;
    case 'stone': {
      speck(0.1, 0.05, 0.12);
      for (let k = 0; k < 3; k++) { // little cracks
        let x = 2 + Math.floor(rng() * (W - 4)), y = 2 + Math.floor(rng() * (Hh - 4));
        for (let s = 0; s < 3; s++) { const i = y * W + x; if (face[i] && !isEdge(i)) g[i] = shade(faceCol(face[i]), -0.3); x += rng() < .5 ? 1 : -1; y += 1; }
      }
      break;
    }
    case 'strata': each((x, y, f, i) => {
      if (isEdge(i)) return;
      if (f !== 1 && (y % 3 === 0)) g[i] = shade(faceCol(f), -0.12);
      else if (rng() < 0.08) g[i] = shade(faceCol(f), 0.12);
    }); break;
    case 'ice': each((x, y, f, i) => {
      if (isEdge(i)) return;
      if (f === 1 && ((x + 2 * y) % 9 === 0 || (x + 2 * y) % 9 === 1)) g[i] = '#ffffff';
      else if (f === 2 && (x === 3 || x === 4) && y > 6) g[i] = shade(pal.L, 0.35);
      else if (rng() < 0.04) g[i] = '#ffffff';
    }); break;
    case 'moss': each((x, y, f, i) => {
      if (isEdge(i)) return;
      const r = rng();
      if (f === 1) { if (r < 0.2) g[i] = shade(pal.T, 0.2); else if (r < 0.3) g[i] = '#e8ff8a'; }
      else if (r < 0.1) g[i] = shade(faceCol(f), -0.25);
    }); break;
    case 'magma': {
      speck(0.1, 0.0, 0.15);
      const glow = ['#ff7a2a', '#ffb13a', '#ffe36a'];
      for (let k = 0; k < 4; k++) {
        let x = 1 + Math.floor(rng() * (W - 2)), y = Math.floor(rng() * Hh);
        for (let s = 0; s < 5; s++) {
          const i = y * W + x;
          if (face[i] && face[i] !== 1) g[i] = glow[Math.min(2, Math.floor(rng() * 3))];
          else if (face[i] === 1 && rng() < 0.5) g[i] = glow[0];
          x += rng() < .5 ? 1 : -1; y += rng() < .7 ? 1 : 0;
        }
      }
      break;
    }
    case 'crystal': each((x, y, f, i) => {
      if (isEdge(i)) return;
      if (f === 1) { if (x < cx) g[i] = shade(pal.T, 0.12); }
      else if (f === 2) { if (y - x > 4) g[i] = shade(pal.L, 0.15); }
      else if (f === 3) { if (y + x - W > 3) g[i] = shade(pal.R, -0.1); }
      if (rng() < 0.03) g[i] = '#ffffff';
    }); break;
    case 'void': each((x, y, f, i) => {
      if (isEdge(i)) { g[i] = f === 1 ? '#ff5fd0' : f === 2 ? '#b0308f' : '#7a1f63'; return; }
      if (rng() < 0.05) g[i] = rng() < .5 ? '#ffffff' : '#ff9ae6';
    }); break;
    case 'core': each((x, y, f, i) => {
      if (isEdge(i)) return;
      const r = rng();
      if (r < 0.12) g[i] = '#ffffff'; else if (r < 0.2) g[i] = shade(faceCol(f), -0.18);
    }); break;
    case 'gold': each((x, y, f, i) => {
      if (isEdge(i)) return;
      if (f === 1 && ((x + 2 * y) % 7 === 0)) g[i] = '#fffbe0';
      else if (rng() < 0.06) g[i] = '#ffffff';
      else if (rng() < 0.08) g[i] = shade(faceCol(f), -0.12);
    }); break;
    case 'diamond': each((x, y, f, i) => {
      if (isEdge(i)) return;
      if (f === 1) { if (x < cx && y < 4) g[i] = '#ffffff'; else if ((x + y) % 4 === 0) g[i] = shade(pal.T, 0.3); }
      else if (f === 2) { if ((y - x) % 4 === 0) g[i] = shade(pal.L, 0.35); }
      else if ((y + x) % 4 === 0) g[i] = shade(pal.R, 0.25);
    }); break;
    case 'tnt': {
      const midA = 2 * m.n + 1 + Math.floor(m.H * 0.25), midB = 2 * m.n + 1 + Math.floor(m.H * 0.6);
      each((x, y, f, i) => {
        if (f === 1) { if (Math.abs(x - cx + 0.5) < 1.5 && Math.abs(y - (m.n + 1)) < 1) g[i] = '#2a1a1a'; return; }
        // white band in the middle of the sides (follow slope)
        const d = f === 2 ? (cx - 1 - x) : (x - cx);
        const yy = y + Math.ceil(d / 2);
        if (yy >= midA && yy <= midB && !isEdge(i)) g[i] = f === 2 ? '#fff4e8' : '#d8cfc8';
        if (yy === midA + 1 && (x % 3 === 0) && !isEdge(i)) g[i] = '#2a1a1a';
      });
      break;
    }
    case 'clock': {
      // clock face on the left side
      const fcx = Math.floor(cx / 2) + 0.5, fcy = 2 * m.n + 1 + m.H / 2 - 1;
      each((x, y, f, i) => {
        if (f === 2) {
          const dx = x - fcx, dy = (y - fcy + (cx - 1 - x) / 2);
          const r = Math.sqrt(dx * dx + dy * dy * 1.2);
          if (r < 3.2) g[i] = '#ffffff';
          if (r < 3.2 && ((Math.abs(dx) < 0.6 && dy < 0.5 && dy > -2.5) || (Math.abs(dy) < 0.6 && dx > -0.5 && dx < 2))) g[i] = '#1a1a3a';
        } else if (f === 1 && rng() < 0.08) g[i] = shade(pal.T, 0.3);
      });
      break;
    }
  }
}

function makeCube(base, style, seed, n = CUBE_N, H = CUBE_H) {
  const m = cubeMask(n, H);
  const pal = cubePalette(base);
  if (style === 'void') pal.O = '#000000';
  const g = cubeGrid(m, pal);
  decorate(m, g, style, pal, base, srng(seed));
  outlineGrid(m, g, pal.O);
  const img = gridToCanvas(m, g);
  // white flash version
  const fg = g.map((c, i) => m.face[i] ? (m.face[i] === 1 ? '#ffffff' : m.face[i] === 2 ? '#f0f0ff' : '#d0d0e8') : c);
  const flash = gridToCanvas(m, fg);
  return { img, flash, w: m.W, h: m.Hh, n, H };
}

function makeCracks() {
  const m = cubeMask(CUBE_N, CUBE_H);
  const rng = srng(1337);
  const out = [];
  const paths = [];
  for (let k = 0; k < 7; k++) {
    let x = 2 + Math.floor(rng() * (m.W - 4)), y = 1 + Math.floor(rng() * (m.Hh - 3));
    const p = [];
    for (let s = 0; s < 6; s++) { p.push([x, y]); x += Math.floor(rng() * 3) - 1; y += rng() < 0.6 ? 1 : 0; }
    paths.push(p);
  }
  for (let stage = 1; stage <= 3; stage++) {
    const g = new Array(m.W * m.Hh).fill(null);
    const np = stage * 2 + 1;
    for (let k = 0; k < np; k++) {
      const p = paths[k], len = 2 + stage * 1.5;
      for (let s = 0; s < Math.min(p.length, len); s++) {
        const [x, y] = p[s], i = y * m.W + x;
        if (x >= 0 && x < m.W && y >= 0 && y < m.Hh && m.face[i]) g[i] = 'rgba(10,6,20,0.7)';
      }
    }
    out.push(gridToCanvas(m, g));
  }
  return out;
}

// ---------- cube cache ----------
const TYPE_STYLE = {
  g: { base: '#ffc93c', style: 'gold' },
  d: { base: '#5eeaff', style: 'diamond' },
  t: { base: '#e8423f', style: 'tnt' },
  c: { base: '#4f7cff', style: 'clock' },
};
function getCube(theme, type, variant = 0) {
  const key = theme.L + ':' + type + ':' + (type === 'n' ? variant : 0);
  let c = Sprites.cubes[key];
  if (!c) {
    if (type === 'n') c = makeCube(theme.cube, theme.style, theme.L * 97 + variant * 13 + 1);
    else c = makeCube(TYPE_STYLE[type].base, TYPE_STYLE[type].style, 7 + variant);
    Sprites.cubes[key] = c;
  }
  return c;
}
function cubeColors(theme, type) {
  const base = type === 'n' ? theme.cube : TYPE_STYLE[type].base;
  return [shade(base, 0.2), base, shade(base, -0.3), shade(base, 0.45)];
}

// ---------- field (floor + floating island slab) ----------
function fieldGeom() {
  const w = (GW + GH) * (TILE_W / 2) + 2;
  const floorH = (GW + GH) * (TILE_H / 2);
  return { w, floorH, h: floorH + 40, ox: GH * (TILE_W / 2) + 1, oy: 0 };
}
function buildField(theme) {
  const key = theme.L;
  if (Sprites.fieldKey === key && Sprites.field) return Sprites.field;
  const fg = fieldGeom();
  const W = fg.w, H = fg.h;
  const grid = new Array(W * H).fill(null);
  const rng = srng(theme.L * 31 + 5);
  const lowest = new Array(W).fill(-1);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const tx = fg.ox + (i - j) * (TILE_W / 2) - TILE_W / 2, ty = fg.oy + (i + j) * (TILE_H / 2);
    const base = (i + j) % 2 ? theme.floorA : theme.floorB;
    for (let y = 0; y < TILE_H; y++) {
      const hw = 1 + 2 * Math.min(y, TILE_H - 1 - y);
      for (let x = TILE_W / 2 - hw; x <= TILE_W / 2 + hw - 1; x++) {
        const px = tx + x, py = ty + y;
        if (px < 0 || px >= W) continue;
        let c = base;
        const r = rng();
        if (r < 0.07) c = shade(base, -0.1); else if (r < 0.1) c = shade(base, 0.08);
        // subtle tile border on the top-left edges for a grid read
        if (y < TILE_H / 2 && x === TILE_W / 2 - hw) c = shade(base, 0.06);
        grid[py * W + px] = c;
        if (py > lowest[px]) lowest[px] = py;
      }
    }
  }
  // floating island slab
  const bottomX = fg.ox; // x of the front corner
  let jag = 0;
  const depthBase = 9;
  for (let x = 0; x < W; x++) {
    const ly = lowest[x]; if (ly < 0) continue;
    const left = x < bottomX;
    const sideCol = left ? theme.slab : shade(theme.slab, -0.3);
    // taper toward the sides so the island looks like it floats
    const edgeDist = Math.min(x, W - 1 - x) / (W / 2);
    jag += (rng() - 0.5) * 2.2; jag = clamp(jag, -3, 4);
    const depth = Math.round(depthBase + edgeDist * 18 + jag);
    for (let k = 1; k <= depth; k++) {
      const py = ly + k; if (py >= H) break;
      let c = sideCol;
      if (k === 1) c = shade(left ? theme.floorA : theme.floorB, -0.35);
      else if (k % 5 === 0) c = shade(sideCol, -0.15);
      else if (k > depth - 3) c = shade(sideCol, -0.35);
      else if (rng() < 0.08) c = shade(sideCol, 0.12);
      grid[py * W + x] = c;
    }
  }
  const m = { W, Hh: H };
  Sprites.field = gridToCanvas(m, grid);
  Sprites.fieldKey = key;
  return Sprites.field;
}

// ---------- string pixel art ----------
const PIX = {
  k: '#1a1028', w: '#ffffff', l: '#c8d0e0', g: '#7a8498', d: '#4a5068',
  r: '#ff4a4a', R: '#a8203a', o: '#ff9a3c', y: '#ffd23f', Y: '#c98a14',
  G: '#5ee67a', E: '#23824a', b: '#4fb4ff', B: '#2a5aa8', c: '#7af0ff',
  p: '#c77dff', P: '#6a3aa8', n: '#a0663a', s: '#e89a1e',
};
function pixArt(rows, map = PIX, recolor) {
  const h = rows.length, w = Math.max(...rows.map(r => r.length));
  const c = makeCanvas(w, h), ctx = c.getContext('2d');
  for (let y = 0; y < h; y++) for (let x = 0; x < rows[y].length; x++) {
    let ch = rows[y][x];
    if (recolor && recolor[ch]) ch = recolor[ch];
    const col = map[ch]; if (!col) continue;
    ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1);
  }
  return c;
}

const ICON_ART = {
  drill: ['.kkkkkkk.', 'kyywyyyyk', 'koooooook', '.kllllgk.', '..klggk..', '..kllgk..', '...klk...', '...kgk...', '....k....'],
  power: ['..kkkkk..', '.klllllk.', 'klgkkkglk', 'kgk.n.kgk', 'kk..n..kk', '....n....', '....n....', '....n....', '...kkk...'],
  sharp: ['....k....', '...kwk...', '...klk...', '..kwlgk..', '..klggk..', '.kwllggk.', '.klllggk.', 'kllllgggk', 'kkkkkkkkk'],
  crit: ['....r....', '.r..r..r.', '..r.r.r..', '...rwr...', 'rrrwwwrrr', '...rwr...', '..r.r.r..', '.r..r..r.', '....r....'],
  critdmg: ['.kkkkkkk.', 'kwwwwwwwk', 'kwkkwkkwk', 'kwkkwkkwk', 'kwwwkwwwk', '.kwwwwwk.', '..kwkwk..', '..kkkkk..', '.........'],
  cracker: ['...kkk...', '..kpwpk..', '.kppkppk.', 'kpppkpppk', 'kppkppppk', '.kppkppk.', '..kpkpk..', '...kpk...', '....k....'],
  titan: ['.........', 'y...y...y', 'yy.yyy.yy', 'yyyyyyyyy', 'yrryyybby', 'yyyyyyyyy', 'YYYYYYYYY', '.........', '.........'],
  overdrive: ['....r....', '...rrr...', '..rr.rr..', '....o....', '...ooo...', '..oo.oo..', '....y....', '...yyy...', '..yy.yy..'],
  size: ['..bbbbb..', '.b.....b.', 'b..ccc..b', 'b.c...c.b', 'b.c.w.c.b', 'b.c...c.b', 'b..ccc..b', '.b.....b.', '..bbbbb..'],
  speed: ['.........', 'bb..bb...', '.bb..bb..', '..bb..bb.', '...cc..cc', '..bb..bb.', '.bb..bb..', 'bb..bb...', '.........'],
  pulse: ['.bbbbbbb.', 'b.......b', '..ccccc..', '.c.....c.', '...www...', '..w...w..', '....w....', '...kkk...', '..kgggk..'],
  pulsepow: ['.ppppppp.', 'p.......p', '..ccccc..', '.c.....c.', '...www...', '..w...w..', '....w....', '...kkk...', '..kgggk..'],
  battery: ['...kkk...', '.kkkkkkk.', '.kGGGGGk.', '.kGwGGGk.', '.kGGGGGk.', '.kEEEEEk.', '.kEEEEEk.', '.kEEEEEk.', '.kkkkkkk.'],
  clock: ['..BBBBB..', '.BwwwwwB.', 'BwwwkwwwB', 'BwwwkwwwB', 'BwwwkkkwB', 'BwwwwwwwB', 'BwwwwwwwB', '.BwwwwwB.', '..BBBBB..'],
  hourglass: ['kkkkkkkkk', '.kyyyyyk.', '..kyyyk..', '...kyk...', '....k....', '...k.k...', '..k.y.k..', '.kyyyyyk.', 'kkkkkkkkk'],
  combo: ['....r....', '...rr....', '...ror...', '..roor.r.', '.rooyor..', '.royyyor.', 'royywyyor', '.royyyor.', '..rrrrr..'],
  value: ['..kkkkk..', '.kyywyyk.', '.kYYYYYk.', '..kkkkk..', '.kyyyyyk.', '.kYYYYYk.', '..kkkkk..', '.kyyyyyk.', '.kYYYYYk.'],
  gold: ['.........', '.........', '...kkkkk.', '..kwwyyyk', '.kyyyyyYk', 'kyyyyyYYk', 'kYYYYYYk.', 'kkkkkkk..', '.........'],
  goldval: ['....k....', '...kwk...', '..kwyyk..', '.kwyyyYk.', 'kyyyyyYYk', '.kyyyYYk.', '..kyYYk..', '...kYk...', '....k....'],
  diamond: ['.........', '..kkkkk..', '.kwcccck.', 'kcwccccck', 'kkkkkkkkk', '.kccccck.', '..kccck..', '...kck...', '....k....'],
  lucky: ['.GG...GG.', 'GwGG.GGGG', 'GGGG.GGGG', '.GGGGGGG.', '....E....', '.GGGGGGG.', 'GGGG.GGGG', 'GGGG.GGGG', '.GG.E.GG.'],
  vault: ['kkkkkkkkk', 'klllllllk', 'klkkkkklk', 'klkyyyklk', 'klkywyklk', 'klkyyyklk', 'klkkkkklk', 'klllllllk', 'kkkkkkkkk'],
  tntboom: ['...o.....', '.o.oo.o..', '..ooyoo..', '.ooyyyoo.', 'ooyywyyoo', '.ooyyyoo.', '..ooyoo..', '.o.oo.o..', '.....o...'],
  zap: ['....kyyk.', '...kyyk..', '..kyyk...', '.kyyyyyk.', '..kkyyk..', '...kyk...', '..kyk....', '.kyk.....', '.kk......'],
  zapcount: ['y...y...y', '.y..y..y.', '..y.y.y..', '...yyy...', '...ywy...', '...yyy...', '....y....', '...yy....', '...y.....'],
  drone: ['kkk...kkk', '..k...k..', '..kkkkk..', '.klllllk.', 'klbbwbblk', '.kgggggk.', '..kkrkk..', '....r....', '....r....'],
  dronepow: ['kkk...kkk', '..k...k..', '..kkkkk..', '.klllllk.', 'klrrwrrlk', '.kgggggk.', '..krrrk..', '...rrr...', '..r.r.r..'],
  meteor: ['y........', '.o.......', '..oy.....', '...ookkk.', '....knnnk', '...knnwnk', '...knnnnk', '....knnk.', '.....kk..'],
  meteorpow: ['r.r......', '.ro......', 'r.oor....', '...ookkk.', '...knnnnk', '..knnwnnk', '..knnnnnk', '...knnnk.', '....kkk..'],
  star: ['....y....', '....y....', '...yyy...', 'yyyyyyyyy', '.yyywyyy.', '..yyyyy..', '..yy.yy..', '.yy...yy.', '.y.....y.'],
  starcoin: ['....y....', '....y....', '...yyy...', 'yyyyyyyyy', '.yyyYyyy.', '..yyyyy..', '..yy.yy..', '.yy...yy.', '.y.....y.'],
  startime: ['....y....', '....y....', '...yyy...', 'yyyyyyyyy', '.yyybyyy.', '..yyyyy..', '..yy.yy..', '.yy...yy.', '.y.....y.'],
  starspawn: ['....y....', '....y....', '...yyy...', 'yyyyyyyyy', '.yyypyyy.', '..yyyyy..', '..yy.yy..', '.yy...yy.', '.y.....y.'],
};

function miniCubeIcon(base, style, extra) {
  const c = makeCanvas(11, 11), ctx = c.getContext('2d');
  const cube = makeCube(base, style, 3, 2, 4);
  extra(ctx, cube.img);
  return c;
}

function buildIcons() {
  for (const k in ICON_ART) Sprites.icons[k] = pixArt(ICON_ART[k]);
  Sprites.icons.spawn = miniCubeIcon('#c77dff', 'speckle', (ctx, cube) => {
    ctx.fillStyle = '#c77dff';
    ctx.fillRect(1, 0, 1, 2); ctx.fillRect(5, 0, 1, 3); ctx.fillRect(9, 0, 1, 2);
    ctx.drawImage(cube, 1, 1);
  });
  Sprites.icons.crowd = miniCubeIcon('#c77dff', 'speckle', (ctx, cube) => {
    ctx.drawImage(cube, 3, -1); ctx.drawImage(cube, 0, 1); ctx.drawImage(cube, 3, 1); ctx.drawImage(cube, 6, 1);
  });
  Sprites.icons.tall = miniCubeIcon('#c77dff', 'speckle', (ctx, cube) => {
    ctx.drawImage(cube, 0, 1); ctx.drawImage(cube, 0, -3);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(9, 1, 1, 8); ctx.fillRect(8, 2, 3, 1); ctx.fillRect(7, 3, 1, 1); ctx.fillRect(10, 3, 1, 1);
  });
  Sprites.icons.tnt = miniCubeIcon('#e8423f', 'tnt', (ctx, cube) => {
    ctx.drawImage(cube, 1, 1);
    ctx.fillStyle = '#ffd23f'; ctx.fillRect(5, 0, 1, 1); ctx.fillRect(4, 1, 3, 1);
  });
  Sprites.lock = pixArt(['..kkk..', '.kgggk.', '.kg.gk.', 'kkkkkkk', 'kyyyyyk', 'kyykyyk', 'kyyyyyk', 'kkkkkkk']);
  Sprites.uiMusic = pixArt(['..kkkkkk', '..kkkkkk', '..k....k', '..k....k', '..k....k', 'kkk..kkk', 'kkk..kkk']);
  Sprites.uiSfx = pixArt(['....k...', '...kk.k.', 'kkkkk..k', 'kkkkk..k', 'kkkkk..k', '...kk.k.', '....k...']);
}

function buildCoins() {
  const map = { k: '#6b3a0a', y: '#ffd23f', w: '#fff6c0', o: '#e8961e' };
  const F = [
    ['..kkk..', '.kywyk.', 'kywyyok', 'kyyyyok', 'kyyyyok', '.kooook', '..kkk..'],
    ['..kkk..', '.kwyok.', '.kwyok.', '.kyyok.', '.kyyok.', '.kyook.', '..kkk..'],
    ['...k...', '..kwk..', '..kyk..', '..kyk..', '..kyk..', '..kok..', '...k...'],
    ['..kkk..', '.koywk.', '.koywk.', '.koyyk.', '.koyyk.', '.kooyk.', '..kkk..'],
  ];
  Sprites.coin = F.map(f => pixArt(f, map));
  Sprites.coinIcon = Sprites.coin[0];
  Sprites.starIcon = pixArt(['...y...', '..yyy..', 'yyywyyy', '.yyyyy.', '..yyy..', '.yy.yy.', '.y...y.'], { y: '#ffe25a', w: '#ffffff' });
}

function buildDrill() {
  // floating drill rig: housing + spinning bit, 4 frames
  for (let f = 0; f < 4; f++) {
    const c = makeCanvas(13, 18), ctx = c.getContext('2d');
    const P = (x, y, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); };
    // housing
    const hk = '#1a1028', hy = '#ffd23f', ho = '#e8781e', hw = '#fff3b0';
    for (let x = 2; x <= 10; x++) { P(x, 0, hk); P(x, 6, hk); }
    for (let y = 1; y <= 5; y++) { P(1, y, hk); P(11, y, hk); }
    for (let y = 1; y <= 5; y++) for (let x = 2; x <= 10; x++) P(x, y, y >= 4 ? ho : hy);
    P(3, 1, hw); P(4, 1, hw); P(3, 2, hw);
    // light
    P(9, 2, f % 2 ? '#ff4a4a' : '#7affa0');
    // bit (cone)
    for (let r = 0; r < 11; r++) {
      const hwid = Math.max(0, 4 - Math.floor(r * 0.42));
      for (let x = 6 - hwid; x <= 6 + hwid; x++) {
        const edge = x === 6 - hwid || x === 6 + hwid;
        const stripe = ((x - r + f * 2) % 4 + 4) % 4 < 2;
        P(x, 7 + r, edge ? '#2a2a40' : stripe ? '#e8eef8' : '#8a96b0');
      }
    }
    Sprites.drill.push(c);
  }
  for (let f = 0; f < 2; f++) {
    Sprites.drone.push(pixArt(f ? [
      '.kkk.kkk.', '...k.k...', '..kkkkk..', '.koooook.', 'kowwbbook', '.kYYYYYk.', '..kkrkk..',
    ] : [
      'kkk...kkk', '...k.k...', '..kkkkk..', '.koooook.', 'kowwbbook', '.kYYYYYk.', '..kkrkk..',
    ], Object.assign({}, PIX, { o: '#ff9a3c', Y: '#b85a14' })));
  }
}

function buildCore() {
  Sprites.core = makeCube('#ff4fa8', 'crystal', 99, 9, 14);
  Sprites.coreTop = makeCube('#ffd0f0', 'crystal', 98, 9, 14);
}

function buildAllSprites() {
  Sprites.cracks = makeCracks();
  buildIcons();
  buildCoins();
  buildDrill();
  buildCore();
}
