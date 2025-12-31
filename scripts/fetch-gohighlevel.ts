import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const LOGOS_DIR = path.join(process.cwd(), 'public', 'integrations');

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });

  // Try fetching the GoHighLevel logo from ghlbuilds
  const url = 'https://ghlbuilds.com/wp-content/uploads/2025/09/GoHighLevel-Logo-w.png';
  console.log(`Fetching GoHighLevel logo from: ${url}`);

  try {
    const response = await context.request.get(url);
    if (response.ok()) {
      const buffer = await response.body();
      const destPath = path.join(LOGOS_DIR, 'gohighlevel.png');
      fs.writeFileSync(destPath, buffer);
      console.log(`✓ Saved to ${destPath}`);
    } else {
      console.log(`✗ HTTP ${response.status()}`);
    }
  } catch (error) {
    console.log(`✗ Error: ${error}`);
  }

  await browser.close();
}

main().catch(console.error);
