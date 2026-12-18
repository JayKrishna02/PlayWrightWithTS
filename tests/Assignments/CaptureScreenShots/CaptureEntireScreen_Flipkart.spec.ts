import { test, expect } from '@playwright/test';

test("Switch into OrangeHRM help page", async ({ browser }) => {

    const browserContext = await browser.newContext();
    const mainPage = await browserContext.newPage();

    await mainPage.goto("https://www.flipkart.com/");
    
     await mainPage.screenshot({path:"./CommonUtils/Commonfiles/flipkart_Full.jpg", fullPage:true})



})