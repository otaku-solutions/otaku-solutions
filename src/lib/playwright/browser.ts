import { chromium, Browser, BrowserContext, Page } from 'playwright';

let browserInstance: Browser | null = null;

export interface BrowserOptions {
  headless?: boolean;
  viewport?: { width: number; height: number };
}

const DEFAULT_VIEWPORT = { width: 1440, height: 900 };

export async function getBrowser(options: BrowserOptions = {}): Promise<Browser> {
  if (!browserInstance || !browserInstance.isConnected()) {
    browserInstance = await chromium.launch({
      headless: options.headless ?? true,
    });
  }
  return browserInstance;
}

export async function createPage(options: BrowserOptions = {}): Promise<{
  context: BrowserContext;
  page: Page;
}> {
  const browser = await getBrowser(options);
  const context = await browser.newContext({
    viewport: options.viewport ?? DEFAULT_VIEWPORT,
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });
  const page = await context.newPage();
  return { context, page };
}

export async function closeBrowser(): Promise<void> {
  if (browserInstance) {
    await browserInstance.close();
    browserInstance = null;
  }
}

export async function navigateToUrl(
  page: Page,
  url: string,
  options: { timeout?: number; waitForSelector?: string } = {}
): Promise<void> {
  const timeout = options.timeout ?? 30000;

  await page.goto(url, {
    waitUntil: 'domcontentloaded',
    timeout,
  });

  // Wait for page to be more stable
  try {
    await page.waitForLoadState('networkidle', { timeout: 10000 });
  } catch {
    // Continue if networkidle times out - page may have long-polling connections
  }

  if (options.waitForSelector) {
    await page.waitForSelector(options.waitForSelector, { timeout });
  }

  // Wait a bit for any lazy-loaded content
  await page.waitForTimeout(1000);
}

export async function takeScreenshot(
  page: Page,
  options: { fullPage?: boolean; format?: 'png' | 'jpeg' } = {}
): Promise<Buffer> {
  return await page.screenshot({
    fullPage: options.fullPage ?? true,
    type: options.format ?? 'png',
  });
}

// Cleanup on process exit
if (typeof process !== 'undefined') {
  process.on('exit', () => {
    if (browserInstance) {
      browserInstance.close().catch(() => {});
    }
  });

  process.on('SIGINT', async () => {
    await closeBrowser();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    await closeBrowser();
    process.exit(0);
  });
}
