import { test, expect } from '@playwright/test';
import path from 'path';


test("Select all countries using Space in Checklist", async ({ page }) => {
    await page.setViewportSize({
        width: 1920,
        height: 1080
    });

    await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium Elements/Selenium Elements/Country Name.html")

    const totalCountaries = page.locator("//select/option");
    await page.keyboard.down("Control");
    await totalCountaries.nth(0).click();


    for (let n: number = 1; n < await totalCountaries.count(); n++) {
        await page.keyboard.press("ArrowDown");
        await page.keyboard.press("Space");
    }

    await page.waitForTimeout(15000);
})