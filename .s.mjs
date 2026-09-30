import { chromium } from "playwright";
const [out, idx, tag] = [process.argv[2], Number(process.argv[3]), process.argv[4]];
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
for (const [name, w, h] of [["desktop", 1440, 900], ["tablet", 768, 1024], ["phone", 390, 844]]) {
  for (const rm of ["no-preference", "reduce"]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: rm });
    await p.goto("http://localhost:3100/", { waitUntil: "networkidle" });
    const sec = p.locator("main section").nth(idx);
    await sec.scrollIntoViewIfNeeded();
    await p.mouse.wheel(0, 200);
    await p.waitForTimeout(2500);
    const bb = await sec.boundingBox();
    await sec.screenshot({ path: `${out}/${tag}-${name}-${rm}.png` });
    console.log(tag, name, rm, "h", Math.round(bb.height), "overflow", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
    await p.close();
  }
}
await b.close();
