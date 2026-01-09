import { createPage, navigateToUrl, takeScreenshot, closeBrowser } from './browser';
import { extractColors } from './extractors/colors';
import { extractTypography } from './extractors/typography';
import { extractSpacing } from './extractors/spacing';
import { extractComponents } from './extractors/components';
import { CaptureOptions, CaptureResult, DesignAnalysis } from './types';

const DEFAULT_OPTIONS: Partial<CaptureOptions> = {
  viewport: { width: 1440, height: 900 },
  fullPage: true,
  timeout: 30000,
  screenshotFormat: 'png',
};

export async function captureDesign(options: CaptureOptions): Promise<CaptureResult> {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  // Validate URL
  let _url: URL;
  try {
    _url = new URL(opts.url);
  } catch {
    return {
      success: false,
      error: `Invalid URL: ${opts.url}`,
    };
  }

  let context;
  let page;

  try {
    // Create browser page
    const result = await createPage({ viewport: opts.viewport });
    context = result.context;
    page = result.page;

    // Navigate to URL
    await navigateToUrl(page, opts.url, {
      timeout: opts.timeout,
      waitForSelector: opts.waitForSelector,
    });

    // Get page title
    const title = await page.title();

    // Take screenshot
    const screenshotBuffer = await takeScreenshot(page, {
      fullPage: opts.fullPage,
      format: opts.screenshotFormat,
    });
    const screenshotBase64 = screenshotBuffer.toString('base64');

    // Extract design data in parallel
    const [colors, typography, spacing, components] = await Promise.all([
      extractColors(page),
      extractTypography(page),
      extractSpacing(page),
      extractComponents(page),
    ]);

    const analysis: DesignAnalysis = {
      url: opts.url,
      title,
      timestamp: new Date().toISOString(),
      viewport: opts.viewport!,
      screenshot: `data:image/${opts.screenshotFormat};base64,${screenshotBase64}`,
      colors,
      typography,
      spacing,
      components,
    };

    return {
      success: true,
      data: analysis,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return {
      success: false,
      error: `Failed to capture design: ${message}`,
    };
  } finally {
    if (context) {
      await context.close();
    }
  }
}

export async function captureMultiple(
  urls: string[],
  options?: Partial<Omit<CaptureOptions, 'url'>>
): Promise<CaptureResult[]> {
  const results: CaptureResult[] = [];

  for (const url of urls) {
    const result = await captureDesign({ ...options, url });
    results.push(result);
  }

  return results;
}

export { closeBrowser };
