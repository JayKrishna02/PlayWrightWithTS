import { test, expect } from '@playwright/test';


test("Count of webtable rows and columns", async ({ page }) => {

    await page.goto("https://parabank.parasoft.com/parabank/services.htm");

    await page.locator("//ul[@class]//a[text()='Services']").click();
    await page.waitForLoadState();

    console.log("Total rows= " + await page.locator("//span[contains(text(),'ParaBank services')]/following-sibling::table[1]//tr").count()+" & columns= "+await page.locator("//span[contains(text(),'ParaBank services')]/following-sibling::table[1]//tr[1]/td").count());

})