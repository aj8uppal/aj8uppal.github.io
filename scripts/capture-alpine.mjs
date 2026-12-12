// Start Astro on port 4322 or supply the URL of a running site.
// Capture the actual canvas so unsupported clients see the same composition.
import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ channel: process.env.CAPTURE_CHANNEL || 'chrome' });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  for (const [name, width, height] of [
    ['dusk', 1440, 900],
    ['mobile', 390, 844],
    ['night', 1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(process.argv[2] || 'http://127.0.0.1:4322/');
    await page.waitForSelector('.instruments:visible');
    await page.click(name === 'night' ? '[data-hour="night"]' : '[data-hour="dusk"]');
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    const data = await page
      .locator('[data-lake]')
      .evaluate((c) => c.toDataURL('image/png').split(',')[1]);
    await writeFile('src/alpine/' + name + '.png', Buffer.from(data, 'base64'));
  }
} finally {
  await browser.close();
}
