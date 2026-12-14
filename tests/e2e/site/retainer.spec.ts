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
