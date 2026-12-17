import {test, expect} from 'playwright/test';


test("to verify title of the page", async ({ page }) => {

await page.goto("https://playwright.dev/");
});