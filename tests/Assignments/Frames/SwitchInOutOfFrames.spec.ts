import { test, expect } from "@playwright/test";
import { pathToFileURL } from 'url';
import path from 'path';


test("Print number of frames & Switch to third frame", async ({ page }) => {

   const url = pathToFileURL(path.join(process.cwd(), 'Selenium Elements/Selenium Elements/Frames.html')).href;
   
   
   await page.goto(url);

    console.log("Total frames found in Main page=" + await page.locator("//frame").count());

    const thirdFrame = page.frameLocator("//frame[@src='Hyper links.html']");
    const linksInThirdFrame = thirdFrame.locator("//a");
    
    console.log("Total links found in Third Frame=" + await linksInThirdFrame.count());

    await linksInThirdFrame.nth(0).click();


    await page.waitForTimeout(6000);
})
