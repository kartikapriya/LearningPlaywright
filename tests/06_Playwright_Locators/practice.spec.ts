import {test,expect} from 'playwright/test'

test("to verify the title of the page", async({page}) => {
await page.goto("https://katalon-demo-cura.herokuapp.com/");

await page.locator("xpath=//a[@id='btn-make-appointment']").click();
// let text1 = await page.locator("xpath=//h2[@class='text-center']").textContent();
// expect(await page.title()).toEqual("Login");
await page.locator("xpath=//input[@id='txt-username']").fill("John Doe");
await page.locator("xpath=//input[@id='txt-password']").fill("ThisIsNotAPassword");
await page.locator("xpath=//button[@id='btn-login']").click();

await page.waitForTimeout(2000);
await expect(page.locator("xpath=//h2[normalize-space()='Make Appointment']")).toBeVisible();

// expect(await page.title()).toEqual("CURA Healthcare Service");



await page.close();

});