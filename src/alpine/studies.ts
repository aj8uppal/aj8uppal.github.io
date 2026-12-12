import { box, line, glow, type Brush } from './pixels';

type Study = (t: number, x: number, y: number) => void;
const { PI, sin, cos, round, max, min } = Math;
const clamp = (v: number) => max(0, min(1, v));

// A separate little sailing study. Build the sail in horizontal strips so
// the foot stays on the boom and the leech spills wind as the gust passes.
function sailing(c: Brush, hint: HTMLElement): Study {
  c.scale(3, 3);
  const backdrop = document.createElement('canvas');
  backdrop.width = 320;
  backdrop.height = 180;
  const bg = backdrop.getContext('2d')!;
  const gradient = bg.createLinearGradient(0, 0, 0, 180);
  ['#243564', '#c17194', '#ffbc86', '#fbd18d', '#353f77', '#121932'].forEach((v, i) =>
    gradient.addColorStop([0, 0.33, 0.52, 0.602, 0.607, 1][i]!, v),
  );
  bg.fillStyle = gradient;
  bg.fillRect(0, 0, 320, 180);
  glow(bg, 238, 70, 67, '#ffb55d', 0.7);
  for (let j = -18; j <= 18; j++) {
    const x = round(Math.sqrt(18 * 18 - j * j));
    box(bg, 238 - x, 70 + j, 2 * x + 1, 1, '#fff4c7');
  }
  for (let i = 0; i < 320; i++) {
    const ridge = 88 + 6 * sin(i * 0.07) + 4 * cos(i * 0.14) + 3 * sin(i * 0.241) + sin(i * 3);
    box(bg, i, ridge, 1, 109 - ridge, '#8e537e');
    const ledge =
      105 -
      31 * Math.exp(-i / 36) -
      36 * Math.exp((i - 320) / 33) +
      3 * sin(i * 0.08) +
      2 * sin(i * 1.63);
    box(bg, i, ledge, 1, 110 - ledge, '#352e53');
  }
  for (let i = 0; i < 84; i++)
    box(bg, (i * 137) % 320, 27 + ((i * 71) % 49), 2 + (i % 15), 1, '#ffc39744');
  // Paint the pixel rows upright, then move the rig as one piece. Tilting
  // each strip separately leaves flickering seams in the sail and hull.
  const rig = document.createElement('canvas');
  rig.width = 160 * 3;
  rig.height = 120 * 3;
  const boat = rig.getContext('2d')!;
  boat.scale(3, 3);
  boat.translate(80, 104);
  let speed = 0.56,
    drift = 0,
    last = 0;
  return (t, x) => {
    const wind = round(2 + 20 * x);
    const label = 'Wind ' + wind + ' kn · Drag to change';
    if (hint.textContent !== label) hint.textContent = label;
    // Accumulate travel so changing the wind cannot teleport the water.
    const dt = min(0.1, max(0, t - last));
    last = t;
    speed = t === 0 ? x : speed + (x - speed) * (1 - Math.exp(-dt * 7));
    drift = t === 0 ? 0 : drift + speed * dt;
    const offset = 132 + speed * 30;
    const surface = (px: number) =>
      128 + 0.86 * sin(px * 0.018 + t * 0.91) + 0.34 * sin(px * 0.029 + t * 1.43 + 1.3);
    const stern = surface(offset - 48);
    const bow = surface(offset + 48);
    c.drawImage(backdrop, 0, 0);
    for (let i = 0; i < 640; i++) {
      const y = 109 + ((i * 13) % 71),
        px = ((((i * 193.13 - (2 * t + 9 * drift) * (y - 100) * 0.12) % 330) + 330) % 330) - 6;
      box(
        c,
        px,
        y + (surface(px) - 128) * min(1, (y - 109) / 18),
        1 + (i % 6),
        1,
        Math.abs(px - 238) < 6 + 19 * sin(i * 2) ** 2 ? '#ffe6acbb' : '#b4a3d540',
      );
    }
    boat.clearRect(-80, -104, 160, 120);
    const cloth = 3 + 13 * speed;
    for (let j = 0; j < 76; j++) {
      const f = j / 75,
        billowed = cloth * sin(PI * f);
      const a = round(3 + f * (26 + 32 * speed) + billowed);
      box(boat, -a, j - 88, a, 1, j % 19 === 0 ? '#eba265' : j % 19 < 5 ? '#ffda92' : '#fff2c4');
      box(boat, -a, j - 88, 2, 1, '#d87853');
      if (j > 18)
        box(
          boat,
          6,
          j - 88,
          (j - 18) * 0.92 - billowed * 0.22,
          1,
          j % 19 === 0 ? '#ed9453' : '#ffcb87',
        );
    }
    line(boat, 0, -92, 57, -10, '#66394a');
    line(boat, 0, -92, -53, -10, '#8a4042');
    box(boat, 0, -96, 3, 92, '#3c2233');
    for (let i = 0; i < 23; i++) {
      const dy = sin(t * 4 + 5 * drift - i * 0.46) * i * 0.12 + i * 0.44 * (1 - speed);
      box(boat, -i, -95 + dy, 1, 8 - i * 0.3, '#c94234');
    }
    box(boat, -68, -11, 126, 6, '#31233e');
    box(boat, -52, -17, 24, 7, '#35223e');
    box(boat, -48, -15, 5, 3, '#ffca6a');
    for (let i = 0; i < 14; i++)
      box(boat, -62 + i, -6 + i, 121 - i * 2.55, 1, i % 6 === 0 ? '#be6441' : '#15162e');
    // The two water samples define both lift and pitch at the waterline.
    c.save();
    c.translate(offset, (stern + bow) / 2);
    c.rotate(Math.atan2(bow - stern, 96));
    c.drawImage(rig, -80, -110, 160, 120);
    c.restore();
    for (let i = 0; i < 76; i++) {
      const k = (i * 0.61 + t * 0.18 + drift * 0.52) % 1;
      const px = offset + 50 - k * (136 + 44 * speed);
      const depth = 0.8 + 3 * sin(k * PI) + 1.6 * sin(41 * i);
      c.globalAlpha = (1 - k * k) * (0.56 + 0.34 * speed);
      box(c, px, surface(px) + depth, 3, 1, '#ffdcbc9c');
    }
    c.globalAlpha = 1;
  };
}

// Each mote has a home on the ribbon. Bend its path around the pointer
// and pull it back into the flock as the pointer moves away.
function flock(c: Brush, hint: HTMLElement): Study {
  hint.textContent = 'Drag through the flock';
  const points = Array.from({ length: 3000 }, (_, i) => ({
    theta: i * 2.399963,
    spread: ((i * 73) % 101) / 101,
    offset: ((i * 139) % 97) / 97,
  }));
  const colors = ['#926cff', '#c296ff', '#fcadf6', '#8cdcff', '#fff7f4'];
  return (t, x, y) => {
    box(c, 0, 0, 960, 540, '#080923');
    glow(c, 480, 245, 460, '#591796', 0.4);
    const u = x * 960,
      v = y * 540;
    glow(c, u, v, 95, '#9568ff', 0.28);
    c.globalCompositeOperation = 'lighter';
    for (const { theta, spread, offset } of points) {
      const a = theta + t * 0.31;
      const r = 28 + spread ** 3 * 95;
      const px = 480 + 336 * sin(a) + r * cos(a * 3.5 + t);
      const py =
        254 +
        124 * sin(2 * a + t * 0.28) +
        r * sin(theta * 4.35 + t * 0.54) +
        38 * cos(3 * a + t * 0.29);
      const dx = px - u,
        dy = py - v;
      const force = 14500 / (2400 + dx * dx + dy * dy);
      const xx = px + force * (0.52 * dx - 0.55 * dy),
        yy = py + force * (0.52 * dy + 0.55 * dx);
      c.globalAlpha = 0.26 + 0.56 * (1 - spread);
      c.fillStyle = colors[Math.floor(offset * 5)]!;
      c.fillRect(xx, yy, 2.4, 2.4);
      c.globalAlpha = 0.15;
      c.fillRect(xx - 2, yy - 2, 6, 6);
      c.globalAlpha = 0.22;
      for (let i = 1; i < 6; i++)
        c.fillRect(xx - i * 2 * cos(a), yy - i * 1.4 * cos(2 * a + t * 0.28), 1.7, 1.7);
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    c.strokeStyle = '#fff4eeaa';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(u, v, 13, 0, 2 * PI);
    c.stroke();
  };
}

export function playStudy(panel: HTMLElement, reduced: MediaQueryList, close: () => void) {
  const controller = new AbortController();
  const { signal } = controller;
  const canvas = panel.querySelector('canvas')!;
  const c = canvas.getContext('2d')!;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const hint = panel.querySelector<HTMLElement>('.study-hint')!;
  const judge = panel.querySelector<HTMLButtonElement>('.judge');
  const eyeshot = !!judge;
  let goal = 64,
    angle = 108,
    locked = false,
    x = 0.56,
    y = 0.45;
  let frame = 0,
    last = 0;
  const start = performance.now();
  function estimate() {
    box(c, 0, 0, 960, 540, '#fffaf0');
    for (let i = 0; i < 960; i += 30) {
      box(c, i, 0, 1, 540, '#b2cee0');
      box(c, 0, i, 960, 1, '#b2cee0');
    }
    const arm = (n: number, color: string, width: number) => {
      const a = (n * PI) / 180;
      const X = 480 + 264 * cos(a),
        Y = 368 - 264 * sin(a);
      c.strokeStyle = c.fillStyle = color;
      c.lineWidth = width;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(480, 368);
      c.lineTo(X, Y);
      c.stroke();
      c.beginPath();
      c.arc(X, Y, width * 1.7, 0, PI * 2);
      c.fill();
    };
    arm(0, '#17263d', 7);
    if (locked) arm(goal, '#24796a', 6);
    arm(angle, '#e15741', 8);
    c.fillStyle = '#17263d';
    c.font = 'bold 42px system-ui';
    c.fillText('Find ' + goal + '°', 48, 72);
    c.beginPath();
    c.arc(480, 368, 14, 0, 2 * PI);
    c.fill();
    hint.textContent = locked
      ? angle + '° · ' + (angle === goal ? 'Perfect!' : Math.abs(goal - angle) + '° off')
      : 'Drag the coral arm';
    judge!.textContent = locked ? 'Again' : 'Check';
  }
  const study: Study = eyeshot
    ? estimate
    : panel.id === 'study-vaelen'
      ? sailing(c, hint)
      : flock(c, hint);
  function draw(now = performance.now()) {
    study(reduced.matches ? 0 : (now - start) / 1000, x, y);
  }
  function tick(now: number) {
    if (panel.id === 'study-vaelen' || now - last > 32) {
      draw(now);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    draw();
    if (!reduced.matches && !eyeshot) frame = requestAnimationFrame(tick);
  }
  function aim(e: PointerEvent) {
    if (locked) return;
    const rect = canvas.getBoundingClientRect();
    x = clamp((e.clientX - rect.left) / rect.width);
    y = clamp((e.clientY - rect.top) / rect.height);
    if (eyeshot) angle = round((Math.atan2(max(0, 368 - y * 540), x * 960 - 480) * 180) / PI);
    if (eyeshot || reduced.matches) draw();
  }
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      canvas.setPointerCapture(e.pointerId);
      aim(e);
    },
    { signal },
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (canvas.hasPointerCapture(e.pointerId) || (!eyeshot && e.pointerType === 'mouse')) aim(e);
    },
    { signal },
  );
  if (judge) {
    hint.setAttribute('role', 'status');
    judge.addEventListener(
      'click',
      () => {
        if (locked) {
          goal = 20 + ((goal + 31) % 140);
          angle = 90;
        }
        locked = !locked;
        draw();
      },
      { signal },
    );
  }
  // Safari drops focus to the document when a pointer clicks Check.
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.target !== canvas) return;
      if (e.key === 'Enter' && judge) {
        judge.click();
        return;
      }
      if (!['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      const inc = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : -1;
      if (eyeshot && !locked) angle = min(180, max(0, angle + inc * (e.shiftKey ? 10 : 1)));
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') x = clamp(x + inc * 0.05);
      else y = clamp(y - inc * 0.05);
      draw();
    },
    { signal },
  );
  panel.querySelector('.dismiss')!.addEventListener('click', close, { signal });
  reduced.addEventListener('change', sync, { signal });
  sync();
  canvas.focus({ preventScroll: true });
  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
  };
}
