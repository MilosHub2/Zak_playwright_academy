import { test, expect } from "@playwright/test";

test.describe("Visual Exercise", () => {
  test("Check the visual of the page", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/contact.html");
    await expect(page).toHaveScreenshot("visual_exercise.png");
  });
});
