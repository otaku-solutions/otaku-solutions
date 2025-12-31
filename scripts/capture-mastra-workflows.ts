import { chromium } from "playwright";

async function captureWorkflows() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });

  // Capture workflows page
  await page.goto("https://mastra.ai/workflows", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(2000);
  await page.screenshot({
    path: "captures/mastra-workflows.png",
    fullPage: true
  });
  console.log("Captured mastra-workflows.png");

  // Capture agents page
  await page.goto("https://mastra.ai/agents", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(2000);
  await page.screenshot({
    path: "captures/mastra-agents.png",
    fullPage: true
  });
  console.log("Captured mastra-agents.png");

  await browser.close();
}

captureWorkflows().catch(console.error);
