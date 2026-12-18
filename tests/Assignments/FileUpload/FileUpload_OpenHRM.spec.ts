import { test, expect } from '@playwright/test';
import path from 'path';

test("Upload a file to OrangeHRM", async ({ page }) => {

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    const userName = "Jay12Kr";
    await page.locator("input[name=txtUserName]").fill(userName);
    await page.locator("input[name=txtPassword]").fill("Jay12Kr1.");
    await page.locator("input[name=Submit]").click();

    await expect(page.locator("//ul[@id='option-menu']//li[contains(text(),'Welcome')]")).toHaveText("Welcome " + userName);


    const frame = page.frameLocator("//iframe[@id='rightMenu']");
    await expect(frame.locator("//div[@class='mainHeading']//h2")).toHaveText("Employee Information");

    await page.locator("//span[text()='PIM']").hover();
    await page.locator("//span[text()='Add Employee']").click();

    await expect(frame.getByText("PIM : Add Employee")).toBeVisible({ timeout: 10000 });


    await frame.locator("//input[@id='txtEmpFirstName']").fill("Jhon");
    await frame.locator("//input[@id='txtEmpLastName']").fill("Wick");
    await frame.locator("//input[@id='txtEmpNickName']").fill("JW");

    const filePath = path.resolve("TomandJerry.JPG");

    console.log("Absolute Path:", filePath);
    await frame.locator("//input[@id='photofile']").setInputFiles("./Selenium Elements/Selenium Elements/TomandJerry.JPG")

    await page.waitForTimeout(10000);
})