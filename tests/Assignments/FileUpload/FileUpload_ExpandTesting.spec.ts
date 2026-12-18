import { test, expect } from '@playwright/test';

test("Upload a file to OrangeHRM", async ({ page }) => {

     await page.goto("https://practice.expandtesting.com/upload");
     await expect(page.getByText("File Uploader page for Automation Testing Practice")).toBeVisible();

     await page.locator("#fileInput").setInputFiles("./Selenium Elements/Selenium Elements/MouseCheck.html");
     
     await page.locator("#fileSubmit").click();
     await expect(page.locator("//h1[text()='File Uploaded!']")).toBeVisible();
     await expect(page.locator("//p[contains(text(),'MouseCheck.html')]")).toBeVisible();
     await page.waitForTimeout(10000);

})