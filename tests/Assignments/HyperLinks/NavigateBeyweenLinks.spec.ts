import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import path from 'path';

test("Naigate between the links and close the browser", async ({ page }) => {

     const url = pathToFileURL(path.join(process.cwd(), 'Selenium Elements/Selenium Elements/Hyperlinks.html')).href;
       
       
       await page.goto(url);

    console.log("Total link=" + await page.locator("//a[@href and text()]").count());

    await page.getByText("My Favourite Shows").isVisible();
    await page.locator("//a[@href and text()='The Rock Says']").click();
    await page.waitForTimeout(2000);


    await page.goBack();
    await page.getByText("My Favourite Shows").isVisible();

    await page.locator("//a[@href and text()='T & J']").click();

    await page.waitForTimeout(2000);
    await page.goBack();

    await page.getByText("My Favourite Shows").isVisible();

    await page.close();


})
