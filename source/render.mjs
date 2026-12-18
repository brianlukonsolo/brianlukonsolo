import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || '@playwright/test');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1328, height: 820 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve(root, 'source/gallery.html')).href);
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(image => image.decode())); });
  await page.screenshot({ path: resolve(root, 'gallery-preview.png'), fullPage: true, animations: 'disabled' });
  await page.evaluate(() => { document.body.dataset.mode = 'export'; });
  await page.setViewportSize({ width: 1000, height: 750 });
  for (const id of ['caesar', 'sobek', 'lua', 'neural', 'human', 'mcp']) {
    await page.locator('#' + id).screenshot({ path: resolve(root, 'assets/' + id + '.png'), animations: 'disabled', omitBackground: true });
    console.log(`Rendered assets/${id}.png (900 × 630)`);
  }
} finally { await browser.close(); }
