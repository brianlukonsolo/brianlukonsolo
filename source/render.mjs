import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || '@playwright/test');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ids = ['caesar', 'human', 'sobek', 'neural', 'mcp', 'lua', 'legal', 'botis', 'tank'];
const requested = process.argv.slice(2);
if (requested.some(id => !ids.includes(id))) throw new Error('Unknown gallery card name');
const targets = requested.length ? ids.filter(id => requested.includes(id)) : ids;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve(root, 'source/gallery.html')).href);
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(image => image.decode())); });
  await page.screenshot({ path: resolve(root, 'gallery-preview.png'), fullPage: true, animations: 'disabled' });
  const high = await browser.newPage({ viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 900 / (1130 / 3) });
  await high.goto(pathToFileURL(resolve(root, 'source/gallery.html')).href);
  await high.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(image => image.decode())); });
  for (const id of targets) {
    await high.locator('#card-' + id).screenshot({ path: resolve(root, 'assets/gallery-' + id + '.png'), animations: 'disabled' });
    console.log(`Rendered assets/gallery-${id}.png (approximately 900px wide)`);
  }
  await high.close();
} finally { await browser.close(); }
