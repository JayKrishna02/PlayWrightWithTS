import { test, expect, chromium } from '@playwright/test'
import { getTimeStamp } from '../../CommonUtils/common'

test("Add a employee Bhargav", async ({ page }) => {

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("input[name=txtUserName]").fill("Jay12Kr");
    await page.locator("input[name=txtPassword]").fill("Jay12Kr1.");
    await page.locator("input[name=Submit]").click();

    const frame = page.frameLocator("//iframe[@id='rightMenu']");

    await frame.locator("//input[@value='Add']").click();

    await frame.locator("//input[@id='txtEmpFirstName']").fill("A");
    await frame.locator("#txtEmpLastName").fill("Bhargav");
    await frame.locator(".savebutton").click();

})
test("Add a employee kumar", async ({ page }) => {

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("input[name=txtUserName]").fill("Jay12Kr");
    await page.locator("input[name=txtPassword]").fill("Jay12Kr1.");
    await page.locator("input[name=Submit]").click();

    const frame = page.frameLocator("//iframe[@id='rightMenu']");

    await frame.locator("//input[@value='Add']").click();

    await frame.locator("//input[@id='txtEmpFirstName']").fill("B");
    await frame.locator("#txtEmpLastName").fill("Kumar");
    await frame.locator(".savebutton").click();

})
test("Add a employee sharma", async ({ page }) => {

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("input[name=txtUserName]").fill("Jay12Kr");
    await page.locator("input[name=txtPassword]").fill("Jay12Kr1.");
    await page.locator("input[name=Submit]").click();

    const frame = page.frameLocator("//iframe[@id='rightMenu']");

    await frame.locator("//input[@value='Add']").click();

    await frame.locator("//input[@id='txtEmpFirstName']").fill("C");
    await frame.locator("#txtEmpLastName").fill("Sharma");
    await frame.locator(".savebutton").click();

})

test.afterEach("Wait for 5 sec after every test case", async ({ page }) => {
    await page.waitForTimeout(15000);
})