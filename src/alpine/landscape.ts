import { box, glow, line, type Brush } from './pixels';
import { drawCamper, shore, souvenirs } from './camp';
import type { ProjectKey } from './keepsakes';
import { skyEvent } from './weather';
import { trace, type Constellation } from './constellations';
// The lake is drawn on a low resolution grid. All four skies share the same
// seeded terrain, so changing the light leaves every ledge and tree in place.
export const hours = ['dawn', 'day', 'dusk', 'night'] as const;
export type Hour = (typeof hours)[number];
export function localPhase(now: Date): Hour {
  const hour = now.getHours();
  if (hour < 5 || hour >= 20) return 'night';
  if (hour < 8) return 'dawn';
  if (hour < 17) return 'day';
  return 'dusk';
}
const palettes = {
  dusk: {
    sky: ['#101736', '#22285a', '#494493', '#9256aa', '#f4779c', '#ff9261', '#ffd497'],
    glow: '#ff854f',
    sun: '#fff5be',
    lining: '#ffc393',
    clouds: ['#4e387b', '#9d548e', '#eb7591', '#ffad80'],
    stone: ['#794377', '#9b5081', '#cd6283', '#ff9675'],
    ridges: ['#d77383', '#6d4376', '#4a316c', '#322759', '#191c40', '#131630'],
    lake: ['#ffc99d', '#ef8390', '#9f5892', '#504378', '#31335e'],
    shine: '#fff1b2',
    grass: '#984052',
  },
  dawn: {
    sky: ['#101e3a', '#1c4166', '#346c93', '#68aac0', '#a3d7d0', '#fee4b6', '#ffd494'],
    glow: '#ffe9a1',
    sun: '#ffffdf',
    lining: '#fff5d3',
    clouds: ['#6585ab', '#95b4cf', '#fdb7ad', '#ffe2b4'],
    stone: ['#65749a', '#9795b7', '#f5c4b2', '#fff3cc'],
    ridges: ['#a68c9e', '#737da1', '#425880', '#294362', '#142e4c', '#0f2036'],
    lake: ['#ffeac1', '#fdbbab', '#6397b0', '#365878', '#223b5b'],
    shine: '#fff5cf',
    grass: '#95635a',
  },
  day: {
    sky: ['#102651', '#1b5083', '#228cc7', '#56c6e5', '#98e2ec', '#d0f3eb', '#ffeab6'],
    glow: '#bdffff',
    sun: '#ffffeb',
    lining: '#fafff4',
    clouds: ['#88c7ec', '#c1e6f9', '#f4fbfc', '#d3f5ff'],
    stone: ['#35609a', '#6689bb', '#bfddf3', '#fffce4'],
    ridges: ['#7cbed4', '#417d9c', '#226378', '#134257', '#0b283e', '#0c192d'],
    lake: ['#92edee', '#31c4d1', '#1686ad', '#16578d', '#163468'],
    shine: '#e9fff8',
    grass: '#b87440',
  },
  night: {
    sky: ['#03091e', '#081739', '#12265c', '#1c4784', '#296dac', '#688ac1', '#96adcd'],
    glow: '#638fff',
    sun: '#e2faff',
    lining: '#95bbf5',
    clouds: ['#182960', '#1e3872', '#2d5491', '#5787b0'],
    stone: ['#203670', '#365897', '#537ebe', '#81a9ed'],
    ridges: ['#34518e', '#223b78', '#182958', '#141f43', '#0d1631', '#090f26'],
    lake: ['#83bde8', '#4c82cd', '#334f97', '#1d3168', '#101d3a'],
    shine: '#bbedff',
    grass: '#373a65',
  },
};
const round = Math.round;
const { sin, cos, abs, floor, max, min, PI } = Math;
function random(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0;
    return (seed >>> 0) / 4294967296;
  };
}
function layer(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext('2d')!;
}
function skyGradient(c: Brush, top: number, bottom: number, colors: string[], stops: number[]) {
  const gradient = c.createLinearGradient(0, top, 0, bottom);
  colors.forEach((color, i) => gradient.addColorStop(stops[i]!, color));
  c.fillStyle = gradient;
  c.fillRect(0, top, c.canvas.width, bottom - top);
}
function ridge(w: number, anchors: number[][], rough: number, rng: () => number) {
  const path: number[] = [];
  function fill(left: number, y0: number, right: number, y1: number) {
    if (right - left < 2) {
      path[left] = round(y0);
      path[right] = round(y1);
      return;
    }
    const x = (left + right) >> 1;
    const y = (y0 + y1) * 0.5 + rough * (rng() - 0.5) * Math.pow(right - left, 0.73);
    fill(left, y0, x, y);
    fill(x, y, right, y1);
  }
  for (let i = 1; i < anchors.length; i++) {
    const a = anchors[i - 1]!,
      b = anchors[i]!;
    fill(round(a[0]! * w), a[1]!, round(b[0]! * w), b[1]!);
  }
  return path;
}
function pine(c: Brush, x: number, y: number, h: number, color: string, rng: () => number) {
  const top = y - h;
  const spread = 0.123 + rng() * 0.09;
  const lean = (rng() - 0.5) * h * 0.055;
  const offset = (n: number) => x + lean * (1 - n / h);
  line(c, x, y, offset(0), top, color, 1 + floor(h / 69));
  for (let i = 2; i < h * 0.89; i += 1 + rng() * (1 + i * 0.068)) {
    for (const dir of [-1, 1]) {
      const length = spread * i * (0.48 + rng() * 0.77) + i ** 0.5 * 0.35;
      const sag = length * (0.31 + rng() * 0.46);
      line(c, offset(i), top + i, offset(i) + dir * length, top + i + sag, color);
      for (let j = 0; j < length; j++) {
        const t = j / length;
        const dy = (t * 1.42 - 0.48 * t * t) * sag;
        const tuft = (0.9 + rng() * 2.8) * (1 - t) * length * 0.24;
        box(
          c,
          offset(i) + dir * j,
          top + i + dy - tuft * 0.46,
          dir * (1 + floor(h / 96)),
          1 + tuft + rng() * length * 0.22,
          color,
        );
      }
    }
  }
}

export function landscape(
  canvas: HTMLCanvasElement,
  hour: Hour,
  fire: HTMLButtonElement,
  finds: ReadonlySet<ProjectKey>,
) {
  const aspect = canvas.clientWidth / canvas.clientHeight;
  const phone = aspect < 0.88;
  const h = phone ? 400 : 360;
  const w = round(h * aspect);
  canvas.width = w;
  canvas.height = h;
  const output = canvas.getContext('2d', { alpha: false })!;
  const mix = layer(w, h);
  const cache = new Map<Hour, ReturnType<typeof lighting>>();
  function get(phase: Hour) {
    let light = cache.get(phase);
    if (!light) {
      light = lighting(w, h, phone, phase, fire, finds);
      cache.set(phase, light);
    }
    return light;
  }

  // Share one disc and flight path across all skies. A change of mind
  // halfway through a sunset starts from the light currently on screen.
  const weights = { dawn: 0, day: 0, dusk: 0, night: 0 };
  weights[hour] = 1;
  let start = { ...weights };
  let target = hour;
  let since = -Infinity;
  let previousDaylight = -1;
  const duration = 1.65;
  return {
    get changing() {
      return Number.isFinite(since);
    },
    paint(
      phase: Hour,
      animate: boolean,
      t: number,
      month: number,
      meteor?: Meteor,
      sign?: Constellation,
    ) {
      if (phase !== target) {
        start = { ...weights };
        target = phase;
        since = t;
      }
      const u = animate ? min(1, (t - since) / duration) : 1;
      const amount = u * u * (3 - 2 * u);
      if (u === 1) since = -Infinity;
      let y = 0,
        r = 0;
      for (const key of hours) {
        const a = (weights[key] = start[key] * (1 - amount) + (key === target ? amount : 0));
        if (a > 0) {
          const light = get(key);
          y += a * light.sunY;
          r += a * light.radius;
        }
      }
      if (weights.day !== previousDaylight) {
        previousDaylight = weights.day;
        canvas.parentElement!.style.setProperty('--daylight', String(previousDaylight));
      }
      if (u === 1) {
        get(phase).draw(output, t, month, meteor, sign);
        return;
      }
      // The sun sets behind the ridge before the moon rises. The lake,
      // stars and foreground pick up the same gradual change in light.
      const below = sin(PI * weights.night) ** 4;
      const disc = { y: round(y * (1 - below) + h * 0.8 * below), r: round(r), birds: round(y) };
      let total = 0;
      for (const key of hours) {
        const a = weights[key];
        if (!a) continue;
        get(key).draw(total ? mix : output, t, month, meteor, sign, disc);
        if (total) {
          output.globalAlpha = a / (total + a);
          output.drawImage(mix.canvas, 0, 0);
          output.globalAlpha = 1;
        }
        total += a;
      }
    },
  };
}
type Meteor = { x: number; y: number; at: number; tapped: boolean };
function lighting(
  w: number,
  h: number,
  phone: boolean,
  hour: Hour,
  fire: HTMLButtonElement,
  finds: ReadonlySet<ProjectKey>,
) {
  const p = palettes[hour],
    night = hour === 'night';
  const sky = layer(w, h),
    front = layer(w, h),
    backdrop = layer(w, h);
  const horizon = round(h * (phone ? 0.724 : 0.683));
  const sunX = round(w * (phone ? 0.636 : 0.712));
  const sunHeight = {
    dawn: 0.73,
    day: phone ? 0.69 : 0.41,
    dusk: phone ? 0.79 : 0.696,
    night: phone ? 0.735 : 0.47,
  };
  const sunY = round(horizon * sunHeight[hour]);
  const radius = phone
    ? { dawn: 16, day: 12, dusk: 15, night: 15 }[hour]
    : { dawn: 27, day: 19, dusk: 25, night: 18 }[hour];
  let rng = random(836);
  function daylight(c: Brush, cy: number, r: number) {
    skyGradient(c, 0, horizon, p.sky, [0, 0.2, 0.43, 0.61, 0.76, 0.89, 1]);
    glow(c, sunX, cy, h * 0.46, p.glow, 0.53);
    glow(c, sunX, cy, r * 2.6, p.sun, 0.36);
    glow(c, sunX, cy, r * 1.34, p.sun, 0.36);
    for (let y = -r; y <= r; y++) {
      const half = round(Math.sqrt(r * r - y * y));
      box(c, sunX - half, cy + y, half * 2 + 1, 1, p.sun);
    }

    c.drawImage(sky.canvas, 0, 0);
  }
  const stars = Array.from(
    { length: floor(w * (night ? 1.6 : hour === 'day' ? 0 : 0.48)) },
    () => ({
      x: floor(rng() * w),
      y: floor(rng() * horizon * (night ? 0.81 : 0.65)),
      power: rng(),
      phase: rng() * 6.28,
    }),
  );

  // Banks of lit cumulus. Build each outline from intersecting ellipses,
  // then cut the lower edge into narrow horizontal streaks.
  rng = random(881);
  function cloud(x: number, y: number, size: number, rise: number, strength: number) {
    const path = new Array<number>(round(size)).fill(0);
    for (let i = 0; i < 54; i++) {
      const cx = rng() * size,
        r = (0.014 + rng() * 0.073) * size;
      const height = (0.1 + rng() * 0.7) * rise * Math.pow(sin((PI * cx) / size), 1.8);
      for (let j = max(0, floor(cx - r)); j < min(path.length, cx + r); j++) {
        path[j] = max(path[j]!, height * Math.sqrt(max(0, 1 - ((j - cx) / r) ** 2)));
      }
    }
    sky.globalAlpha = strength;
    for (let i = 0; i < path.length; i++) {
      const X = x + i,
        Y = y - i * 0.042;
      const n = round(path[i]!);
      if (!n) continue;
      const base = round(n * (0.28 + 0.1 * sin(i * 0.115) + 0.08 * cos(i * 0.31)));
      box(sky, X, Y - n, 1, n, p.clouds[1]!);
      box(sky, X, Y - base, 1, base, p.clouds[2]!);
      if (n > rise * 0.42) box(sky, X, Y - n, 1, n * 0.51, p.clouds[0]!);
      if (n > 3) box(sky, X, Y - n, 1, 1, p.clouds[2]!);
      box(sky, X, Y - 1, 1, 1 + sin(i * 0.06) * 0.65, p.lining);
    }
    for (let i = 0; i < 31; i++) {
      const dx = (rng() - 0.15) * size * 1.28;
      box(
        sky,
        x + dx,
        y - dx * 0.042 + rng() * rise * 0.31 - 2,
        1 + rng() * size * 0.23,
        1,
        rng() > 0.43 ? p.clouds[2]! : p.clouds[3]!,
      );
    }
    sky.globalAlpha = 1;
  }
  const y = phone ? 50 : 0;
  cloud(w * 0.723, horizon * 0.46 + y, w * 0.484, phone ? 25 : 40, 0.57);
  cloud(w * 0.795, horizon * 0.55 + y, w * 0.252, 23, 0.85);
  cloud(w * 0.42, horizon * 0.624 + y, w * 0.22, 20, 0.73);
  cloud(w * 0.2, horizon * 0.58 + y, w * 0.212, 12, 0.38);
  cloud(sunX - radius * 0.1, sunY + radius * 0.81, w * 0.22, 4, 0.81);
  cloud(w * 0.46, horizon * 0.735 + y * 0.51, w * 0.22, 8, 0.81);
  cloud(w * 0.02, horizon * 0.698 + y * 0.33, w * 0.41, 18, 0.76);
  cloud(w * 0.84, horizon * 0.65 + y * 0.31, w * 0.22, 12, 0.96);

  const depth = phone ? 0.61 : 1;
  // Far peaks, then the snow-capped massif. A second broken ridge casts
  // the shadow on the face of each peak.
  const peaks = [
    [0, 75],
    [0.13, 49],
    [0.29, 70],
    [0.355, 55],
    [0.425, 81],
    [0.48, 56],
    [0.545, 36],
    [0.576, 52],
    [0.617, 38],
    [0.664, 18],
    [0.74, 21],
    [0.79, 41],
    [0.819, 37],
    [0.898, 96],
    [0.95, 72],
    [1, 93],
  ];
  const hill = (pts: number[][], rough: number) =>
    ridge(
      w,
      pts.map(([x, dy]) => [x!, horizon - dy! * depth]),
      rough,
      rng,
    );
  const rear = hill(
    [
      [0, 31],
      [0.38, 56],
      [0.53, 56],
      [0.568, 70],
      [0.589, 64],
      [0.61, 76],
      [0.69, 29],
      [0.73, 42],
      [0.75, 36],
      [0.84, 88],
      [1, 46],
    ],
    1.15,
  );
  const rock = hill(peaks, 1.35);
  for (let i = 0; i < w; i++) {
    const top = rock[i]!;
    box(sky, i, rear[i]!, 1, horizon - rear[i]!, p.ridges[0]!);
    box(sky, i, top, 1, horizon - top, p.stone[0]!);
  }
  // Sample the ridge backwards from each screen pixel to keep the
  // diagonal spurs closed where the slope turns toward the valley.
  const sample = (x: number) => rock[max(0, min(w, round(x)))]!;
  for (let i = 0; i < w; i++) {
    const top = rock[i]!;
    const side = i < sunX ? -1 : 1;
    for (let j = 0; j < horizon - top; j++) {
      const height = horizon - top;
      const at = i - side * (j * 0.4 + sin(j * 0.15 + i * 0.21) * j * 0.11);
      const sharp = (sample(at - side * 3) - sample(at + side * 3)) / 6;
      const diffuse = (sample(at - side * 11) - sample(at + side * 11)) / 16;
      const variation = 0.13 * cos(at * 0.62) + 0.16 * sin(at * 0.325) + 0.07 * rng();
      const brightness = sharp * 0.38 + diffuse * 0.42 + variation - (0.97 * j) / height;
      const tone = brightness > 0.62 ? 3 : brightness > 0.23 ? 2 : brightness > -0.15 ? 1 : 0;
      box(sky, i, top + j, 1, 1, p.stone[tone]!);
    }
  }
  function forest(points: number[][], color: string, treeHeight: number) {
    const heights = hill(points, 0.74);
    for (let i = 0; i < w; i++) {
      const top = heights[i]!;
      box(sky, i, top, 1, horizon - top + 1, color);
      if (top < horizon - 2 && rng() > 0.42)
        pine(sky, i, top + 1, rng() * treeHeight * depth + 2, color, rng);
    }
  }
  forest(
    [
      [0, 62],
      [0.32, 36],
      [0.56, 26],
      [0.66, 8],
      [0.75, 12],
      [0.89, 48],
      [1, 67],
    ],
    p.ridges[1]!,
    3,
  );
  forest(
    [
      [0, 75],
      [0.23, 36],
      [0.45, 31],
      [0.64, 4],
      [0.72, 0],
      [0.838, 22],
      [1, 74],
    ],
    p.ridges[2]!,
    6,
  );
  forest(
    [
      [0, 64],
      [0.22, 42],
      [0.38, 12],
      [0.52, 2],
      [0.59, -7],
      [0.77, -9],
      [0.86, 15],
      [1, 53],
    ],
    p.ridges[3]!,
    10,
  );
  forest(
    [
      [0, 37],
      [0.1, 46],
      [0.32, 16],
      [0.435, 0],
      [0.56, -9],
      [0.86, -5],
      [1, 30],
    ],
    p.ridges[4]!,
    19,
  );
  // Reflections break into horizontal runs, finer at the far shore.
  const water = h - horizon;
  skyGradient(sky, horizon, h, p.lake, [0, 0.14, 0.38, 0.72, 1]);
  for (let j = 0; j < water; j++) {
    const k = j / water;
    const grad = sky.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, p.ridges[4]!);
    grad.addColorStop(0.36, p.ridges[3]!);
    grad.addColorStop(sunX / w, p.ridges[3]! + '00');
    grad.addColorStop(0.99, p.ridges[4]!);
    sky.fillStyle = grad;
    sky.fillRect(0, horizon + j, w, 1);
    for (let i = 0; i < w / 4; i++) {
      const x = floor(rng() * w),
        dist = abs(x - sunX);
      const lit = dist < radius * (0.36 + rng() ** 3 + 1.1 * k);
      sky.globalAlpha = (lit ? 0.96 : 0.45) * rng() * (1 - k);
      box(
        sky,
        x,
        horizon + j,
        1 + rng() * (3 + 23 * k),
        1,
        lit ? p.shine : rng() < 0.46 ? p.ridges[3]! : p.lake[1]!,
      );
    }
    sky.globalAlpha = 1;
  }
  const lights: number[] = [];
  for (let i = 0; i < 52; i++) {
    const x = round((0.43 + rng() * 0.14) * w),
      top = horizon - 1 - round(rng() * 3);
    const color = rng() < 0.64 ? '#ffab66' : '#ffe9af';
    if (hour !== 'day') {
      lights.push(x);
      box(sky, x, top, 1, 1, color);
    }
  }
  // A wooded point jutting out over the water on the left.
  for (let i = 0; i < w * 0.46; i++) {
    const top = horizon + 19 * depth + 5 * sin(i * 0.022);
    box(sky, i, top, 1, 1 + rng() * 3, p.ridges[4]!);
    if (rng() > 0.51)
      pine(sky, i, top, rng() * max(2, (0.46 - i / w) * 92 * depth) + 3, p.ridges[4]!, rng);
  }
  rng = random(117);
  const ledge = round(h * (phone ? 0.862 : 0.833));
  const personX = round(w * (phone ? 0.723 : 0.77));
  const fireX = personX - (phone ? 29 : 37);
  fire.style.left = (100 * fireX) / w + '%';
  fire.style.top = (100 * (ledge - 6)) / h + '%';
  const landColor = '#090d20';
  const land = ridge(
    w,
    [
      [0, h - 51],
      [0.16, h - 30],
      [0.33, h - 7],
      [0.43, h + 2],
      [phone ? 0.49 : 0.56, h - 14],
      [phone ? 0.56 : 0.63, ledge + 9],
      [0.71, ledge],
      [0.82, ledge],
      [1, ledge - 30],
    ],
    0.62,
    rng,
  );
  for (let i = 0; i < w; i++) {
    if (i >= fireX - 10 && i <= personX + 15) land[i] = ledge;
    else if (i > fireX - 24 && i < fireX - 10) land[i] = round(ledge + (fireX - 10 - i) * 0.55);
    const top = land[i]!;
    box(front, i, top, 1, h - top, landColor);
    if (i % 2 === 0) {
      const near = abs(i - fireX) < 27;
      const color = near ? p.grass : p.ridges[4]!;
      box(front, i, top, 1 + rng() * 8, 1 + rng() * 2, color);
      if (rng() < 0.45) box(front, i, top + 3 + rng() * 7, 1 + rng() * 5, 1, p.ridges[5]!);
      if ((i < fireX - 7 || i > personX + 8) && rng() > 0.29) {
        for (let j = 0; j < 5; j++)
          line(front, i, top, i + rng() * 7 - 3, top - rng() * 6, j % 3 === 0 ? color : landColor);
      }
    }
  }
  for (let i = 0; i < 54; i++) {
    const x = round(w * (0.827 + rng() * 0.173));
    pine(front, x, land[x] ?? ledge, (x / w - 0.82) * 410 * rng() + 8, p.ridges[5]!, rng);
  }
  for (const [pos, size] of [
    [0.012, 136],
    [0.045, 103],
    [0.091, 65],
    [0.143, 42],
    [0.22, 25],
    [0.255, 21],
    [0.852, 54],
    [0.889, 94],
    [0.918, 71],
    [0.946, 151],
    [0.983, 192],
    [1, 120],
  ] as const) {
    const x = round(w * pos);
    pine(front, x, land[x]!, size * (phone ? 0.49 : 1), landColor, rng);
  }
  const sparks = Array.from({ length: 34 }, () => ({
    x: rng() * 9 - 4,
    phase: rng(),
    speed: rng() + 0.4,
  }));
  const ripples = Array.from({ length: round(w * 0.68) }, () => ({
    x: rng() * w,
    y: rng() * water,
    phase: rng() * 6.28,
  }));
  daylight(backdrop, sunY, radius);
  return {
    sunY,
    radius,
    draw(
      scene: Brush,
      t: number,
      month: number,
      meteor?: Meteor,
      starsign?: Constellation,
      disc?: { y: number; r: number; birds: number },
    ) {
      if (disc) daylight(scene, disc.y, disc.r);
      else scene.drawImage(backdrop.canvas, 0, 0);
      for (const s of stars) {
        const brightness = 0.55 + 0.45 * sin(s.phase + t * 1.48);
        scene.globalAlpha = (0.4 + brightness * 0.6) * s.power * (s.y < h * 0.13 ? 0.28 : 1);
        box(scene, s.x, s.y, 1, 1, '#ffeddd');
        if (s.power > 0.966) {
          scene.globalAlpha *= 0.54;
          box(scene, s.x - 1, s.y, 3, 1, '#ffe3c7');
          box(scene, s.x, s.y - 2, 1, 5, '#ffecd8');
        }
      }
      scene.globalAlpha = 1;
      const flight = meteor ? t - meteor.at : Infinity;
      if (meteor && flight < 1.35 && (meteor.tapped || hour !== 'day')) {
        const streakX = meteor.x * w + 26;
        const streakY = meteor.y * h - 13;
        for (let i = 0; i < 38; i++) {
          scene.globalAlpha = sin((flight / 1.35) * PI) * (1 - i / 38) ** 2;
          box(scene, streakX - flight * 68 + i, streakY + flight * 34 - i * 0.5, 1, 1, '#fffad5');
        }
        scene.globalAlpha = 1;
      }
      for (let i = 0; i < 7; i++) {
        const x =
          w * (phone ? 0.59 + 0.16 * sin(t * 0.059) : 0.615 + 0.12 * sin(t * 0.059)) +
          i * (phone ? 5 : 6);
        const by = (disc?.birds ?? sunY) - 13 - abs(i - 3) * 3 + 3 * sin(t * 0.73 + i);
        const wing = max(1, round(1.6 + sin(t * 3.4 + i * 0.68)));
        line(scene, x - 2, by - wing, x, by, '#39243f');
        line(scene, x + 2, by - wing, x, by, '#39243f');
      }
      for (const r of ripples) {
        const x = r.x + sin(t * 1.1 + r.phase) * 3,
          y = horizon + r.y;
        scene.globalAlpha = (0.48 + 0.46 * sin(t * 2.3 + r.phase)) * (1 - r.y / water);
        box(
          scene,
          x,
          y,
          1 + (1 + sin(t * 1.3 + r.phase)) * (1 + r.y * 0.065),
          1,
          abs(x - sunX) < radius ? p.shine : p.lake[1]!,
        );
      }
      scene.globalAlpha = 1;
      shore(scene, t, finds, horizon, phone);
      skyEvent(scene, t, hour, horizon, month);
      scene.drawImage(front.canvas, 0, 0);
      souvenirs(scene, t, finds, fireX, personX, ledge, land);
      drawCamper(
        scene,
        t,
        personX,
        ledge,
        phone,
        starsign ? t - starsign.at : Infinity,
        meteor?.tapped ? flight : Infinity,
      );
      glow(scene, fireX, ledge - 5, 26 + 2 * sin(4 * t), '#ff5426', 0.36);
      box(scene, fireX - 6, ledge - 1, 13, 2, '#6f2e28');
      for (let i = 0; i < 8; i++) {
        const dx = i - 4;
        const height = round(
          (16 - abs(dx) * 2.4) * (0.82 + 0.2 * sin(i * 31 + floor(t * 9) * 0.81)),
        );
        const fx = fireX + dx;
        box(scene, fx, ledge - height, 1, height, '#ff5526');
        box(scene, fx, ledge - height * 0.69, 1, height * 0.69, '#ffae2b');
        box(scene, fx, ledge - height * 0.4, 1, height * 0.4, '#fff5a5');
      }
      for (const s of sparks) {
        const a = (s.phase + t * s.speed * 0.48) % 1;
        scene.globalAlpha = (1 - a) * 0.96;
        box(scene, fireX + s.x + sin(a * 7 + s.x) * a * 6, ledge - 5 - a * 25, 1, 1, '#ffe97b');
      }
      scene.globalAlpha = 1;
      for (const l of lights) {
        scene.globalAlpha = 0.58 + 0.38 * sin(t * 2 + l);
        box(scene, l, horizon + 1, 1, 2, '#ffe5a2');
      }
      scene.globalAlpha = 1;
      if (starsign) trace(scene, starsign, t - starsign.at, fireX, ledge - 6, phone, night);
    },
  };
}
