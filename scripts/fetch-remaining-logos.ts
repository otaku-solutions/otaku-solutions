import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const LOGOS_DIR = path.join(process.cwd(), 'public', 'integrations');

// Alternative sources for remaining logos
const LOGOS_TO_FETCH: Record<string, string> = {
  'make.svg': 'https://www.vectorlogo.zone/logos/aboraboracom_make/aboraboracom_make-icon.svg',
  'n8n.svg': 'https://upload.wikimedia.org/wikipedia/commons/1/19/N8n-logo-new.svg',
  'perplexity.svg': 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Perplexity_AI_logo.svg',
  'tally.svg': 'https://www.vectorlogo.zone/logos/tallyso/tallyso-icon.svg',
  'gohighlevel.svg': 'https://www.vectorlogo.zone/logos/gohighlevelcom/gohighlevelcom-icon.svg',
};

async function main() {
  if (!fs.existsSync(LOGOS_DIR)) {
    fs.mkdirSync(LOGOS_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });

  console.log('Fetching remaining logos...\n');

  for (const [filename, url] of Object.entries(LOGOS_TO_FETCH)) {
    const destPath = path.join(LOGOS_DIR, filename);
    console.log(`Fetching ${filename}...`);
    console.log(`  URL: ${url}`);

    try {
      const response = await context.request.get(url);
      if (response.ok()) {
        const buffer = await response.body();
        fs.writeFileSync(destPath, buffer);
        console.log(`  ✓ Saved to ${destPath}\n`);
      } else {
        console.log(`  ✗ HTTP ${response.status()}\n`);
      }
    } catch (error) {
      console.log(`  ✗ Error: ${error}\n`);
    }
  }

  await browser.close();
  console.log('Done!');
}

main().catch(console.error);
