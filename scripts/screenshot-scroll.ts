import { chromium } from "playwright";

async function captureWithScroll() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

  // Wait for initial load
  await page.waitForTimeout(1000);

  // Scroll through the page to trigger intersection observers
  const scrollSteps = 10;
  for (let i = 0; i < scrollSteps; i++) {
    await page.evaluate((step) => {
      window.scrollTo(0, (document.body.scrollHeight / 10) * step);
    }, i);
    await page.waitForTimeout(300);
  }

  // Scroll back to top
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);

  // Take full page screenshot
  await page.screenshot({
    path: "captures/otaku-home-scrolled.png",
    fullPage: true
  });

  console.log("Screenshot saved to captures/otaku-home-scrolled.png");

  await browser.close();
}

captureWithScroll().catch(console.error);
