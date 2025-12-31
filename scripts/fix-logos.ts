import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const LOGOS_DIR = path.join(process.cwd(), 'public', 'integrations');

const LOGOS_TO_FETCH: Record<string, string> = {
  // n8n - correct icon from UXWing
  'n8n.svg': 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/n8n-icon.svg',

  // Claude AI icon (separate from Anthropic)
  'claude.svg': 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Claude_AI_logo.svg',

  // ChatGPT specific logo
  'chatgpt.svg': 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',

  // Anthropic company logo (icon version)
  'anthropic.svg': 'https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg',
};

async function main() {
  if (!fs.existsSync(LOGOS_DIR)) {
    fs.mkdirSync(LOGOS_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });

  console.log('Fetching corrected logos...\n');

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
