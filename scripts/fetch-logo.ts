import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const LOGOS_DIR = path.join(process.cwd(), 'public', 'integrations');

// Known brand pages with logos
const BRAND_SOURCES: Record<string, { url: string; selectors: string[] }> = {
  airtable: {
    url: 'https://www.airtable.com/newsroom',
    selectors: ['img[alt*="Airtable"]', 'svg[aria-label*="Airtable"]', '.logo img', 'header img'],
  },
  make: {
    url: 'https://www.make.com/en/press',
    selectors: ['img[alt*="Make"]', 'img[alt*="logo"]', '.logo img', 'header img'],
  },
  n8n: {
    url: 'https://n8n.io',
    selectors: ['img[alt*="n8n"]', 'svg.logo', '.logo img', 'header svg'],
  },
  tally: {
    url: 'https://tally.so',
    selectors: ['img[alt*="Tally"]', 'svg[aria-label*="Tally"]', '.logo', 'header svg'],
  },
  gohighlevel: {
    url: 'https://www.gohighlevel.com',
    selectors: ['img[alt*="HighLevel"]', 'img[alt*="GoHighLevel"]', '.logo img', 'header img'],
  },
  anthropic: {
    url: 'https://www.anthropic.com',
    selectors: ['img[alt*="Anthropic"]', 'svg[aria-label*="Anthropic"]', '.logo', 'header svg'],
  },
  chatgpt: {
    url: 'https://chat.openai.com',
    selectors: ['img[alt*="ChatGPT"]', 'img[alt*="OpenAI"]', 'svg.logo', 'header svg'],
  },
  gemini: {
    url: 'https://gemini.google.com',
    selectors: ['img[alt*="Gemini"]', 'svg[aria-label*="Gemini"]', '.logo'],
  },
  openai: {
    url: 'https://openai.com',
    selectors: ['img[alt*="OpenAI"]', 'svg[aria-label*="OpenAI"]', '.logo', 'header svg'],
  },
  supabase: {
    url: 'https://supabase.com/brand-assets',
    selectors: ['img[alt*="Supabase"]', 'svg.logo', '.logo img'],
  },
  mastra: {
    url: 'https://mastra.ai',
    selectors: ['img[alt*="Mastra"]', 'svg.logo', '.logo', 'header svg'],
  },
  perplexity: {
    url: 'https://www.perplexity.ai',
    selectors: ['img[alt*="Perplexity"]', 'svg.logo', '.logo', 'header svg'],
  },
  slack: {
    url: 'https://slack.com/media-kit',
    selectors: ['img[alt*="Slack"]', 'svg[aria-label*="Slack"]', '.logo img'],
  },
  discord: {
    url: 'https://discord.com/branding',
    selectors: ['img[alt*="Discord"]', 'svg[aria-label*="Discord"]', '.logo img'],
  },
};

async function fetchLogo(name: string) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const source = BRAND_SOURCES[name.toLowerCase()];
  if (!source) {
    console.log(`No source defined for ${name}`);
    await browser.close();
    return null;
  }

  console.log(`Fetching logo for ${name} from ${source.url}...`);

  try {
    await page.goto(source.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Try each selector
    for (const selector of source.selectors) {
      try {
        const element = await page.$(selector);
        if (element) {
          const tagName = await element.evaluate((el) => el.tagName.toLowerCase());

          if (tagName === 'img') {
            const src = await element.getAttribute('src');
            if (src) {
              console.log(`  Found img: ${src}`);
              // Download the image
              const response = await page.request.get(src.startsWith('http') ? src : new URL(src, source.url).href);
              const buffer = await response.body();
              const ext = src.includes('.svg') ? 'svg' : src.includes('.png') ? 'png' : 'png';
              const filePath = path.join(LOGOS_DIR, `${name.toLowerCase()}.${ext}`);
              fs.writeFileSync(filePath, buffer);
              console.log(`  Saved to ${filePath}`);
              await browser.close();
              return filePath;
            }
          } else if (tagName === 'svg') {
            const svgContent = await element.evaluate((el) => el.outerHTML);
            const filePath = path.join(LOGOS_DIR, `${name.toLowerCase()}.svg`);
            fs.writeFileSync(filePath, svgContent);
            console.log(`  Saved SVG to ${filePath}`);
            await browser.close();
            return filePath;
          }
        }
      } catch (e) {
        // Try next selector
      }
    }

    console.log(`  Could not find logo for ${name}`);
  } catch (e) {
    console.log(`  Error fetching ${name}: ${e}`);
  }

  await browser.close();
  return null;
}

async function main() {
  const name = process.argv[2];

  if (!name) {
    console.log('Usage: npx tsx scripts/fetch-logo.ts <platform-name>');
    console.log('Available platforms:', Object.keys(BRAND_SOURCES).join(', '));
    return;
  }

  await fetchLogo(name);
}

main().catch(console.error);
