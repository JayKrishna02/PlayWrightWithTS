import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import path from 'path';

test("Count of webtable rows and columns", async ({ page }) => {

     const url = pathToFileURL(path.join(process.cwd(), 'Selenium Elements/Selenium Elements/Webtable.html')).href;
   
   
   await page.goto(url);

    console.log("Total rows= " + await page.locator("//table//tr").count()+" & columns= "+await page.locator("//tbody/tr[1]//*[text()]").count());

})