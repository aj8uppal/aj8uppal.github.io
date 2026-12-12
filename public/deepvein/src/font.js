'use strict';
// Hand-made 5x7 bitmap font. Rendered from a tinted atlas so every glyph is pixel-perfect.
const FONT_SRC = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.###.', '#...#', '#....', '#.###', '#...#', '#...#', '.####'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '###'],
  J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '#.#.#', '.#.#.'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  0: ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'],
  1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  6: ['..##.', '.#...', '#....', '####.', '#...#', '#...#', '.###.'],
  7: ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  9: ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],
  '.': ['.', '.', '.', '.', '.', '.', '#'],
  ',': ['..', '..', '..', '..', '..', '.#', '#.'],
  '!': ['#', '#', '#', '#', '#', '.', '#'],
  '?': ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'],
  ':': ['.', '.', '#', '.', '.', '#', '.'],
  '+': ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'],
  '-': ['....', '....', '....', '####', '....', '....', '....'],
  '/': ['....#', '....#', '...#.', '..#..', '.#...', '#....', '#....'],
  '%': ['##..#', '##..#', '...#.', '..#..', '.#...', '#..##', '#..##'],
  '(': ['..#', '.#.', '#..', '#..', '#..', '.#.', '..#'],
  ')': ['#..', '.#.', '..#', '..#', '..#', '.#.', '#..'],
  "'": ['#', '#', '.', '.', '.', '.', '.'],
  '"': ['#.#', '#.#', '...', '...', '...', '...', '...'],
  '>': ['.#...', '..#..', '...#.', '....#', '...#.', '..#..', '.#...'],
  '<': ['...#.', '..#..', '.#...', '#....', '.#...', '..#..', '...#.'],
  '=': ['.....', '.....', '#####', '.....', '#####', '.....', '.....'],
  '^': ['..#..', '.###.', '#.#.#', '..#..', '..#..', '..#..', '..#..'],
  '#': ['.#.#.', '.#.#.', '#####', '.#.#.', '#####', '.#.#.', '.#.#.'],
  '_': ['.....', '.....', '.....', '.....', '.....', '.....', '#####'],
};
const FONT_H = 7;

const Font = (() => {
  const glyphs = {};
  let atlas = null;
  const tinted = new Map();
  const ICON_W = 7; // '@' coin and '*' star inline icons

  function build() {
    let x = 0;
    for (const ch in FONT_SRC) { const w = FONT_SRC[ch][0].length; glyphs[ch] = { x, w }; x += w + 1; }
    atlas = document.createElement('canvas');
    atlas.width = x; atlas.height = FONT_H;
    const c = atlas.getContext('2d');
    c.fillStyle = '#fff';
    for (const ch in FONT_SRC) {
      const g = glyphs[ch], rows = FONT_SRC[ch];
      for (let r = 0; r < FONT_H; r++) for (let k = 0; k < g.w; k++) if (rows[r][k] === '#') c.fillRect(g.x + k, r, 1, 1);
    }
  }
  function tint(color) {
    let cv = tinted.get(color);
    if (!cv) {
      cv = document.createElement('canvas');
      cv.width = atlas.width; cv.height = atlas.height;
      const c = cv.getContext('2d');
      c.drawImage(atlas, 0, 0);
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = color; c.fillRect(0, 0, cv.width, cv.height);
      tinted.set(color, cv);
    }
    return cv;
  }
  function charW(ch) {
    if (ch === ' ') return 3;
    if (ch === '@' || ch === '*') return ICON_W;
    const g = glyphs[ch];
    return g ? g.w : 3;
  }
  function width(str, scale = 1) {
    str = String(str).toUpperCase();
    let w = 0;
    for (let i = 0; i < str.length; i++) w += charW(str[i]) + 1;
    return Math.max(0, w - 1) * scale;
  }
  function raw(ctx, str, x, y, color, scale) {
    const img = tint(color);
    let cx = x;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '@' || ch === '*') {
        const spr = ch === '@' ? Sprites.coinIcon : Sprites.starIcon;
        if (spr) ctx.drawImage(spr, cx, y, ICON_W * scale, ICON_W * scale);
        cx += (ICON_W + 1) * scale; continue;
      }
      const g = glyphs[ch];
      if (g) ctx.drawImage(img, g.x, 0, g.w, FONT_H, cx, y, g.w * scale, FONT_H * scale);
      cx += (charW(ch) + 1) * scale;
    }
  }
  // opts: align ('left'|'center'|'right'), scale, shadow (color), outline (color)
  function draw(ctx, str, x, y, color, opts = {}) {
    str = String(str).toUpperCase();
    const s = opts.scale || 1;
    const w = width(str, s);
    if (opts.align === 'center') x -= Math.floor(w / 2);
    else if (opts.align === 'right') x -= w;
    x = Math.round(x); y = Math.round(y);
    if (opts.outline) {
      const o = opts.outline, d = s;
      raw(ctx, str, x - d, y, o, s); raw(ctx, str, x + d, y, o, s);
      raw(ctx, str, x, y - d, o, s); raw(ctx, str, x, y + d, o, s);
      raw(ctx, str, x - d, y - d, o, s); raw(ctx, str, x + d, y + d, o, s);
      raw(ctx, str, x + d, y - d, o, s); raw(ctx, str, x - d, y + d, o, s);
      if (opts.shadow) raw(ctx, str, x, y + 2 * d, opts.shadow, s);
    } else if (opts.shadow) {
      raw(ctx, str, x, y + s, opts.shadow, s);
    }
    raw(ctx, str, x, y, color, s);
    return w;
  }
  function wrap(str, maxW, scale = 1) {
    const words = String(str).toUpperCase().split(' ');
    const lines = []; let cur = '';
    for (const w of words) {
      const t = cur ? cur + ' ' + w : w;
      if (width(t, scale) > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  }
  return { build, draw, width, wrap, H: FONT_H };
})();
