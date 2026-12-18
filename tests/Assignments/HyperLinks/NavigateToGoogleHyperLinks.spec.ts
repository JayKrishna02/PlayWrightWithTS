import { test, expect } from '@playwright/test'

test("Capture all hyperlinks in google.com and navigate to them", async ({ page }) => {

    await page.goto("https://www.google.com/");
    await page.waitForLoadState();

    const allHyperLinks = page.locator("//a[@href and text()]");
    const linksCount = await allHyperLinks.count();
    console.log("total links=" + linksCount);

    const linkAddress:string[]=[];


    for (let n: number = 0; n < await  page.locator("//a[@href and text()]").count(); n++) {
        const link = await allHyperLinks.nth(n).getAttribute("href");
       if(link?.startsWith("http")){
        linkAddress.push(link);
       }
    }

    console.log("Final links="+linkAddress.length);
    for(let l of linkAddress){
       await page.goto(l, {
            waitUntil: "domcontentloaded",
            timeout: 10000
        });
    }

})