import { box, glow, type Brush } from './pixels';
import type { Hour } from './landscape';
const { sin, cos, PI } = Math;
const windowAt = (t: number, start: number, duration: number) =>
  t > start && t < start + duration ? sin((PI * (t - start)) / duration) ** 2 : 0;
// Timed against visible scene time. An idle tab never comes back mid-event.
export function skyEvent(c: Brush, t: number, phase: Hour, horizon: number, month: number) {
  const beat = t % 110,
    w = c.canvas.width,
    h = c.canvas.height,
    phone = h === 400;
  const dark = phase === 'night';
  const aurora = dark ? windowAt(beat, 8, 26) : 0;
  if (aurora) {
    c.globalCompositeOperation = 'screen';
    for (let x = 0; x < w; x += 2) {
      const u = x / w;
      const y =
        horizon *
        (0.34 + 0.083 * sin(u * 9 + t * 0.31) + 0.055 * cos(u * 15 - t * 0.16) + 0.09 * u);
      const height = 50 + 28 * sin(u * 12 + t * 0.4) + 8 * cos(x * 3.1 + t * 0.8);
      const g = c.createLinearGradient(0, y - height, 0, y + 10);
      g.addColorStop(0, '#9053ff00');
      g.addColorStop(0.38, '#9559ee7d');
      g.addColorStop(0.85, '#3fffd8c5');
      g.addColorStop(1, '#32ddb000');
      c.fillStyle = g;
      c.globalAlpha =
        aurora * (phone ? 0.23 : 0.44) * (0.86 + 0.14 * sin(x * 5.1)) * sin(u * PI) ** 2;
      c.fillRect(x, y - height, 2, height + 10);
    }
    c.globalCompositeOperation = 'source-over';
  }
  const snow = month === 11 || month < 2;
  const flies = month >= 5 && month <= 7 && (dark || phase === 'dusk');
  const amount = windowAt(beat, dark ? 59 : 12, 29);
  if (amount && snow) {
    for (let i = 1; i < 128; i++) {
      const speed = 10 + 9 * sin(i * 21) ** 2;
      const x = ((i * 0.618) % 1) * w + 8 * sin(i * 0.65 + t * 0.8) - (t % 110) * 1.4;
      const y = (i * 41 + t * speed) % h;
      c.globalAlpha = amount * (0.33 + 0.47 * cos(i) ** 2);
      box(c, (x + w) % w, y, 1, 1, '#ffffff');
    }
  }
  if (amount && flies)
    for (let i = 0; i < 29; i++) {
      const x = w * ((i * 0.618) % 1) + 10 * sin(t * 0.6 + i),
        y = horizon + sin(t * 0.9 + i) * 5 + h * 0.17 * ((i * 0.71) % 1);
      const a = amount * (0.5 + 0.5 * cos(t * 2 + i * 23));
      glow(c, x, y, 5, '#f7f36f', a * 0.5);
      c.globalAlpha = a;
      box(c, x, y, 1, 1, '#fff7aa');
    }
  c.globalAlpha = 1;
}
