import { test, expect } from '@playwright/test';

test("Switch into OrangeHRM help page", async ({ browser }) => {

    const browserContext = await browser.newContext();
    const mainPage = await browserContext.newPage();

    await mainPage.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    const userName = "Jay12Kr";
    await mainPage.locator("input[name=txtUserName]").fill(userName);
    await mainPage.locator("input[name=txtPassword]").fill("Jay12Kr1.");
    await mainPage.locator("input[name=Submit]").screenshot({path:"./CommonUtils/Commonfiles/LoginSubmitButton.jpg" });
    await mainPage.locator("input[name=Submit]").click();

    await expect(mainPage.locator("//ul[@id='option-menu']//li[contains(text(),'Welcome')]")).toHaveText("Welcome " + userName);
    await mainPage.locator("//span[text()='Help']").hover();
     await mainPage.screenshot({path:"./CommonUtils/Commonfiles/1.jpg"})



})