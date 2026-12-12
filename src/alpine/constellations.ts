import { box, glow, line, type Brush } from './pixels';
import type { ProjectKey } from './keepsakes';

// Hand-traced paths on a 100-unit square. Each shared vertex gets one spark.
const spiral = Array.from({ length: 26 }, (_, i) => [
  50 + (3 + i * 1.8) * Math.cos(i * 0.47),
  50 + (3 + i * 1.8) * Math.sin(i * 0.47),
]).flat();
const paths: Record<ProjectKey, [string, string, string, number[][]]> = {
  vaelen: [
    'Vaelen',
    'A ship under sail',
    '#ffe2a4',
    [
      [4, 71, 94, 71, 78, 88, 24, 88, 4, 71],
      [51, 70, 51, 5, 76, 10, 51, 15],
      [44, 21, 14, 62, 44, 62, 44, 21],
      [59, 28, 59, 62, 88, 62, 59, 28],
    ],
  ],
  wickward: [
    'Wickward',
    'A lantern',
    '#ffbc74',
    [
      [39, 21, 39, 11, 50, 5, 61, 11, 61, 21],
      [17, 36, 39, 21, 61, 21, 83, 36, 17, 36],
      [25, 36, 31, 79, 69, 79, 75, 36],
      [31, 79, 23, 89, 77, 89, 69, 79],
      [50, 47, 42, 63, 50, 71, 58, 63, 50, 47],
    ],
  ],
  murmuration: [
    'Murmuration',
    'A bird in flight',
    '#f5c7ff',
    [
      [2, 30, 28, 38, 48, 55, 66, 31, 97, 18, 80, 43, 63, 54, 50, 76, 43, 65, 24, 54, 2, 30],
      [43, 65, 48, 55, 63, 54],
    ],
  ],
  deepvein: [
    'Deepvein',
    'A faceted gem',
    '#a5ffed',
    [
      [5, 36, 25, 16, 75, 16, 95, 36, 5, 36, 50, 88, 95, 36],
      [25, 16, 33, 36, 50, 16, 67, 36, 75, 16],
      [33, 36, 50, 88, 67, 36],
    ],
  ],
  merovia: [
    'Merovia',
    'A crown',
    '#ffab83',
    [
      [7, 25, 31, 47, 50, 11, 69, 47, 93, 25, 80, 72, 20, 72, 7, 25],
      [20, 72, 23, 84, 77, 84, 80, 72],
      [50, 40, 42, 52, 50, 64, 58, 52, 50, 40],
    ],
  ],
  seventide: [
    'Seventide',
    'A tiny island',
    '#aae9ff',
    [
      [50, 3, 89, 25, 89, 73, 50, 96, 11, 73, 11, 25, 50, 3],
      [11, 73, 38, 39, 54, 60, 68, 44, 89, 73],
      [26, 74, 74, 74],
    ],
  ],
  eyeshot: [
    'Eyeshot',
    'An eye',
    '#ffa6a2',
    [
      [4, 50, 24, 31, 50, 23, 76, 31, 96, 50, 76, 69, 50, 77, 24, 69, 4, 50],
      [50, 34, 66, 50, 50, 66, 34, 50, 50, 34],
    ],
  ],
  emberwilds: ['Emberwilds', 'A spiral', '#d4bbff', [spiral]],
};
type Point = [number, number];
export const order = Object.keys(paths) as ProjectKey[];
export function constellation(key: ProjectKey, at: number) {
  const [name, description, tint, lines] = paths[key];
  const points: Point[] = [],
    edges: [number, number][] = [];
  for (const path of lines) {
    let last;
    for (let i = 0; i < path.length; i += 2) {
      const x = path[i]!,
        y = path[i + 1]!;
      let idx = points.findIndex(([dx, dy]) => dx === x && dy === y);
      if (idx < 0) idx = points.push([x, y]) - 1;
      if (last !== undefined) edges.push([last, idx]);
      last = idx;
    }
  }
  return { at, key, name, description, tint, points, edges };
}
export type Constellation = ReturnType<typeof constellation>;
const clamp = (n: number) => Math.max(0, Math.min(1, n));
function ease(t: number) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}
export function trace(
  c: Brush,
  cycle: Constellation,
  t: number,
  x: number,
  y: number,
  phone: boolean,
  night: boolean,
) {
  const { width: w, height: h } = c.canvas;
  const { points, edges, tint } = cycle;
  const size = phone ? Math.min(41, w * 0.22) : Math.min(70, w * 0.17);
  const cx = w * (phone ? 0.827 : 0.837),
    cy = h * (phone ? 0.524 : 0.23);
  function point(px: number, py: number, r: number, color: string, alpha: number) {
    c.globalAlpha = clamp(alpha);
    box(c, px, py, r, r, color);
  }
  function trail(ax: number, ay: number, bx: number, by: number, alpha: number, color: string) {
    c.globalAlpha = alpha;
    line(c, ax, ay, bx, by, color);
  }
  const intensity = 1 - ease((t - 6.45) / 1.6);
  const arrive = ease((t - 1.1) / 1.05) * intensity;
  const flare = Math.sin(clamp(t / 1.12) * Math.PI) * 0.86;
  if (flare > 0) {
    glow(c, x, y, 45, '#ff752c', flare * 0.55);
    glow(c, x, y, 16, '#ffdd69', flare * 0.68);
    for (let k = 0; k < 32; k++) {
      const age = clamp((t - 0.014 * k) / 0.68);
      const sx = x + Math.sin(k * 8.3) * age * 24,
        sy = y - (13 + ((k * 19) % 33)) * Math.sin(age * 2.6);
      point(sx, sy, 1, '#ffd566', Math.sin(Math.PI * age));
    }
  }

  const coords = points.map<Point>(([dx, dy]) => [
    cx + ((dx - 50) * size) / 100,
    cy + ((dy - 50) * size) / 100,
  ]);
  // Dim the air a little around a newly formed constellation.
  glow(c, cx, cy, size * 0.95, '#071133', arrive * (night ? 0.25 : 0.71));
  for (const [k, [a, b]] of edges.entries()) {
    const [ax, ay] = coords[a]!,
      [bx, by] = coords[b]!;
    const pct = ease((t - 1.42 - k * 0.042) / 0.5);
    if (pct > 0) trail(ax, ay, ax + (bx - ax) * pct, ay + (by - ay) * pct, 0.61 * intensity, tint);
  }
  for (let k = 0; k < points.length; k++) {
    const [X, Y] = coords[k]!;
    const f = (t - k * 0.034) / (1.36 + 0.16 * Math.sin(k * 33));
    if (f < 0) continue;
    const path = (v: number): Point => {
      const u = clamp(v),
        s = ease(u),
        a = (1 - u) * (1 - u);
      return [
        x +
          (X - x) * s +
          Math.sin(u * Math.PI) * (Math.sin(k * 2.62) * size * 0.45 + Math.sin(u * 6 + k) * 4),
        Y + (y - Y) * a - 11 * Math.sin(u * Math.PI),
      ];
    };
    const [sx, sy] = path(f);
    if (f < 1.2)
      for (let j = 1; j < 11; j++) {
        const [tx, ty] = path(f - j * 0.006);
        point(tx, ty, 1, f < 0.6 ? '#fb8547' : tint, 0.73 * (1 - j / 11));
      }
    const flicker = 0.7 + 0.3 * Math.sin(k * 9 + t * 3);
    const flash = Math.exp(-((f - 1) ** 2) * 90);
    const pulse = (0.55 + 0.43 * flicker) * intensity;
    glow(
      c,
      sx,
      sy,
      (phone ? 3 : 5) + flash * 5,
      f < 0.5 ? '#ff833a' : tint,
      (0.38 + flash * 0.3) * pulse,
    );
    if (k % 4 === 0 || flash > 0.4) {
      const arm = 1 + Math.round(flash + (k % 4 === 0 ? flicker * 0.83 : 0));
      for (let j = -arm; j <= arm; j++) {
        point(sx + j, sy, 1, tint, pulse * 0.85);
        point(sx, sy + j, 1, tint, pulse * 0.85);
      }
    }
    point(sx, sy, 1, '#fffdea', intensity);
  }
  // Reflected bands broken up by the ripples on the far side of the lake.
  for (let i = 0; i < 65; i++) {
    const spread = phone ? 10 : 24;
    const rx = cx - w * 0.035 + Math.sin(i * 128) * spread + Math.sin(t * 2 + i) * 2;
    const ry = h * (phone ? 0.731 : 0.687) + i * 0.35;
    c.fillStyle = tint;
    c.globalAlpha = arrive * 0.55 * (1 - i / 65) * (0.6 + 0.4 * Math.sin(t * 3 + i));
    c.fillRect(Math.round(rx), Math.round(ry), 1 + (i % 4), 1);
  }
  c.globalAlpha = 1;
}
