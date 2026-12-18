import { test, expect } from '@playwright/test';
import path from 'path';


test("Select all couuntries using click in Checklist", async ({ page }) => {
    await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium Elements/Selenium Elements/Country Name.html")

    const totalCountaries = page.locator("//select/option");
    await page.keyboard.down("Control");

    for (let n: number = 0; n < await totalCountaries.count(); n++) {
        await totalCountaries.nth(n).click();
    }
})