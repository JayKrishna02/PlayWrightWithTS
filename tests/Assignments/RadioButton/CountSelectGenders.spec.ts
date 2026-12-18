import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import path from 'path';

test("Print total count of genders and select", async ({ page }) => {
 const url = pathToFileURL(path.join(process.cwd(), 'Selenium Elements/Selenium Elements/Gender Radio  Button.html')).href;
   
   
   await page.goto(url);
    console.log("total genders=" + await page.locator("//input[@type='radio']").count());

    await page.locator("//text()[contains(.,'Male')]/preceding-sibling::input").click();
    await page.waitForTimeout(500);
    await page.locator("//text()[contains(.,'Male')]/following-sibling::input").click();

    await page.waitForTimeout(5000);


})