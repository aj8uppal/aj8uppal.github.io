// Capture the composed practice board including its CSS paper and timer.
// Play a seeded, unranked shot through the browser's pointer events.
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
export async function captureAngle(page, dir) {
  await page.goto('https://eyeshot.app/?debug=1', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__eyeshot);
  await page.waitForTimeout(900);
  await page.evaluate(() => window.__eyeshot.startLab('angle', 4193, { mechanics: 'legacy' }));
  await page.waitForTimeout(1000);
  const { x, y, a } = await page.evaluate(() => {
    const cv = document.querySelector('#cv'),
      r = cv.getBoundingClientRect();
    const p = window.__eyeshot.__P();
    if (p.target !== 64) throw Error('Unexpected target');
    return {
      x: r.x + (r.width * p.v.x) / 1000,
      y: r.y + (r.height * p.v.y) / 1000,
      a: p.base - (p.target * Math.PI) / 180,
    };
  });
  const cdp = await page.context().newCDPSession(page);
  const move = (theta) => page.mouse.move(x + 145 * Math.cos(theta), y + 145 * Math.sin(theta));
  // Estimate in one drag, overshoot, pause to look and make smaller corrections.
  const offsets = [
    [0, 0.85],
    [13, 0.78],
    [55, -0.127],
    [73, -0.14],
    [101, 0.054],
    [125, 0.066],
    [164, 0.009],
    [187, 0.014],
    [208, 0.024],
    [239, 0.023],
  ];
  await move(a + offsets[0][1]);
  await page.mouse.down();
  await page.evaluate(() => window.prepareTake());
  for (let i = 0; i < 300; i++) {
    if (i < 239) {
      const next = offsets.findIndex(([frame]) => frame > i);
      const [start, from] = offsets[next - 1],
        [end, to] = offsets[next];
      const f = (i - start) / (end - start);
      await move(a + from + (to - from) * f * f * (3 - 2 * f));
    }
    if (i === 240) {
      await page.mouse.up();
      await page.keyboard.press('Enter');
    }
    await page.evaluate(() => window.advance());
    const shot = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 320, y: 72, width: 640, height: 360, scale: 3 },
    });
    await writeFile(
      path.join(dir, String(i).padStart(4, '0') + '.png'),
      Buffer.from(shot.data, 'base64'),
    );
    if (i % 60 === 0) console.log('eyeshot', i);
  }
  await cdp.detach();
}
