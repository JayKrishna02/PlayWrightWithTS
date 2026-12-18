import { test, expect } from '@playwright/test';
import path from 'path';


test("Select all even index countries using Click in Checklist", async ({ page }) => {
    await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium Elements/Selenium Elements/Country Name.html")

    const totalCountaries = page.locator("//select/option");
    const selectedcountryNames: string[] = [];
    await page.keyboard.down("Control");

    for (let n: number = 0; n < await totalCountaries.count(); n++) {
        if (n % 2 == 0) {
            await totalCountaries.nth(n).click();
            const currentCountry = await totalCountaries.nth(n).innerText();
            selectedcountryNames.push(currentCountry.trim());
        }
    }

    for (const country of selectedcountryNames) {
        console.log(country);
    }
    console.log("Count=" + selectedcountryNames.length);

})