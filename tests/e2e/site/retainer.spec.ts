import { expect, test } from "@playwright/test";

test.describe("/retainer same-day response", () => {
  test("names Client Desk and email, not a private channel", async ({ page }) => {
    await page.goto("/retainer");
    const body = page.locator("body");
    await expect(body).not.toContainText(/private channel/i);
    await expect(body).not.toContainText("your-private-channel");
    await expect(page.getByText("CLIENT DESK + EMAIL").first()).toBeAttached();
    await expect(page.getByText("Through your Client Desk and email.").first()).toBeAttached();
    await expect(page.getByText("YOUR CLIENT DESK").first()).toBeAttached();
    await expect(
      page
        .getByText("Sent before 10pm your time on a business day, the reply lands that day.")
        .first()
    ).toBeAttached();
  });
});

test.describe("/retainer price line", () => {
  test("shows the starting price beside the first call to action", async ({ page }) => {
    await page.goto("/retainer");
    const hero = page.locator("section").first();
    const price = hero.getByText("From $1,500 a month, set on the free call", { exact: true });
    await expect(price).toBeVisible();
    await expect(hero.getByRole("link", { name: "Book a free call →" })).toBeVisible();
  });
});
