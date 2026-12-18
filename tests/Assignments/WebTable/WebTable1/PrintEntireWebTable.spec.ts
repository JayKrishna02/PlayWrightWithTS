import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import path from 'path';
test("Print entire webtable", async ({ page }) => {

     const url = pathToFileURL(path.join(process.cwd(), 'Selenium Elements/Selenium Elements/Webtable.html')).href;
       
       
       await page.goto(url);
    const totalRows = page.locator("//table//tr").count();


    for (let rows: number = 1; rows <= await totalRows; rows++) {
        let s: string = "";
        const totalColumns = page.locator("//tbody/tr[" + rows + "]//*[text()]").count();
        for (let columns: number = 1; columns <= await totalColumns; columns++) {
            const value = page.locator("//tbody/tr[" + rows + "]//*[text()][" + columns + "]");

            s = s + await value.innerText()+" | ";

        }
        console.log("| "+s + "\n");
    }

})