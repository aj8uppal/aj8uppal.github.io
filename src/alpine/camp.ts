import { box, glow, line, type Brush } from './pixels';
import type { ProjectKey } from './keepsakes';
const { sin, cos, round, floor, PI } = Math;
// Pixel sprite, seen from behind. The coat catches firelight on its left seam.
const camper = [
  '       ooo       ',
  '      oyyrr      ',
  '     opoorrr     ',
  '    oporrbbbr    ',
  '    oorbbbbbb    ',
  '    rbbbbbbbb    ',
  '    bfdbbbdbb    ',
  '     fdbbbbb     ',
  '     rrrrroo     ',
  '    ooyyoorro    ',
  '   orrrrbrbbrb   ',
  '   obrrbtttttbb  ',
  '  obrrrbtmmmtbb  ',
  '  orrrrbmmmmmbb  ',
  '  rrrbbbtmmtmbb  ',
  '  rrbbrbtttttbb  ',
  ' orrbbbbmmmmmbb  ',
  ' rbbrbbbbbbbbbb  ',
  ' bbbbrdddbbbbbb  ',
  '  bbbbbbbbbb     ',
];
const inks: Record<string, string> = {
  o: '#ff813e',
  y: '#ffcb71',
  p: '#ffaf50',
  r: '#be3942',
  b: '#111022',
  d: '#3f1f35',
  f: '#ffbf8f',
  t: '#874246',
  m: '#472334',
};

type Finds = ReadonlySet<ProjectKey>;
const ink = '#0b1225',
  gold = '#ffba5a',
  birch = '#ffe7b1';
function sprite(c: Brush, x: number, y: number, rows: string[], colors: Record<string, string>) {
  for (const [j, row] of rows.entries())
    for (const [i, token] of row.split('').entries()) {
      if (colors[token]) box(c, x + i, y + j, 1, 1, colors[token]!);
    }
}

export function drawCamper(
  c: Brush,
  t: number,
  x: number,
  ground: number,
  phone: boolean,
  sinceFire: number,
  sinceStar: number,
) {
  const scale = phone ? 1 : 1.4;
  // The camper mostly watches the lake. Only tending the fire or following
  // a visitor's shooting star moves the whole silhouette.
  const tend = sinceFire < 1.6 ? Math.sin((PI * sinceFire) / 1.6) ** 2 : 0;
  const gaze = Math.min(sinceStar, sinceFire - 1.6);
  const look = gaze > 0 && gaze < 3.6 ? sin((PI * gaze) / 3.6) ** 2 : 0;
  const idle = t % 105;
  const sip = !look && !tend && idle > 41 && idle < 46 ? sin((PI * (idle - 41)) / 5) ** 2 : 0;
  const lift = round(look * scale);
  const shoulder = x - round(tend * 1.4 * scale);
  const scarfY = ground - 12 * scale - lift;
  for (const [j, row] of camper.entries())
    for (const [i, token] of [...row].entries()) {
      const color = inks[token];
      if (!color) continue;
      const a = Math.min(1, (19 - j) / 9);
      const dx = round(a * (shoulder - x)) + (j < 8 ? round(look * (8 - j) * 0.32) : 0);
      const dy = round(-a * lift) + (j < 8 ? round(look * (i - 8) * 0.28) : 0);
      box(
        c,
        x + (i - 8) * scale + dx,
        ground + (j - 20) * scale + dy,
        Math.ceil(scale),
        Math.ceil(scale),
        color,
      );
    }
  for (let i = 0; i < 14; i++)
    box(
      c,
      shoulder + 6 * scale + i,
      scarfY + sin(i * 0.39 - t * 1.1) * i * 0.06 + i * 0.14,
      1,
      i < 11 ? 2 : 1,
      '#df443a',
    );
  if (tend > 0.03) {
    const hand = shoulder - 6 * scale - 6 * tend,
      level = ground - 8 * scale + 2 * tend;
    line(c, hand + 1, level, hand - 8 - 9 * tend, ground - 3 + sin(t * 5), '#ae5531');
    line(c, shoulder - 3 * scale, ground - 9 * scale, hand, level, '#9f2932', 3);
    box(c, hand - 1, level, 2, 2, gold);
  } else if (sip > 0.04) {
    const mugX = shoulder - (7 - 2 * sip) * scale,
      mugY = ground - (5 + 7 * sip) * scale;
    line(c, shoulder - 4 * scale, ground - 7 * scale, mugX, mugY + 2, '#b23238', 3);
    box(c, mugX - 2, mugY, 4, 3, '#c07d57');
    box(c, mugX - 2, mugY, 4, 1, birch);
    for (let i = 0; i < 7; i++) {
      c.globalAlpha = 0.65 * sip * (1 - i / 7);
      box(c, mugX - 2 + sin(i * 0.7 - 4 * t), mugY - 2 - i, 1, 1, '#fff9e6');
    }
    c.globalAlpha = 1;
  }
}

// Distant discoveries sit behind the foreground trees and the camper.
export function shore(c: Brush, t: number, items: Finds, horizon: number, phone: boolean) {
  const w = c.canvas.width;
  if (items.has('seventide')) {
    const x = round(w * 0.305),
      y = horizon + 4;
    box(c, x - 17, y, 34, 2, '#172638');
    box(c, x - 13, y - 2, 26, 2, '#1a3647');
    for (const [offset, height] of [
      [-11, 6],
      [-7, 11],
      [6, 6],
      [9, 9],
    ] as const)
      for (let i = 0; i < height; i++)
        box(c, x + offset - floor(i / 3), y - height - 2 + i, 1 + 2 * floor(i / 3), 1, '#132438');
    sprite(
      c,
      x - 4,
      y - 9,
      ['   a   ', '  aba  ', ' abbba ', 'abbbbba', ' cdddc ', ' cedec ', ' cdddc '],
      { a: gold, b: '#953b32', c: '#482139', d: '#bf6243', e: birch },
    );
    for (let i = 0; i < 8; i++)
      box(
        c,
        x + sin(t * 2 + i) * 2,
        y + 2 + i * 1.6,
        1 + (i % 3),
        1,
        i % 3 === 0 ? gold : '#143049',
      );
  }
  if (items.has('vaelen')) {
    // At this distance a single pixel is a quarter of the hull's height.
    // Keep it at anchor and let the ripples carry the movement.
    const x = round(w * (phone ? 0.49 : 0.522)),
      y = horizon + (phone ? 11 : 12);
    box(c, x, y - 16, 1, 16, ink);
    for (let i = 0; i < 12; i++) {
      box(c, x + 1, y - 14 + i, 1 + floor(i * 0.65), 1, i < 9 ? '#ffedbf' : '#e6a671');
      if (i >= 3)
        box(c, x - 1 - floor((i - 3) * 0.66), y - 14 + i, 1 + floor((i - 3) * 0.66), 1, '#cf7962');
    }
    box(c, x - 9, y, 19, 1, birch);
    box(c, x - 8, y + 1, 17, 2, ink);
    box(c, x - 6, y + 3, 12, 1, ink);
    line(c, x, y - 16, x - 4, y - 16 + sin(t * 1.8), '#f9492b');
    c.globalAlpha = 0.48 + 0.15 * sin(t * 1.1);
    box(c, x - 10 + sin(t * 0.8), y + 4, 19, 1, birch);
    for (let i = 0; i < 9; i++) {
      c.globalAlpha = (0.65 - i * 0.063) * (0.81 + 0.19 * sin(t * 1.45 - i));
      box(c, x + sin(t * 1.5 + i) * 2 - 3, y + 5 + i * 1.23, 6 - i * 0.45, 1, i < 3 ? ink : birch);
    }
    c.globalAlpha = 1;
  }
  if (items.has('murmuration')) {
    for (let i = 0; i < 54; i++) {
      const a = i * 0.16 + t * 0.6;
      const x = w * (0.47 + 0.086 * cos(a) + 0.09 * sin(0.21 * t)) + 2 * sin(i * 4);
      const y = horizon - 21 + sin(a * 2 + t * 0.28) * 7 + 4 * sin(a * 4) + 3 * sin(i * 22);
      box(c, x, y, 1, 1, i % 3 ? '#cb9eff' : '#fff7e6');
    }
  }
}

export function souvenirs(
  c: Brush,
  t: number,
  items: Finds,
  fire: number,
  person: number,
  ground: number,
  land: number[],
) {
  const height = (x: number) => Math.min(land[x] ?? ground, ground + 7);
  // The steep edge drops away sooner on tall screens. Nest the tripod
  // and the ember in the turf on a low outcrop above the controls.
  if (items.has('eyeshot') || items.has('emberwilds'))
    for (let i = 16; i < 46; i++) {
      const top = ground + 6 + round(1.3 * sin(i * 0.43)) + Math.max(0, i - 39) ** 2;
      if (top >= (land[fire - i] ?? ground)) continue;
      box(c, fire - i, top, 1, land[fire - i]! - top + 2, '#090d20');
      if (i % 3) box(c, fire - i, top, 1, 1, '#392946');
    }
  if (items.has('wickward')) {
    const x = person + (c.canvas.height === 400 ? 23 : 29),
      y = height(x) + 1;
    box(c, x, y - 27, 2, 27, '#533243');
    box(c, x, y - 27, 1, 27, '#b66b4b');
    box(c, x - 7, y - 27, 10, 1, '#d08b61');
    line(c, x - 5, y - 26, x, y - 21, '#7b4840');
    box(c, x - 6, y - 26, 1, 5, ink);
    glow(c, x - 6, y - 16, 17 + sin(t * 2), '#ff943c', 0.65);
    sprite(
      c,
      x - 9,
      y - 22,
      [
        '   a   ',
        '  aba  ',
        'aaaaaaa',
        ' abbba ',
        ' abcba ',
        ' abcba ',
        ' abcba ',
        ' abbba ',
        'aaaaaaa',
        '  aaa  ',
      ],
      { a: '#592838', b: gold, c: '#fffac1' },
    );
  }
  if (items.has('eyeshot')) {
    const x = fire - 25,
      y = height(x);
    for (const dx of [-6, 0, 6]) line(c, x, y - 12, x + dx, y + 3, '#b48464');
    line(c, x + 3, y - 10, x - 8, y - 18, ink, 4);
    line(c, x + 4, y - 10, x - 8, y - 18, '#cc8256', 2);
    line(c, x - 6, y - 21, x - 10, y - 16, '#ffd387', 2);
    box(c, x - 8, y - 20, 1, 2, '#cffdff');
  }
  if (items.has('deepvein')) {
    const x = person + 11,
      y = ground + 5;
    glow(c, x + 2, y - 4, 8, '#54e7ef', 0.34);
    sprite(
      c,
      x - 2,
      y - 9,
      ['   a    ', '  abb   ', '  abc  a', 'a abc ab', 'bacbcabc', 'cbcbccbc', 'ccbccbc '],
      { a: '#c2fff4', b: '#57d6ca', c: '#307191' },
    );
  }
  if (items.has('merovia')) {
    const x = fire - 14,
      y = height(x);
    box(c, x - 4, y - 4, 9, 6, '#482536');
    box(c, x - 4, y - 4, 9, 1, '#8f4d41');
    sprite(
      c,
      x - 4,
      y - 10,
      ['    a    ', 'a   b   a', 'bb bbb bb', ' bbbbbbb ', ' bbbrbbb ', ' aaaaaaa '],
      { a: birch, b: gold, r: '#da3245' },
    );
  }
  if (items.has('emberwilds')) {
    const x = fire - 39,
      y = height(x) - 11 + sin(t * 2) * 2;
    glow(c, x, y, 12, '#a565ff', 0.63);
    for (let j = 0; j < 18; j++) {
      const d = PI * j * 0.15 + t * 1.2;
      box(c, x + cos(d) * j * 0.37, y + sin(d) * j * 0.37, 1, 1, j < 7 ? '#fff5fc' : '#e3aaff');
    }
  }
}
