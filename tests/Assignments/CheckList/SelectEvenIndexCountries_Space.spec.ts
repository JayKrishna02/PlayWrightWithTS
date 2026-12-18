import { test, expect } from '@playwright/test';
import path from 'path';


test("Select all even index countries using Control A in Checklist", async ({ page }) => {
    await page.setViewportSize({
        width: 1920,
        height: 1080
    });

    await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium Elements/Selenium Elements/Country Name.html")

    const totalCountaries = page.locator("//select/option");
    await page.keyboard.down("Control");
    await totalCountaries.nth(0).click();

    const selectedcountryNames: string[] = [];

    for (let n: number = 1; n < await totalCountaries.count(); n++) {
        if (n == await totalCountaries.count()) {
            console.log("Broken at=" + n);
            break;
        }
        await page.keyboard.press("ArrowDown");
        if (n % 2 == 0) {
            const currentCountry = await totalCountaries.nth(n).innerText();
            await page.keyboard.press("Space");
            selectedcountryNames.push(currentCountry.trim());
        }
    }

    for (const country of selectedcountryNames) {
        console.log(country);
    }
    console.log("Count=" + selectedcountryNames.length);
    await page.waitForTimeout(15000);
})