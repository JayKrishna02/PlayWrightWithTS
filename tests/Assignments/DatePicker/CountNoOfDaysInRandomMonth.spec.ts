import { test, expect } from '@playwright/test';


test("Click on current date in DatePicker", async ({ page }) => {
   await page.goto("https://jqueryui.com/datepicker/");

    const Frame = page.frameLocator("//iframe[contains(@src,'date')]");


    // Entering random date  04/07/2015 (Prev date) or 03/20/2028
    // const randomdate: string = "04/07/2015";
    const randomdate: string = "03/20/2028";

    await Frame.locator("//input[@id='datepicker']").click();

    await Frame.locator("//input[@id='datepicker']").fill(randomdate, { timeout: 3000 });
    // await page.waitForTimeout(500);
    await page.keyboard.press("Tab")

    await Frame.locator("//input[@id='datepicker']").click({ force: true });
    const totaldays = Frame.locator("//div[contains(@id,'date')]//table//tbody//td[@data-handler]");
    console.log("Total days in selected month=" + await totaldays.count());

    const selectedDate = Frame.locator("//td//a[contains(@class,'active')]").innerText();
    const selectedMonth = Frame.locator("//span[@class='ui-datepicker-month']").textContent();
    const selectedYear = Frame.locator("//span[@class='ui-datepicker-year']").textContent();
    console.log("Current date=" + await selectedDate);
    console.log("Current Month=" + await selectedMonth);
    console.log("Current Yesr=" + await selectedYear);


   
    await page.waitForTimeout(6000);

})