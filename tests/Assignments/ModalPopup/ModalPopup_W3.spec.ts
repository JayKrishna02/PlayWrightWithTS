import { test, expect } from '@playwright/test';

test("Handle modal popup", async ({ page }) => {

    await page.goto("https://www.w3schools.com/w3css/tryit.asp?filename=tryw3css_modal");
    await page.waitForLoadState();

//    try {
//      const sideFrame = page.frameLocator("//iframe[@title='FastCMP']");
//      await sideFrame.locator("//button[text()='Decline']").click();
 
//    } catch (error) {
//    }

    const mainFrame = page.frameLocator("//iframe[@id='iframeResult']");
    await expect(mainFrame.locator("//*[text()='W3.CSS Modal']")).toBeVisible();


    await mainFrame.locator("//button[text()='Open Modal']").click();
    await expect(mainFrame.locator("//div[contains(@class,'modal') and @style]")).toHaveAttribute("style", /block/);

    await expect(mainFrame.locator("(//div[contains(@class,'modal')]//p[text()])[1]")).toContainText("Some");
    await mainFrame.locator("//div[contains(@class,'modal')]//span[@class]").click();
    await expect(mainFrame.locator("//div[contains(@class,'modal') and @style]")).toHaveAttribute("style", /none/);


})