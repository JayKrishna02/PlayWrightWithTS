import { test, expect } from '@playwright/test';


test("Click on current date in DatePicker", async ({ page }) => {

 



       await page.goto("https://jqueryui.com/datepicker/");

    const Frame = page.frameLocator("//iframe[contains(@src,'date')]");
    await Frame.locator("//input[@id='datepicker']").click();

    const totaldays = Frame.locator("//div[contains(@id,'date')]//table//tbody//td[@data-handler]");
    console.log("Total days in Current month=" + await totaldays.count());

const selectedDate = Frame.locator("//td//a[contains(@class,'active')]").innerText();
    const selectedMonth = Frame.locator("//span[@class='ui-datepicker-month']").textContent();
    const selectedYear = Frame.locator("//span[@class='ui-datepicker-year']").textContent();
    console.log("Current date=" + await selectedDate);
    console.log("Current Month=" + await selectedMonth);
    console.log("Current Yesr=" + await selectedYear);



    await page.waitForTimeout(6000);

})