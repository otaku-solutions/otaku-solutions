import * as fs from 'fs';
import * as path from 'path';
import { captureDesign, closeBrowser, DesignAnalysis } from '../src/lib/playwright';

const CAPTURES_DIR = path.join(process.cwd(), 'captures');

function ensureCapturesDir() {
  if (!fs.existsSync(CAPTURES_DIR)) {
    fs.mkdirSync(CAPTURES_DIR, { recursive: true });
  }
}

function getDomainSlug(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/\./g, '-');
  } catch {
    return 'unknown';
  }
}

function getTimestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
}

function printColorPalette(colors: DesignAnalysis['colors']) {
  console.log('\n  Colors:');
  console.log(`    Dominant: ${colors.dominant.slice(0, 5).join(', ')}`);
  console.log(`    Background: ${colors.background.slice(0, 3).join(', ')}`);
  console.log(`    Text: ${colors.text.slice(0, 3).join(', ')}`);
  console.log(`    Accent: ${colors.accent.slice(0, 3).join(', ')}`);
}

function printTypography(typography: DesignAnalysis['typography']) {
  console.log('\n  Typography:');
  console.log(`    Fonts: ${typography.fonts.slice(0, 3).map((f) => f.family).join(', ')}`);
  console.log(`    Body: ${typography.body.size} / ${typography.body.lineHeight}`);
  if (typography.headings.length > 0) {
    console.log('    Headings:');
    typography.headings.slice(0, 3).forEach((h) => {
      console.log(`      ${h.element}: ${h.size} @ ${h.weight}`);
    });
  }
}

function printSpacing(spacing: DesignAnalysis['spacing']) {
  console.log('\n  Spacing:');
  console.log(`    Scale: ${spacing.scale.slice(0, 8).map((s) => `${s}px`).join(', ')}`);
  if (spacing.gaps.length > 0) {
    console.log(`    Common gaps: ${spacing.gaps.slice(0, 3).map((g) => g.value).join(', ')}`);
  }
}

function printComponents(components: DesignAnalysis['components']) {
  console.log('\n  Components:');
  components.slice(0, 6).forEach((c) => {
    console.log(`    ${c.type}: ${c.count} found`);
  });
}

function printSummary(data: DesignAnalysis) {
  console.log('\n' + '='.repeat(60));
  console.log(`  ${data.title || 'Untitled'}`);
  console.log(`  ${data.url}`);
  console.log('='.repeat(60));

  printColorPalette(data.colors);
  printTypography(data.typography);
  printSpacing(data.spacing);
  printComponents(data.components);

  console.log('\n');
}

async function captureUrl(url: string): Promise<boolean> {
  console.log(`\nCapturing: ${url}`);

  const result = await captureDesign({ url });

  if (!result.success || !result.data) {
    console.error(`  Error: ${result.error}`);
    return false;
  }

  const data = result.data;
  const slug = getDomainSlug(url);
  const timestamp = getTimestamp();
  const baseName = `${slug}-${timestamp}`;

  // Save screenshot
  const screenshotPath = path.join(CAPTURES_DIR, `${baseName}.png`);
  const base64Data = data.screenshot.replace(/^data:image\/\w+;base64,/, '');
  fs.writeFileSync(screenshotPath, Buffer.from(base64Data, 'base64'));
  console.log(`  Screenshot saved: ${screenshotPath}`);

  // Save analysis JSON (without the base64 screenshot)
  const jsonPath = path.join(CAPTURES_DIR, `${baseName}.json`);
  const { screenshot, ...analysisWithoutScreenshot } = data;
  fs.writeFileSync(jsonPath, JSON.stringify(analysisWithoutScreenshot, null, 2));
  console.log(`  Analysis saved: ${jsonPath}`);

  // Print summary
  printSummary(data);

  return true;
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('Usage: npm run capture <url> [url2] [url3] ...');
    console.log('');
    console.log('Examples:');
    console.log('  npm run capture https://stripe.com');
    console.log('  npm run capture https://linear.app https://vercel.com');
    process.exit(1);
  }

  ensureCapturesDir();

  let successCount = 0;
  let failCount = 0;

  for (const url of args) {
    // Add https:// if no protocol specified
    const fullUrl = url.startsWith('http') ? url : `https://${url}`;

    const success = await captureUrl(fullUrl);
    if (success) {
      successCount++;
    } else {
      failCount++;
    }
  }

  // Close browser
  await closeBrowser();

  console.log('='.repeat(60));
  console.log(`Done! ${successCount} captured, ${failCount} failed`);
  console.log(`Results saved to: ${CAPTURES_DIR}`);
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
