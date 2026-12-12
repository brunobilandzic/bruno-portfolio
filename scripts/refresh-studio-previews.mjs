import { randomUUID } from 'node:crypto';
import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { studio, studioPreviewSizes } from '../src/content/studio.mjs';

const root = new URL('../', import.meta.url);
const studioDirectory = process.env.POGON_STUDIO_DIR || fileURLToPath(new URL('../pogon-studio/', root));
const requireFromStudio = createRequire(resolve(studioDirectory, 'package.json'));
const desktop = { viewport: { width: 1440, height: 900 } };
const mobile = {
  viewport: { width: studioPreviewSizes.mobile.width / 2, height: studioPreviewSizes.mobile.height / 2 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
};
const clearOverlay = /^(Odbij kolačiće|Odbij analitiku)$/;
const targets = [
  { ...studio, title: studio.name, pageTitle: /Pogon Studio/i },
  ...studio.projects.map(project => ({ ...project, title: project.title.hr, pageTitle: project.title.hr })),
];

async function capture(browser, target, device) {
  const page = await browser.newPage({ ...device, locale: 'hr-HR', reducedMotion: 'reduce' });
  try {
    const response = await page.goto(target.url, { waitUntil: 'load', timeout: 20_000 });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? 'response unavailable'}`);
    if (new URL(page.url()).origin !== new URL(target.url).origin) {
      throw new Error(`Unexpected destination: ${page.url()}`);
    }
    const title = await page.title();
    if (!title.match(target.pageTitle)) throw new Error(`Unexpected page title: ${title}`);
    await page.getByRole('heading', { level: 1 }).first().waitFor({ timeout: 5_000 });
    await page.waitForFunction(() => {
      const visibleImages = [...document.images].filter(image => {
        const { top, bottom, width, height } = image.getBoundingClientRect();
        return width > 0 && height > 0 && top < innerHeight && bottom > 0;
      });
      return document.fonts.status === 'loaded' && visibleImages.every(image => image.complete && image.naturalWidth > 0);
    }, undefined, { timeout: 10_000 });

    const dismiss = page.getByRole('button', { name: clearOverlay });
    if (await dismiss.isVisible()) {
      await dismiss.click({ timeout: 5_000 });
      await dismiss.waitFor({ state: 'hidden', timeout: 5_000 });
    }
    await page.mouse.move(0, 0);
    return await page.screenshot({ animations: 'disabled', timeout: 8_000 });
  } finally {
    await page.close();
  }
}

async function savePreview(asset, image) {
  const file = new URL(`public${asset}`, root);
  const current = await readFile(file).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (current?.equals(image)) return false;

  const staged = new URL(`${file.pathname}.${randomUUID()}.tmp`, file);
  try {
    await writeFile(staged, image, { flag: 'wx' });
    await rename(staged, file);
  } finally {
    await rm(staged, { force: true });
  }
  return true;
}

async function refresh() {
  const { chromium } = requireFromStudio('@playwright/test');
  const sharp = requireFromStudio('sharp');
  const browser = await chromium.launch({
    channel: process.env.STUDIO_CHROMIUM_CHANNEL || 'chrome',
    timeout: 10_000,
  });
  try {
    for (const target of targets) {
      try {
        const screenshot = await capture(browser, target, desktop);
        const previews = [[target.cover, studioPreviewSizes.desktop.width, screenshot]];
        if (target.image) previews.push([target.image, studioPreviewSizes.compact.width, screenshot]);
        if (target.mobileCover) {
          const mobileScreenshot = await capture(browser, target, mobile);
          previews.push([target.mobileCover, studioPreviewSizes.mobile.width, mobileScreenshot]);
        }
        const files = await Promise.all(previews.map(async ([asset, width, source]) => {
          const bytes = await sharp(source).resize({ width }).webp({ quality: 86 }).toBuffer();
          return [asset, bytes];
        }));
        let updated = 0;
        for (const [asset, bytes] of files) {
          if (await savePreview(asset, bytes)) updated += 1;
        }
        const status = updated
          ? `${updated}/${files.length} previews updated`
          : `up to date (${files.length} checked)`;
        console.log(`[studio] ${target.title}: ${status}`);
      } catch (error) {
        console.error(`[studio] ${target.title}: ${error.message}`);
        process.exitCode = 1;
      }
    }
  } finally {
    await browser.close();
  }
}

try {
  await refresh();
} catch (error) {
  console.error(`[studio] ${error.message}`);
  process.exitCode = 1;
}
