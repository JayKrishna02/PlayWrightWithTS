import { test, expect } from '@playwright/test';
import { count } from 'console';
import path from 'path';


test("Print total count of Countries in a checkboxes and Click", async ({ page }) => {
    await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium Elements/Selenium Elements/Country Check box.html")

    console.log("Checkbox ccount=" + await page.locator("//input").count());

    await page.locator("//text()[contains(.,'Russia')]/following-sibling::input[1]").check();
    await page.waitForTimeout(500);
    await page.locator("//text()[contains(.,'United Kingdom')]/following-sibling::input[1]").check();
    await page.waitForTimeout(500);
    await page.locator("//text()[contains(.,'Malaysia')]/following-sibling::input[1]").check();
    await page.waitForTimeout(500);
    await page.locator("//text()[contains(.,'India')]/following-sibling::input[1]").check();

    await page.locator("//text()[contains(.,'Russia')]/following-sibling::input[1]").uncheck();
    await page.waitForTimeout(500);
    await page.locator("//text()[contains(.,'Malaysia')]/following-sibling::input[1]").uncheck();



    await page.waitForTimeout(5000);
})