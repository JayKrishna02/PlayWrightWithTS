import { test, expect } from '@playwright/test';
import path from 'path';




test("Select all countries using Control A in Checklist", async ({ page }) => {
    await page.setViewportSize({
        width: 1920,
        height: 1080
    });

    await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium Elements/Selenium Elements/Country Name.html")

    const totalCountaries = page.locator("//select/option");
    await page.keyboard.down("Control");
    await totalCountaries.nth(0).click();


    await page.keyboard.press("A");

    await page.waitForTimeout(15000);
})