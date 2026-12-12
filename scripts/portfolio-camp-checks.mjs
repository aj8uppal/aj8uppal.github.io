// Compare the artwork at the same hour and the same animation time. No timers
// or network responses are required to reveal a constellation in reduced motion.
export async function verifyCamp(browser, base, note) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const image = (canvas) => canvas.evaluate((el) => el.toDataURL());
  const scene = () => image(page.locator('[data-lake]'));
  const fire = page.locator('.stoke');
  const stars = page.locator('.souvenir:visible');
  const night = async () => {
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.locator('[data-hour=night]').tap();
  };
  await night();
  const initial = await scene();
  const names = await page.locator('[data-primary-project] h3').allTextContents();
  const signs = new Set();
  const frames = new Set();
  for (let i = 0; i < names.length; i++) {
    if (i === 0) await fire.tap();
    else await fire.press('Enter');
    signs.add(await fire.getAttribute('data-sign'));
    frames.add(await scene());
  }
  note(
    names.length === 8 &&
      names.every((name) => signs.has(name.trim())) &&
      frames.size === names.length &&
      !frames.has(initial),
    'camp: touch and keyboard reveal eight distinct project constellations',
  );
  await page.keyboard.press('Escape');
  note(
    (await scene()) === initial && (await stars.count()) === 0,
    'camp: Escape restores a still night and stoking alone earns no souvenirs',
  );
  await page.goto(new URL('/portfolio/work/vaelen/', base).href, { waitUntil: 'networkidle' });
  await night();
  note(
    (await stars.count()) === 1 && (await scene()) !== initial,
    'camp: a direct project visit changes the landscape on return',
  );
  await stars.tap();
  note(
    (await fire.getAttribute('data-sign')) === 'Vaelen' &&
      (await fire.evaluate(
        (el) => el === document.activeElement && el.getBoundingClientRect().top < innerHeight,
      )),
    'camp: the souvenir returns focus to the fire and recalls the right constellation',
  );
  for (const key of ['vaelen', 'murmuration', 'eyeshot']) {
    const card = page.locator(`[data-preview="${key}"]`);
    const canvas = card.locator('canvas');
    const button = card.locator('.try');
    await button.tap();
    const still = await image(canvas);
    await canvas.press('ArrowRight');
    note(
      (await image(canvas)) !== still &&
        (await page.locator('[data-preview] video[src]').count()) === 0,
      `${key}: arrow keys change the interactive preview without requesting a film`,
    );
    if (key === 'eyeshot') {
      await canvas.press('ArrowDown');
      for (let i = 0; i < 4; i++) {
        await canvas.press('Shift+ArrowDown');
        await canvas.press('ArrowDown');
      }
      await canvas.press('Enter');
      note(
        (await card.locator('.study-hint').textContent()) === '64° · Perfect!',
        'eyeshot: a correct estimate scores exactly',
      );
      await card.locator('.judge').tap();
      note(
        (await card.locator('.judge').textContent()) === 'Check',
        'eyeshot: a new round can begin',
      );
    }
    await page.keyboard.press('Escape');
    note(
      (await button.evaluate((el) => el === document.activeElement)) && (await canvas.isHidden()),
      `${key}: Escape closes the preview and restores focus`,
    );
  }
  await night();
  note((await stars.count()) === 3, 'camp: returning keeps each explored project only once');
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Storage blocked', 'SecurityError');
      },
    });
  });
  await night();
  const empty = (await stars.count()) === 0;
  await page.locator('[data-preview=vaelen] .try').tap();
  note(
    empty && (await stars.count()) === 1 && !errors.length,
    'camp: blocked storage still allows discoveries in the current document',
    errors.join(', '),
  );
  await page.close();
}
