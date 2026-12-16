import { expect, test, type Frame, type Page } from "@playwright/test";
import { matomoSetupScript } from "../../../src/components/site/matomo-track";

const HUB = "https://hub.otakusolutions.io";
const OTHER = "https://other.example";

/** Matomo trackEvent commands queued on the page (Matomo itself is off in tests). */
const events = (page: Page) =>
  page.evaluate(() => (window._paq ?? []).filter((c) => c[0] === "trackEvent"));

/** Serve a blank stub for the hub booking page, holding a frame from another origin. */
async function stubHub(page: Page) {
  await page.route(`${HUB}/**`, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><title>hub stub</title><iframe src="${OTHER}/"></iframe>`,
    })
  );
  await page.route(`${OTHER}/**`, (route) =>
    route.fulfill({ contentType: "text/html", body: "<!doctype html><title>other</title>" })
  );
}

function fromOrigin(url: string, origin: string): boolean {
  try {
    return new URL(url).origin === origin;
  } catch {
    return false;
  }
}

function frameAt(page: Page, origin: string): Frame {
  const f = page.frames().find((fr) => fromOrigin(fr.url(), origin));
  if (!f) throw new Error(`no frame from ${origin}`);
  return f;
}

async function post(frame: Frame, data: unknown) {
  await frame.evaluate((d) => window.top!.postMessage(d, "*"), data);
}

/**
 * Post a height from the hub frame and wait until the booking frame takes it. Proves the
 * listener is attached, and, since messages from one source arrive in order, that every
 * message the hub posted before it has been handled.
 */
async function sync(page: Page, hub: Frame, height: number) {
  const frame = page.locator(`iframe[src^="${HUB}"]`);
  // Re-post until it lands: before hydration the site has no listener yet
  await expect(async () => {
    await post(hub, { type: "otaku-booking-height", height });
    await expect(frame).toHaveAttribute("style", new RegExp(`height: ${height}px`), {
      timeout: 1000,
    });
  }).toPass({ timeout: 30_000 });
}

async function openBooking(page: Page, path: string) {
  await stubHub(page);
  await page.goto(path);
  await expect.poll(() => page.frames().some((f) => fromOrigin(f.url(), OTHER))).toBe(true);
  const hub = frameAt(page, HUB);
  await sync(page, hub, 1201);
  return hub;
}

test.describe("Matomo booking conversions", () => {
  test("a hub booking-done message on /book queues one Booking event", async ({ page }) => {
    const hub = await openBooking(page, "/book");
    await post(hub, { type: "otaku-booking-done", event: "free-call" });
    await expect.poll(() => events(page)).toEqual([["trackEvent", "Booking", "Booked: free-call"]]);
  });

  test("/book/partnerships records the partnerships event", async ({ page }) => {
    const hub = await openBooking(page, "/book/partnerships");
    await post(hub, { type: "otaku-booking-done", event: "partnerships" });
    await expect
      .poll(() => events(page))
      .toEqual([["trackEvent", "Booking", "Booked: partnerships"]]);
  });

  test("a duplicate booking-done message is counted once", async ({ page }) => {
    const hub = await openBooking(page, "/book");
    await post(hub, { type: "otaku-booking-done", event: "free-call" });
    await post(hub, { type: "otaku-booking-done", event: "free-call" });
    await sync(page, hub, 1202);
    expect(await events(page)).toEqual([["trackEvent", "Booking", "Booked: free-call"]]);
  });

  test("an invalid event slug queues nothing", async ({ page }) => {
    const hub = await openBooking(page, "/book");
    for (const event of ["", "Free Call", "free_call", "a".repeat(41), "<script>", 42, null]) {
      await post(hub, { type: "otaku-booking-done", event });
    }
    await post(hub, { type: "otaku-booking-done" });
    await sync(page, hub, 1203);
    expect(await events(page)).toEqual([]);
  });

  test("booking-done messages from other origins or windows are ignored", async ({ page }) => {
    const hub = await openBooking(page, "/book");
    // A frame on another origin, nested in the hub page, posting to the site
    await post(frameAt(page, OTHER), { type: "otaku-booking-done", event: "free-call" });
    // The site's own window posting to itself
    await page.evaluate(() =>
      window.postMessage({ type: "otaku-booking-done", event: "free-call" }, "*")
    );
    await sync(page, hub, 1204);
    await page.waitForTimeout(300);
    expect(await events(page)).toEqual([]);
  });

  test("the booking frame itself is ignored once it shows another origin", async ({ page }) => {
    const hub = await openBooking(page, "/book");
    // Same frame window (so the source check passes), but no longer the hub's origin
    await hub.goto(`${OTHER}/`);
    const frame = frameAt(page, OTHER);
    await post(frame, { type: "otaku-booking-done", event: "free-call" });
    await post(frame, { type: "otaku-booking-height", height: 1999 });
    await page.waitForTimeout(500);
    expect(await events(page)).toEqual([]);
    await expect(page.locator(`iframe[src^="${HUB}"]`)).not.toHaveAttribute("style", /1999px/);
  });
});

test.describe("Matomo newsletter conversion", () => {
  test("a successful sign-up queues the newsletter event", async ({ page }) => {
    await page.route("**/api/newsletter", (route) =>
      route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' })
    );
    await page.goto("/free");
    await page.getByPlaceholder("Your email").first().fill("test@example.com");
    await page.getByRole("button", { name: "Sign up" }).first().click();
    await expect(page.getByText("Check your inbox.").first()).toBeVisible();
    expect(await events(page)).toEqual([["trackEvent", "Newsletter", "Subscribed: newsletter"]]);
  });

  test("a failed sign-up queues nothing", async ({ page }) => {
    await page.route("**/api/newsletter", (route) =>
      route.fulfill({ status: 500, contentType: "application/json", body: '{"error":"server"}' })
    );
    await page.goto("/free");
    await page.getByPlaceholder("Your email").first().fill("test@example.com");
    await page.getByRole("button", { name: "Sign up" }).first().click();
    await expect(page.getByRole("alert").first()).toBeVisible();
    expect(await events(page)).toEqual([]);
  });
});

test.describe("Matomo setup snippet", () => {
  test("stays cookieless and turns on the heartbeat timer before the first page view", async ({
    page,
  }) => {
    const script = matomoSetupScript("https://matomo.test/", "7");
    await page.route("https://matomo.test/**", (route) => route.abort());
    await page.setContent("<!doctype html><title>t</title>");
    const queued = await page.evaluate((s) => {
      new Function(s)();
      return (window._paq ?? []).map((c) => c[0]);
    }, script);
    expect(queued).toEqual([
      "disableCookies",
      "enableHeartBeatTimer",
      "trackPageView",
      "enableLinkTracking",
      "setTrackerUrl",
      "setSiteId",
    ]);
    expect(script).toContain('"https://matomo.test/matomo.php"');
  });
});
