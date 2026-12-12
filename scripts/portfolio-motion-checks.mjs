export async function verifyMotion(browser, base, note, out) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  const requests = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (r.url().includes('/media/previews/')) requests.push(r.url());
  });
  await page.goto(base, { waitUntil: 'networkidle' });
  const waitPlaying = async (card) => {
    await card.evaluate(async (el) => {
      const video = el.querySelector('video');
      const deadline = performance.now() + 12000;
      while (el.dataset.previewState !== 'playing' || video.currentTime < 0.08) {
        if (performance.now() > deadline)
          throw new Error(
            `Preview did not play: ${el.dataset.preview}, ${video.error?.message || el.querySelector('[data-preview-feedback]').textContent}`,
          );
        await new Promise(requestAnimationFrame);
      }
    });
  };
  note(requests.length === 0, 'previews: initial page load requests no video bytes');
  for (const card of await page.locator('[data-preview]').all()) {
    const key = await card.getAttribute('data-preview');
    await card.scrollIntoViewIfNeeded();
    const height = (await card.boundingBox()).height;
    await card.locator('.wb-image-open').hover({ position: { x: 260, y: 100 } });
    await waitPlaying(card);
    const souvenir = page.locator(`[data-primary-project="${key}"] .souvenir`);
    note(await souvenir.isHidden(), `${key}: hovering leaves the campsite unchanged`);
    note(
      await card
        .locator('video')
        .evaluate(
          (v) => v.muted && v.playsInline && v.videoWidth === 1920 && v.videoHeight === 1080,
        ),
      `${key}: hover plays the silent Full HD clip inline`,
    );
    await page.mouse.move(5, 5);
    note(
      await card.evaluate(
        (el) => el.dataset.previewState === 'still' && el.querySelector('video').paused,
      ),
      `${key}: leaving restores the still`,
    );
    await card.locator('[data-preview-play]').focus();
    await page.keyboard.press('Enter');
    await waitPlaying(card);
    note(await souvenir.isVisible(), `${key}: explicit playback earns a souvenir`);
    await page.keyboard.press('Enter');
    const pausedTime = await card.locator('video').evaluate((v) => v.currentTime);
    await page.waitForTimeout(100);
    note(
      await card
        .locator('video')
        .evaluate((v, before) => v.paused && Math.abs(v.currentTime - before) < 0.02, pausedTime),
      `${key}: keyboard Play and Pause work`,
    );
    note(
      Math.abs((await card.boundingBox()).height - height) < 1 &&
        (await card.locator('a.wb-image-open').getAttribute('href')) === `/portfolio/work/${key}/`,
      `${key}: playback keeps the frame size and case link`,
    );
  }
  const firstCard = page.locator('[data-preview="vaelen"]');
  await firstCard.scrollIntoViewIfNeeded();
  await firstCard.locator('[data-preview-play]').click();
  await waitPlaying(firstCard);
  const murm = page.locator('[data-preview="murmuration"]');
  await murm.locator('[data-preview-play]').evaluate((el) => el.click());
  await waitPlaying(murm);
  note(
    await page
      .locator('video')
      .evaluateAll((videos) => videos.filter((v) => !v.paused).length === 1),
    'previews: only one clip plays at a time',
  );
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(120);
  note(
    await page
      .locator('video')
      .evaluateAll((videos) => videos.every((v) => v.paused && !v.hasAttribute('src'))),
    'previews: scrolling out of view stops playback and releases media',
  );

  const reduced = await browser.newPage({
    reducedMotion: 'reduce',
    viewport: { width: 1440, height: 1000 },
  });
  await reduced.goto(base, { waitUntil: 'networkidle' });
  const quiet = reduced.locator('[data-preview="vaelen"]');
  await quiet.scrollIntoViewIfNeeded();
  await quiet.locator('.wb-image-open').hover();
  await reduced.waitForTimeout(300);
  note(
    await quiet.locator('video').evaluate((v) => !v.hasAttribute('src')),
    'reduced motion: hovering leaves a still and makes no video request',
  );
  await quiet.locator('[data-preview-play]').click();
  await waitPlaying(quiet);
  note(
    await quiet.locator('video').evaluate((v) => !v.paused),
    'reduced motion: explicit Play still works',
  );
  await reduced.close();

  const touch = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await touch.goto(base, { waitUntil: 'networkidle' });
  const phone = touch.locator('[data-preview="vaelen"]');
  await phone.scrollIntoViewIfNeeded();
  note(
    await phone.locator('video').evaluate((v) => !v.hasAttribute('src')),
    'phone: scrolling to a card does not autoplay',
  );
  await phone.locator('[data-preview-play]').tap();
  await waitPlaying(phone);
  await phone.locator('[data-preview-play]').tap();
  note(
    await phone.locator('video').evaluate((v) => v.paused),
    'phone: tapping Play and Pause keeps playback inline',
  );
  note(
    await phone.locator('button:visible').evaluateAll((buttons) =>
      buttons.every((button) => {
        const r = button.getBoundingClientRect();
        return r.width >= 44 && r.height >= 44;
      }),
    ),
    'phone: every preview control has a 44px target',
  );
  await touch.screenshot({ path: `${out}/motion-preview-phone.png` });
  await touch.close();

  const failure = await browser.newPage();
  await failure.route('**/media/previews/vaelen.mp4', (route) => route.abort());
  await failure.goto(base, { waitUntil: 'networkidle' });
  const broken = failure.locator('[data-preview="vaelen"]');
  await broken.locator('[data-preview-play]').click();
  await broken.locator('[data-preview-feedback]').waitFor({ state: 'visible' });
  note(
    (await broken.locator('img').evaluate((img) => img.complete && img.naturalWidth > 0)) &&
      (await broken.locator('[data-preview-label]').textContent()) === 'Retry',
    'previews: a failed clip leaves the still and a visible retry',
  );
  await failure.unroute('**/media/previews/vaelen.mp4');
  await broken.locator('[data-preview-play]').click();
  await waitPlaying(broken);
  note(
    await broken.locator('[data-preview-feedback]').isHidden(),
    'previews: retry recovers after a network failure',
  );
  await failure.close();

  const noJS = await browser.newPage({ javaScriptEnabled: false });
  await noJS.goto(base, { waitUntil: 'networkidle' });
  note(
    (await noJS.locator('[data-preview-poster]').count()) === 8 &&
      (await noJS.locator('[data-preview-tools]:visible').count()) === 0 &&
      (await noJS.locator('.wb-image-open[href]').count()) === 8,
    'no JavaScript: all eight stills and case links remain available',
  );
  await noJS.close();
  note(errors.length === 0, 'previews: no browser errors', errors);
  await page.close();
}
