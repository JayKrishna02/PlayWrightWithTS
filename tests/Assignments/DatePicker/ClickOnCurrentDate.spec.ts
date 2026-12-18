import { test, expect } from '@playwright/test';


test("Click on current date in DatePicker", async ({ page }) => {

    await page.goto("https://jqueryui.com/datepicker/");

    const Frame = page.frameLocator("//iframe[contains(@src,'date')]");
    await Frame.locator("//input[@id='datepicker']").click();


    
    await Frame.locator("//table//td[contains(@class,'today')]/a[contains(@class,'high')]").click();

    const currentDate=Frame.locator("//td//a[contains(@class,'high')]").textContent();
    const currentMonth=Frame.locator("//span[@class='ui-datepicker-month']").textContent();
    const currentYear=Frame.locator("//span[@class='ui-datepicker-year']").textContent();
    console.log("Current date=" + await currentDate);
    console.log("Current Month=" +await currentMonth);
    console.log("Current Yesr=" + await currentYear);
    




    await page.waitForTimeout(6000);

})