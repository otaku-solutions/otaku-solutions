import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const CAPTURES_DIR = path.join(process.cwd(), 'captures', 'interactions');

async function captureInteractions(url: string) {
  // Ensure directory exists
  if (!fs.existsSync(CAPTURES_DIR)) {
    fs.mkdirSync(CAPTURES_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: CAPTURES_DIR, size: { width: 1440, height: 900 } },
  });
  const page = await context.newPage();

  const interactions: {
    element: string;
    action: string;
    result: string;
    screenshot?: string;
  }[] = [];

  console.log(`\nNavigating to ${url}...\n`);
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);

  // Take initial screenshot
  await page.screenshot({ path: path.join(CAPTURES_DIR, '00-initial.png'), fullPage: false });
  console.log('Captured: Initial state');

  // 1. Find and document all interactive elements
  console.log('\n=== DISCOVERING INTERACTIVE ELEMENTS ===\n');

  const buttons = await page.locator('button, [role="button"], a.btn, a.button, input[type="submit"]').all();
  console.log(`Found ${buttons.length} buttons`);

  const links = await page.locator('a[href]').all();
  console.log(`Found ${links.length} links`);

  const navItems = await page.locator('nav a, header a').all();
  console.log(`Found ${navItems.length} navigation items`);

  // 2. Test hover states on buttons
  console.log('\n=== TESTING HOVER STATES ===\n');

  const mainButtons = await page.locator('button, a[class*="btn"], a[class*="button"]').all();

  for (let i = 0; i < Math.min(mainButtons.length, 5); i++) {
    const btn = mainButtons[i];
    try {
      const text = await btn.textContent();
      const isVisible = await btn.isVisible();

      if (!isVisible || !text?.trim()) continue;

      // Get styles before hover
      const beforeStyles = await btn.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          background: styles.backgroundColor,
          color: styles.color,
          transform: styles.transform,
          boxShadow: styles.boxShadow,
          border: styles.border,
        };
      });

      // Hover
      await btn.hover();
      await page.waitForTimeout(500);

      // Get styles after hover
      const afterStyles = await btn.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          background: styles.backgroundColor,
          color: styles.color,
          transform: styles.transform,
          boxShadow: styles.boxShadow,
          border: styles.border,
        };
      });

      // Screenshot the hover state
      const screenshotName = `hover-btn-${i}.png`;
      await page.screenshot({ path: path.join(CAPTURES_DIR, screenshotName) });

      // Document changes
      const changes: string[] = [];
      if (beforeStyles.background !== afterStyles.background) {
        changes.push(`background: ${beforeStyles.background} → ${afterStyles.background}`);
      }
      if (beforeStyles.color !== afterStyles.color) {
        changes.push(`color: ${beforeStyles.color} → ${afterStyles.color}`);
      }
      if (beforeStyles.transform !== afterStyles.transform) {
        changes.push(`transform: ${beforeStyles.transform} → ${afterStyles.transform}`);
      }
      if (beforeStyles.boxShadow !== afterStyles.boxShadow) {
        changes.push(`boxShadow changed`);
      }

      console.log(`Button: "${text?.trim().slice(0, 30)}"`);
      if (changes.length > 0) {
        console.log(`  Hover effects: ${changes.join(', ')}`);
      } else {
        console.log(`  No visible hover changes detected`);
      }

      interactions.push({
        element: `button: ${text?.trim().slice(0, 30)}`,
        action: 'hover',
        result: changes.length > 0 ? changes.join(', ') : 'no visible changes',
        screenshot: screenshotName,
      });

      // Move mouse away
      await page.mouse.move(0, 0);
      await page.waitForTimeout(300);
    } catch (e) {
      // Skip elements that can't be interacted with
    }
  }

  // 3. Test navigation dropdowns
  console.log('\n=== TESTING NAVIGATION ===\n');

  const navButtons = await page.locator('nav button, header button, [class*="nav"] button').all();

  for (let i = 0; i < Math.min(navButtons.length, 5); i++) {
    const navBtn = navButtons[i];
    try {
      const text = await navBtn.textContent();
      const isVisible = await navBtn.isVisible();

      if (!isVisible || !text?.trim()) continue;

      await navBtn.hover();
      await page.waitForTimeout(500);

      // Check if dropdown appeared
      const dropdownVisible = await page.locator('[class*="dropdown"], [class*="menu"], [role="menu"]').first().isVisible().catch(() => false);

      const screenshotName = `nav-${i}.png`;
      await page.screenshot({ path: path.join(CAPTURES_DIR, screenshotName) });

      console.log(`Nav item: "${text?.trim().slice(0, 30)}"`);
      console.log(`  Dropdown appeared: ${dropdownVisible}`);

      interactions.push({
        element: `nav: ${text?.trim().slice(0, 30)}`,
        action: 'hover',
        result: dropdownVisible ? 'dropdown menu appeared' : 'no dropdown',
        screenshot: screenshotName,
      });

      await page.mouse.move(0, 0);
      await page.waitForTimeout(300);
    } catch (e) {
      // Skip
    }
  }

  // 4. Scroll and observe animations
  console.log('\n=== TESTING SCROLL ANIMATIONS ===\n');

  const scrollPositions = [500, 1000, 2000, 3000, 5000];

  for (let i = 0; i < scrollPositions.length; i++) {
    const pos = scrollPositions[i];
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), pos);
    await page.waitForTimeout(1000);

    const screenshotName = `scroll-${pos}.png`;
    await page.screenshot({ path: path.join(CAPTURES_DIR, screenshotName) });
    console.log(`Scrolled to ${pos}px - captured ${screenshotName}`);

    interactions.push({
      element: 'page',
      action: `scroll to ${pos}px`,
      result: 'captured viewport',
      screenshot: screenshotName,
    });
  }

  // 5. Check for any modals/dialogs
  console.log('\n=== TESTING CLICK INTERACTIONS ===\n');

  // Look for CTA buttons that might open modals
  const ctaButtons = await page.locator('button:has-text("Start"), button:has-text("Get"), button:has-text("Try"), button:has-text("Sign"), a:has-text("Start"), a:has-text("Get Started")').all();

  for (let i = 0; i < Math.min(ctaButtons.length, 3); i++) {
    const cta = ctaButtons[i];
    try {
      const text = await cta.textContent();
      const isVisible = await cta.isVisible();
      const href = await cta.getAttribute('href');

      if (!isVisible || !text?.trim()) continue;

      console.log(`CTA: "${text?.trim().slice(0, 30)}"`);

      if (href && (href.startsWith('http') || href.startsWith('/'))) {
        console.log(`  Links to: ${href}`);
        interactions.push({
          element: `cta: ${text?.trim().slice(0, 30)}`,
          action: 'click (not executed)',
          result: `would navigate to: ${href}`,
        });
      } else {
        // This might open a modal - let's try clicking
        console.log(`  Attempting click...`);

        const beforeUrl = page.url();
        await cta.click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(1000);

        const afterUrl = page.url();
        const modalVisible = await page.locator('[role="dialog"], [class*="modal"], [class*="popup"]').first().isVisible().catch(() => false);

        if (beforeUrl !== afterUrl) {
          console.log(`  Navigated to: ${afterUrl}`);
          // Go back
          await page.goBack();
          await page.waitForTimeout(1000);
        } else if (modalVisible) {
          console.log(`  Modal/dialog appeared`);
          const screenshotName = `modal-${i}.png`;
          await page.screenshot({ path: path.join(CAPTURES_DIR, screenshotName) });

          // Try to close modal
          await page.keyboard.press('Escape');
          await page.waitForTimeout(500);
        } else {
          console.log(`  No visible change`);
        }

        interactions.push({
          element: `cta: ${text?.trim().slice(0, 30)}`,
          action: 'click',
          result: beforeUrl !== afterUrl ? `navigated to ${afterUrl}` : modalVisible ? 'modal appeared' : 'no visible change',
        });
      }
    } catch (e) {
      // Skip
    }
  }

  // 6. Document any animations/transitions observed
  console.log('\n=== CHECKING FOR CSS ANIMATIONS ===\n');

  const animatedElements = await page.evaluate(() => {
    const animations: string[] = [];
    document.querySelectorAll('*').forEach((el) => {
      const styles = window.getComputedStyle(el);
      if (styles.animation && styles.animation !== 'none') {
        const classes = el.className?.toString().slice(0, 50) || el.tagName;
        animations.push(`${classes}: ${styles.animationName}`);
      }
      if (styles.transition && styles.transition !== 'all 0s ease 0s' && styles.transition !== 'none') {
        const classes = el.className?.toString().slice(0, 50) || el.tagName;
        if (!animations.some(a => a.startsWith(classes))) {
          animations.push(`${classes}: transition on ${styles.transitionProperty}`);
        }
      }
    });
    return [...new Set(animations)].slice(0, 20);
  });

  console.log('Elements with animations/transitions:');
  animatedElements.forEach((anim) => console.log(`  - ${anim}`));

  // Save interaction report
  const report = {
    url,
    timestamp: new Date().toISOString(),
    interactions,
    animations: animatedElements,
  };

  fs.writeFileSync(
    path.join(CAPTURES_DIR, 'interaction-report.json'),
    JSON.stringify(report, null, 2)
  );

  console.log('\n=== DONE ===');
  console.log(`\nResults saved to: ${CAPTURES_DIR}`);

  await context.close();
  await browser.close();
}

const url = process.argv[2] || 'https://mastra.ai/';
captureInteractions(url).catch(console.error);
