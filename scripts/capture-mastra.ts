import { chromium } from "playwright";

async function captureMastra() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });

  // Capture mastra.ai homepage - scroll to integrations area
  await page.goto("https://mastra.ai", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(2000);

  // Full page screenshot
  await page.screenshot({
    path: "captures/mastra-home-full.png",
    fullPage: true
  });
  console.log("Captured mastra-home-full.png");

  // Scroll down to see integrations section
  await page.evaluate(() => window.scrollTo(0, 1500));
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: "captures/mastra-integrations-area.png",
  });
  console.log("Captured mastra-integrations-area.png");

  // Capture the integrations page specifically
  await page.goto("https://mastra.ai/integrations", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(2000);
  await page.screenshot({
    path: "captures/mastra-integrations-page.png",
    fullPage: true
  });
  console.log("Captured mastra-integrations-page.png");

  await browser.close();
}

captureMastra().catch(console.error);
