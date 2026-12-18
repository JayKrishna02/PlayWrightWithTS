import { test, expect } from '@playwright/test';

test("Print entire webtable", async ({ page }) => {

    await page.goto("https://parabank.parasoft.com/parabank/services.htm");

    await page.locator("//ul[@class]//a[text()='Services']").click();
    await page.waitForLoadState();


    const totalRows = page.locator("//span[contains(text(),'ParaBank services')]/following-sibling::table[1]//tr").count();

    for (let rows: number = 1; rows <= await totalRows; rows++) {
        let s: string = "";
          const totalColumns = page.locator("//span[contains(text(),'ParaBank services')]/following-sibling::table[1]//tr[" + rows + "]/td").count();
        for (let columns: number = 1; columns <= await totalColumns; columns++) {
            const value= page.locator("//span[contains(text(),'ParaBank services')]/following-sibling::table[1]//tr[" + rows + "]/td[" + columns + "]").textContent();

            s = s + await value + " | ";

        }
        console.log("| " + s + "\n");
    }

})