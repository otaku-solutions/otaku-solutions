import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const LOGOS_DIR = path.join(process.cwd(), 'public', 'integrations');

async function main() {
  if (!fs.existsSync(LOGOS_DIR)) {
    fs.mkdirSync(LOGOS_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  // Try Make.com
  console.log('Extracting Make logo...');
  try {
    await page.goto('https://www.make.com/en', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(3000);

    // Look for any SVG in the header area
    const svgs = await page.$$('svg');
    console.log(`  Found ${svgs.length} SVGs on page`);

    for (let i = 0; i < Math.min(svgs.length, 5); i++) {
      const svg = svgs[i];
      const bbox = await svg.boundingBox();
      if (bbox && bbox.y < 100) { // In header area
        const content = await svg.evaluate((el) => {
          const clone = el.cloneNode(true) as SVGElement;
          if (!clone.getAttribute('xmlns')) {
            clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
          }
          return clone.outerHTML;
        });
        if (content.length > 100) { // Not a tiny icon
          fs.writeFileSync(path.join(LOGOS_DIR, 'make.svg'), content);
          console.log(`  ✓ Saved Make logo (SVG #${i})\n`);
          break;
        }
      }
    }
  } catch (e) {
    console.log(`  Error: ${e}\n`);
  }

  // Try GoHighLevel
  console.log('Extracting GoHighLevel logo...');
  try {
    await page.goto('https://www.gohighlevel.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(3000);

    // Look for logo image
    const imgs = await page.$$('img');
    console.log(`  Found ${imgs.length} images on page`);

    for (const img of imgs) {
      const src = await img.getAttribute('src');
      const alt = await img.getAttribute('alt');
      if (src && (src.toLowerCase().includes('logo') || (alt && alt.toLowerCase().includes('logo')))) {
        console.log(`  Found potential logo: ${src}`);
        const fullUrl = src.startsWith('http') ? src : new URL(src, 'https://www.gohighlevel.com').href;
        const response = await context.request.get(fullUrl);
        if (response.ok()) {
          const buffer = await response.body();
          const ext = fullUrl.includes('.svg') ? 'svg' : 'png';
          fs.writeFileSync(path.join(LOGOS_DIR, `gohighlevel.${ext}`), buffer);
          console.log(`  ✓ Saved GoHighLevel logo\n`);
          break;
        }
      }
    }
  } catch (e) {
    console.log(`  Error: ${e}\n`);
  }

  await browser.close();
  console.log('Done!');
}

main().catch(console.error);
