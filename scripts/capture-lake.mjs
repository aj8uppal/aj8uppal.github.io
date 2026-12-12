import { captureIsland } from './capture-island.mjs';
import { captureAngle } from './capture-angle.mjs';
import { captureEmberwilds } from './capture-emberwilds.mjs';
// Capture the rendered app once per simulation step. Avoid screen recording's
// dropped frames even when a GPU readback takes longer than a display refresh.
/* global Game, View, worldToScreen */
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { homedir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { captureDeepvein } from './capture-paydirt.mjs';
const raw = process.env.PORTFOLIO_MOTION_RAW ?? path.resolve('../data/portfolio-videos/plays');
const base = process.env.PREVIEW_BASE ?? 'http://127.0.0.1:4321';
const keys = process.argv.slice(2);
const shots = {
  emberwilds: captureEmberwilds,
  async emberdeep(page) {
    await page.goto(base + '/merovia/');
    await page.waitForFunction(() => window.__game?.state === 'title');
    await page.evaluate(() => window.__game.startRun());
    await page.waitForFunction(() => window.__game.state === 'playing');
    await page.waitForTimeout(800);
    console.log(
      'room',
      await page.evaluate(() => {
        const g = window.__game;
        const room = g.level.rooms.find((r) => r.state === 'idle' && r.type !== 'boss');
        return g.dbgGoto(room.type);
      }),
    );
    await page.mouse.move(1100, 370);
    await page.waitForTimeout(370);
    return {
      selector: '#game',
      count: 420,
      // Step in, turn towards the closest enemy, dodge across the room and re-engage.
      keys: [
        [0, 30, 'KeyW'],
        [27, 62, 'KeyA'],
        [45, 51, 'Space'],
        [57, 84, 'KeyS'],
        [68, 143, 'KeyJ'],
        [110, 142, 'KeyD'],
        [145, 177, 'KeyW'],
        [157, 163, 'Space'],
        [176, 229, 'KeyJ'],
        [190, 215, 'KeyD'],
        [221, 255, 'KeyS'],
        [235, 241, 'KeyR'],
        [246, 287, 'KeyA'],
        [277, 332, 'KeyJ'],
        [316, 345, 'KeyW'],
        [326, 330, 'Space'],
        [347, 374, 'KeyD'],
        [366, 420, 'KeyJ'],
        [392, 409, 'KeyS'],
      ],
      step: (t) => {
        if (Math.round(t * 60) % 8 !== 0) return;
        const g = window.__game;
        const me = g.player.pos;
        const e = g.enemies
          .filter((e) => e.alive && e.pos)
          .sort((a, b) => a.pos.distanceTo(me) - b.pos.distanceTo(me))[0];
        if (!e) return;
        const pos = e.pos.clone().project(g.camera);
        const x = 960 * (1 + pos.x),
          y = 540 * (1 - pos.y);
        const last = (window.cursor ??= { x: 1100, y: 370 });
        last.x += 0.65 * (x - last.x);
        last.y += 0.65 * (y - last.y);
        document
          .querySelector('#game')
          .dispatchEvent(
            new MouseEvent('mousemove', { bubbles: true, clientX: last.x, clientY: last.y }),
          );
      },
    };
  },
  async murmuration(page) {
    await page.addInitScript(() => localStorage.setItem('murmuration.style', '3'));
    await page.goto('https://aj8uppal.github.io/murmuration/', { waitUntil: 'domcontentloaded' });
    await page.locator('#intro.ready').waitFor();
    await page.locator('#btn-song').click();
    await page.waitForFunction(() => window.viz?.started && window.viz.audio.playing, null, {
      timeout: 150000,
    });
    await page.evaluate(() => {
      window.viz.audio.seek(0.55);
      window.viz.userZoomTarget = 1.15;
    });
    await page.waitForTimeout(3000);
    console.log(
      'Particles',
      await page.evaluate(() => [
        window.viz.fps,
        window.viz.renderer.describe(),
        window.viz.styleIndex,
      ]),
    );
    return { selector: '#stage', count: 420 };
  },
  async deepvein(page) {
    await captureDeepvein(page, { base });
    return {
      selector: '#game',
      count: 390,
      pixel: true,
      step: (t) => {
        const canvas = document.querySelector('#game');
        const { x: mx, y: my } = Game.input;
        const remaining = Game.run.blocks.filter((b) => b.cubes.length);
        if (!remaining.length) return;
        if (!window.drill?.block.cubes.length) {
          const distance = (b) => {
            const pt = worldToScreen(b.x, b.y);
            return Math.hypot(pt.x - mx, pt.y - my);
          };
          // Work along a row. Move the actual pointer across the intervening
          // tiles, allowing a moment to notice when a stack has cleared.
          const block = remaining.sort((a, b) => distance(a) - distance(b))[0];
          const d = distance(block);
          window.drill = { block, mx, my, start: t + 0.09, duration: 0.1 + d / 720 };
        }
        const move = window.drill;
        const end = worldToScreen(move.block.x, move.block.y);
        const f = Math.max(0, Math.min(1, (t - move.start) / move.duration));
        const amount = f * f * (3 - 2 * f);
        const x = move.mx + (end.x - move.mx) * amount;
        const y = move.my + (end.y - move.my) * amount - 3 * Math.sin(f * Math.PI);
        const r = canvas.getBoundingClientRect();
        canvas.dispatchEvent(
          new PointerEvent('pointermove', {
            bubbles: true,
            clientX: r.left + (x * r.width) / View.W,
            clientY: r.top + (y * r.height) / View.H,
            pointerType: 'mouse',
            pointerId: 1,
          }),
        );
      },
    };
  },
  async 'lantern-roads'(page) {
    const name = 'Reed' + Math.floor(Math.random() * 9000);
    await page.goto('http://127.0.0.1:4363/?test=1&name=' + name + '&autostart=1');
    await page.waitForFunction(() => window.lanternTest?.ready());
    await page.waitForTimeout(1000);
    // Cross the bridge, turn on the plaza, and walk down to the dock.
    // Use local game coordinates because the server ticks in wall time.
    return {
      selector: '#stage canvas',
      count: 420,
      pixel: true,
      live: true,
      step: () => {
        const state = window.lanternTest.state();
        let leg = window.leg ?? 0;
        if (leg === 0 && state.v >= 3.35) leg++;
        if (leg === 1 && state.u <= 13.42) leg++;
        if (leg === 2 && state.v >= 12.9) leg++;
        window.leg = leg;
        const keys = [
          ['ShiftLeft', 'KeyA', 'KeyS'],
          ['ShiftLeft', 'KeyA', 'KeyW'],
          ['ShiftLeft', 'KeyS', 'KeyA'],
          ['KeyS', 'KeyD'],
        ][leg];
        for (const key of ['ShiftLeft', 'KeyA', 'KeyS', 'KeyW', 'KeyD']) {
          const held = keys.includes(key);
          if (held !== (window.held ?? []).includes(key))
            window.dispatchEvent(
              new KeyboardEvent(held ? 'keydown' : 'keyup', {
                code: key,
                shiftKey: keys.includes('ShiftLeft'),
                bubbles: true,
              }),
            );
        }
        window.held = keys;
      },
    };
  },
};
const browser = await chromium.launch({
  channel: 'chrome',
  args: [
    '--enable-unsafe-webgpu',
    '--use-angle=metal',
    '--enable-gpu',
    '--ignore-gpu-blocklist',
    '--mute-audio',
    '--autoplay-policy=no-user-gesture-required',
  ],
});
try {
  for (const key of keys.length
    ? keys
    : ['vaelen', ...Object.keys(shots), 'eyeshot', 'seventide-island']) {
    const dir = path.join(raw, key);
    await mkdir(dir, { recursive: true });
    if (key === 'vaelen') {
      // AJ's opening camera turn, with the navigation HUD intact. Decode
      // consecutive frames at source cadence before conforming to 60 fps.
      const source = process.env.VAELEN_MOV || path.join(homedir(), 'Documents/vaelen_11_20.mov');
      execFileSync(process.env.FFMPEG || 'ffmpeg', [
        '-v',
        'error',
        '-y',
        '-ss',
        '26.65',
        '-i',
        source,
        '-an',
        '-vf',
        'scale=1920:1080:flags=lanczos',
        '-frames:v',
        '420',
        '-fps_mode',
        'passthrough',
        '-start_number',
        '0',
        '-compression_level',
        '1',
        path.join(dir, '%04d.png'),
      ]);
      continue;
    }
    const page = await browser.newPage(
      key === 'eyeshot'
        ? { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 3 }
        : { viewport: { width: 1920, height: 1080 } },
    );
    page.setDefaultTimeout(45000);
    page.on('pageerror', (e) => console.error(key, e.message));
    try {
      await page.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, opts) {
          return get.call(
            this,
            type,
            type.startsWith('webgl') ? { ...opts, preserveDrawingBuffer: true } : opts,
          );
        };
        const raf = requestAnimationFrame.bind(window);
        const cancel = cancelAnimationFrame.bind(window);
        let id = 0,
          hold = false,
          t = 0;
        const frames = new Map();
        window.requestAnimationFrame = (cb) => {
          const n = ++id;
          const f = { cb };
          frames.set(n, f);
          if (!hold)
            f.native = raf((now) => {
              if (hold) return;
              frames.delete(n);
              cb(now);
            });
          return n;
        };
        window.cancelAnimationFrame = (n) => {
          const f = frames.get(n);
          if (f?.native) cancel(f.native);
          frames.delete(n);
        };
        window.prepareTake = () => {
          hold = true;
          const start = performance.now();
          t = start;
          const epoch = Date.now();
          performance.now = () => t;
          Date.now = () => epoch + Math.floor(t - start);
          window.advance = () => {
            t += 1000 / 60;
            for (const [i, f] of [...frames]) {
              if (!frames.delete(i)) continue;
              f.cb(t);
            }
          };
        };
      });
      if (key === 'seventide-island') {
        await captureIsland(page, dir);
        continue;
      }
      if (key === 'eyeshot') {
        await captureAngle(page, dir);
        continue;
      }
      const { selector, count, pixel, step, keys: inputs = [], live } = await shots[key](page);
      if (step) await page.evaluate('window.direct=(' + step.toString() + ')');
      const size = await page.evaluate(
        ({ selector, pixel }) => {
          const src = document.querySelector(selector);
          const target = document.createElement('canvas');
          target.width = pixel ? 1920 / Math.round(1920 / src.width) : 1920;
          target.height = pixel ? 1080 / Math.round(1080 / src.height) : 1080;
          const c = target.getContext('2d', { alpha: false, willReadFrequently: true });
          c.imageSmoothingEnabled = !pixel;
          window.prepareTake();
          window.pullFrame = (n) => {
            window.direct?.(n / 60);
            window.advance();
            const w = pixel ? target.width : src.width;
            const h = pixel ? target.height : src.height;
            c.drawImage(
              src,
              (src.width - w) / 2,
              (src.height - h) / 2,
              w,
              h,
              0,
              0,
              target.width,
              target.height,
            );
            return target.toDataURL(pixel ? 'image/png' : 'image/jpeg', 0.97).split(',')[1];
          };
          return [src.width, src.height];
        },
        { selector, pixel },
      );
      console.log(key, size);
      const length = Number(process.env.FRAMES) || count;
      const start = performance.now();
      for (let i = 0; i < length; i++) {
        if (live) {
          const delay = start + (i * 1000) / 60 - performance.now();
          if (delay > 0) await new Promise((done) => setTimeout(done, delay));
        }
        for (const [press, release, key] of inputs) {
          if (i === press) await page.keyboard.down(key);
          if (i === release) await page.keyboard.up(key);
        }
        const frame = await page.evaluate((n) => window.pullFrame(n), i);
        await writeFile(
          path.join(dir, String(i).padStart(4, '0') + (pixel ? '.png' : '.jpg')),
          Buffer.from(frame, 'base64'),
        );
        if (i % 60 === 0)
          console.log(
            key,
            i,
            Math.round(performance.now() - start),
            await page.evaluate(() => {
              const s = window.lanternTest?.state();
              const g = window.__game;
              if (s) return [s.hp, s.u, s.v];
              if (g) return [g.player.pos.x, g.player.pos.z, g.player.state, g.enemies.length];
            }),
          );
      }
    } catch (err) {
      console.error(key, err);
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
