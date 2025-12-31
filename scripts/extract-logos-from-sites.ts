import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const LOGOS_DIR = path.join(process.cwd(), 'public', 'integrations');

interface LogoSource {
  url: string;
  selector: string;
  type: 'svg' | 'img';
}

const LOGO_SOURCES: Record<string, LogoSource> = {
  'make.svg': {
    url: 'https://www.make.com',
    selector: 'header svg, .logo svg, a[href="/"] svg',
    type: 'svg',
  },
  'n8n.svg': {
    url: 'https://n8n.io',
    selector: 'header svg, .logo svg, a[href="/"] svg',
    type: 'svg',
  },
  'tally.svg': {
    url: 'https://tally.so',
    selector: 'header svg, .logo svg, nav svg',
    type: 'svg',
  },
  'gohighlevel.svg': {
    url: 'https://www.gohighlevel.com',
    selector: 'header img[src*="logo"], .logo img, nav img',
    type: 'img',
  },
};

async function main() {
  if (!fs.existsSync(LOGOS_DIR)) {
    fs.mkdirSync(LOGOS_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  console.log('Extracting logos from websites...\n');

  for (const [filename, source] of Object.entries(LOGO_SOURCES)) {
    const destPath = path.join(LOGOS_DIR, filename);
    console.log(`Extracting ${filename}...`);
    console.log(`  URL: ${source.url}`);

    try {
      await page.goto(source.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(2000);

      if (source.type === 'svg') {
        // Find SVG element
        const svgElement = await page.$(source.selector);
        if (svgElement) {
          const svgContent = await svgElement.evaluate((el) => {
            // Clone to avoid modifying the original
            const clone = el.cloneNode(true) as SVGElement;
            // Ensure it has proper xmlns
            if (!clone.getAttribute('xmlns')) {
              clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            }
            return clone.outerHTML;
          });
          fs.writeFileSync(destPath, svgContent);
          console.log(`  ✓ Saved SVG to ${destPath}\n`);
        } else {
          console.log(`  ✗ SVG not found with selector: ${source.selector}\n`);
        }
      } else {
        // Find img element and download
        const imgElement = await page.$(source.selector);
        if (imgElement) {
          const src = await imgElement.getAttribute('src');
          if (src) {
            const fullUrl = src.startsWith('http') ? src : new URL(src, source.url).href;
            console.log(`  Found image: ${fullUrl}`);
            const response = await context.request.get(fullUrl);
            if (response.ok()) {
              const buffer = await response.body();
              const ext = fullUrl.includes('.svg') ? 'svg' : fullUrl.includes('.png') ? 'png' : 'png';
              const finalPath = destPath.replace('.svg', `.${ext}`);
              fs.writeFileSync(finalPath, buffer);
              console.log(`  ✓ Saved to ${finalPath}\n`);
            }
          }
        } else {
          console.log(`  ✗ Image not found with selector: ${source.selector}\n`);
        }
      }
    } catch (error) {
      console.log(`  ✗ Error: ${error}\n`);
    }
  }

  await browser.close();
  console.log('Done!');
}

main().catch(console.error);
