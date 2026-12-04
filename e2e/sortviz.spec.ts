import { expect, test } from '@playwright/test';

test('opens the catalogue anchor on a fresh page or after reloading', async ({ page }) => {
  const catalogue = page.getByRole('heading', { name: 'Algorithm catalogue', exact: true });
  await page.goto('./#catalogue');
  await expect(catalogue).toBeInViewport();
  await page.reload();
  await expect(catalogue).toBeInViewport();
  await catalogue.locator('..').locator('..').getByRole('link', { name: 'Visualize Bubble Sort', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Bubble Sort', level: 1 })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('opens direct links and assets under the hosting subdirectory', async ({ page }) => {
  const response = await page.goto('algorithm/bubble-sort');
  expect(response?.status()).toBe(200);
  const heading = page.getByRole('heading', { name: 'Bubble Sort', exact: true });
  await expect(heading).toBeVisible();
  expect((await page.reload())?.status()).toBe(200);
  await expect(heading).toBeVisible();
  for (const [url, name] of [
    ['comparison', /Algorithm Comparison/],
    ['glossary', /Technical Glossary/],
  ] as const) {
    expect((await page.goto(url))?.status()).toBe(200);
    await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible();
  }
  expect((await page.goto('visualize/counting-sort'))?.status()).toBe(200);
  const home = page.getByRole('link', { name: 'SortViz home' });
  await expect(home).toHaveAttribute('href', '/sortviz/');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/sortviz/icons/sortviz.svg');
  expect((await page.request.get('/sortviz/icons/sortviz.svg')).ok()).toBe(true);
});

test('shows recoverable 404s for unknown routes and inherited object keys', async ({ page }) => {
  for (const [url, title] of [
    ['missing', 'Page not found'],
    ['visualize/missing', 'Algorithm not found'],
    ['algorithm/constructor', 'Algorithm not found'],
    ['visualize/toString', 'Algorithm not found'],
  ]) {
    expect((await page.goto(url))?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
  }
  const home = page.getByRole('link', { name: 'Browse algorithms' });
  await expect(home).toHaveAttribute('href', '/sortviz/');
  await home.click();
  await expect(page).toHaveURL(/\/sortviz\/$/);
});

test('steps directly, goes back, plays to the end and replays', async ({ page }) => {
  await page.goto('visualize/bubble-sort');
  await page.getByRole('slider', { name: /Array Size/ }).press('Home');
  await page.getByRole('button', { name: /Reverse/ }).click();
  await page.getByRole('slider', { name: 'Animation Speed' }).press('Home');
  const next = page.getByRole('button', { name: 'Next step' });
  const previous = page.getByRole('button', { name: 'Previous step' });
  const progress = page.getByRole('progressbar', { name: 'Animation progress' });
  await expect(next).toBeEnabled();
  await next.click();
  await expect(progress).toHaveAttribute('aria-valuenow', '1');
  await next.click();
  await expect(progress).toHaveAttribute('aria-valuenow', '2');
  await previous.click();
  await expect(progress).toHaveAttribute('aria-valuenow', '1');
  await page.getByRole('button', { name: 'Play animation' }).click();
  const replay = page.getByRole('button', { name: 'Replay animation' });
  await expect(replay).toBeVisible();
  await expect(next).toBeDisabled();
  await replay.click();
  await expect(page.getByRole('button', { name: 'Pause animation' })).toBeVisible();
  await expect(next).toBeEnabled();
  await page.getByRole('button', { name: 'Reset animation' }).click();
  await expect(progress).toHaveCount(0);
  await expect(next).toBeEnabled();
});

test('keeps the JavaScript tab and copy usable at 320 pixels', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.addInitScript(() => {
    let attempts = 0;
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        async writeText(code: string) {
          if (!attempts++) throw new Error('Clipboard unavailable');
          document.documentElement.dataset.copiedCode = code;
        },
      },
    });
  });
  await page.goto('visualize/bubble-sort');
  await page.getByText('Implementations', { exact: true }).click();
  const language = page.getByRole('button', { name: 'JavaScript' });
  const copy = page.getByRole('button', { name: 'Copy', exact: true });
  await language.click();
  const code = page.locator('pre code');
  await expect(code).toHaveClass('language-javascript');
  const icon = language.locator('img');
  await expect.poll(() => icon.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  const a = (await language.boundingBox())!;
  const b = (await copy.boundingBox())!;
  expect(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await copy.click();
  await expect(page.getByRole('status')).toHaveText(/Could not copy/);
  await copy.click();
  await expect(page.getByRole('status')).toHaveText('Code copied.');
  expect(await page.locator('html').getAttribute('data-copied-code')).toBe(await code.textContent());
});
