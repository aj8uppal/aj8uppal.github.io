const { round, max, abs } = Math;
export type Brush = CanvasRenderingContext2D;
export function box(c: Brush, x: number, y: number, w: number, h: number, color: string) {
  c.fillStyle = color;
  c.fillRect(round(x), round(y), round(w), round(h));
}
export function line(
  c: Brush,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  weight = 1,
) {
  const steps = max(1, abs(x2 - x1), abs(y2 - y1));
  for (let i = 0; i <= steps; i++)
    box(c, x1 + ((x2 - x1) * i) / steps, y1 + ((y2 - y1) * i) / steps, weight, weight, color);
}
export function glow(c: Brush, x: number, y: number, r: number, color: string, opacity: number) {
  const grad = c.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, color);
  grad.addColorStop(1, color + '00');
  c.fillStyle = grad;
  c.globalAlpha = opacity;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.globalAlpha = 1;
}
