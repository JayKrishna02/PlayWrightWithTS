import { test, expect } from '@playwright/test';
import { count } from 'console';
import path from 'path';


test("Print total count & names of Countries in Checklist", async ({ page }) => {
    await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium Elements/Selenium Elements/Country Name.html")

    const totalCountaries = page.locator("//select/option");
    console.log("Total countries found in checklist=" + await totalCountaries.count());

    const allCountries: string[] = [];

    for (let n: number = 0; n < await totalCountaries.count(); n++) {
        allCountries.push(await totalCountaries.nth(n).innerText())
    }

    for(let coun of allCountries){
        console.log(coun);
    }

    await page.waitForTimeout(5000);
})