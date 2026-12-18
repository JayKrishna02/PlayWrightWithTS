import { test, expect } from '@playwright/test';

test("Handle Confirm popup-Ok/Cancel", async ({ page }) => {

    await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium%20Elements/Selenium%20Elements/AlertsOkCancel.html");

    await page.getByLabel("Alerts are InterFace").isVisible();


    page.on("dialog", async (confirmAlert) => {
        console.log("Current popup type=" + confirmAlert.type());
        // console.log("Current popup deafult value="+alert.defaultValue());
        console.log("Current popup message content=" + confirmAlert.message());

        await confirmAlert.dismiss();
    })

    await page.locator("//button").click();

    await expect(page.locator("//p[@id]")).toHaveText("You pressed Cancel!");

    await page.waitForTimeout(3000);


    page.on("dialog", async (confirmAlert) => {

        await confirmAlert.accept();
    })

    await page.locator("//button").click({ force: true });

    await expect(page.locator("//p[@id]")).toHaveText("You pressed OK!");

})