import {test, expect, Locator} from 'playwright/test'

test("to verify login page", async({page}) => {
await page.goto("https://app.wingify.com/#/login");
// let userInput:Locator = page.locator("#login-username");
let userInput = page.locator("xpath=//input[@id='login-username']");
await userInput.fill("KP");
let passwordInput:Locator = page.locator("xpath=//input[@id='login-password']");
await passwordInput.fill("123456");
let loginButton:Locator = page.locator("xpath=//button[@id='js-login-btn']");
await loginButton.click();

});
