import { test, expect, chromium } from '@playwright/test'

test("Handle dropdown in a page using CSS", async ({ page }) => {


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("input[name=txtUserName]").fill("Jay12Kr");
    await page.locator("input[name=txtPassword]").fill("Jay12Kr1.");
    await page.locator("input[name=Submit]").click();

    const frame = page.frameLocator("//iframe[@id='rightMenu']");
    const dropdown = frame.locator("#loc_code");
    const searchBox = frame.locator("input#loc_name");
    const searchButton = frame.locator("input[value='Search']");
    const empName = frame.locator("a[target='_self']");

    // ***************   Emp. ID *******************************
    await dropdown.selectOption("Emp. ID");
    await searchBox.fill("0020");
    await searchButton.click();
    await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');
    await expect(empName).toHaveCount(1);
    await expect(empName).toContainText("B Kumar");

    // ***************   Emp. First Name *******************************
    await dropdown.selectOption("-Select-");
    await dropdown.selectOption("Emp. First Name");
    await searchBox.fill("C");
    await searchButton.click();
    await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');
    await expect(empName).toHaveCount(1);
    await expect(empName).toContainText("C Sharma");

    // ***************   Emp. Last Name *******************************
    await dropdown.selectOption("-Select-");
    await dropdown.selectOption("Emp. Last Name");
    await searchBox.fill("Bhargav");
    await searchButton.click();
    await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');
    await expect(empName).toHaveCount(1);
    await expect(empName).toContainText("A Bhargav");



})

test.afterEach("Wait for 5 sec after every test case", async ({ page }) => {
    // await page.waitForTimeout(20000);
})