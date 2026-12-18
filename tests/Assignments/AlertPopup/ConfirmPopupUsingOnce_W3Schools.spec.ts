import { test, expect } from '@playwright/test';

test("Handle W3 schools Confirm popup-Ok/Cancel", async ({ page }) => {

    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");

    await page.waitForLoadState();
    //  await page.waitForTimeout(30000);

    const sideFrame = page.frameLocator("//iframe[@title='FastCMP']");
    await sideFrame.locator("//button[text()='Decline']").click();


    const mainFrame = page.frameLocator("//iframe[@id='iframeResult']");
    await expect(mainFrame.locator("//*[text()='JavaScript Confirm Box']")).toBeVisible();

    page.once("dialog", async (confirmAlert) => {
        console.log("Current popup type=" + confirmAlert.type());
        console.log("Current popup message content=" + confirmAlert.message());

        confirmAlert.dismiss();
    })

    await mainFrame.locator("//button[text()='Try it']").click();
    await expect(mainFrame.locator("//p[@id]")).toHaveText("You pressed Cancel!");


    await mainFrame.getByLabel("JavaScript Confirm Box").isVisible();


    page.once("dialog", async (confirmAlert) => {
        await confirmAlert.accept();
    })
    await mainFrame.locator("//button[text()='Try it']").click();


    await expect(mainFrame.locator("//p[@id]")).toHaveText("You pressed OK!");




})