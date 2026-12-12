// A real solo opening. Stay on the island through the second settlement and
// road, picking between two possible locations using the game's own markers.
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

export async function captureIsland(page, dir) {
  await page.goto('https://7tide.app/?gfx=preserve', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__hexBoardReady);
  const ui = (id) => page.getByTestId(id);
  await ui('home-play').click();
  await ui('start-solo').click();
  await ui('intro-close').click();
  const targets = (kind) => page.locator('[data-testid^="target-' + kind + ':"]');
  // The first roll sets the turn order. Ties may call for a second roll.
  for (let i = 0; i < 80 && !(await targets('v').count()); i++) {
    if (
      await ui('roll')
        .isEnabled({ timeout: 150 })
        .catch(() => false)
    )
      await ui('roll')
        .click({ timeout: 1500 })
        .catch(() => {});
    await page.waitForTimeout(280);
  }
  await targets('v').first().waitFor({ timeout: 12000 });
  await targets('v').nth(12).click();
  await ui('confirm-place').click();
  await targets('e').first().click();
  await ui('confirm-place').click();
  await targets('v').first().waitFor({ timeout: 40000 });
  await page.waitForTimeout(940);
  // Include the live HUD and placement rings, both DOM overlays.
  const session = await page.context().newCDPSession(page);
  const options = await targets('v').evaluateAll((els) =>
    els
      .map((el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return { id: el.dataset.testid, d: Math.hypot(x + width / 2 - 965, y + height / 2 - 455) };
      })
      .sort((a, b) => a.d - b.d),
  );
  const [pick, other] = options;
  console.log('choosing', pick, other);
  await page.evaluate(() => window.prepareTake());
  for (let i = 0; i < 420; i++) {
    if (i === 28) await ui(other.id).evaluate((e) => e.click());
    if (i === 95) await ui(pick.id).evaluate((e) => e.click());
    if (i === 148 || i === 282) await ui('confirm-place').evaluate((e) => e.click());
    if (i === 205)
      await targets('e')
        .last()
        .evaluate((e) => e.click());
    if (i === 335 && (await ui('roll').isVisible())) await ui('roll').evaluate((e) => e.click());
    await page.evaluate(() => window.advance());
    const shot = await session.send('Page.captureScreenshot', { format: 'jpeg', quality: 96 });
    await writeFile(
      path.join(dir, String(i).padStart(4, '0') + '.jpg'),
      Buffer.from(shot.data, 'base64'),
    );
    if (i % 60 === 0)
      console.log('island', i, await page.evaluate(() => document.body.innerText.slice(-120)));
  }
  await session.detach();
}
