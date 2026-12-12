/* global Game, View, worldToScreen */
/** Drive a fresh dig with pointer input; do not seed progress or alter the simulation. */
export async function captureDeepvein(page, { base = 'http://127.0.0.1:8099' } = {}) {
  await page.goto(`${base}/deepvein/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => typeof Game !== 'undefined' && Game.demo);
  await page.locator('#game').click();
  await page.waitForFunction(() => Game.state === 'run' && !Game.trans);
  const aim = await page.evaluate(() => {
    const block = Game.run.blocks.reduce((best, b) =>
      b.cubes.length > best.cubes.length ? b : best,
    );
    const point = worldToScreen(block.x, block.y);
    const bounds = document.getElementById('game').getBoundingClientRect();
    return {
      x: bounds.left + (point.x / View.W) * bounds.width,
      y: bounds.top + (point.y / View.H) * bounds.height,
    };
  });
  await page.mouse.move(aim.x, aim.y);
  await page.waitForFunction(() => Game.run.cubes > 0);
  await page.waitForTimeout(350);
}
