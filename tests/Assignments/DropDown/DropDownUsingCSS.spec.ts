import { test, expect, chromium } from '@playwright/test'

test("Handle dropdown in a page using CSS", async ({ page }) => {


    await page.goto("https://automationexercise.com/login");

    await page.locator("//a[contains(text(),'Signup')]").click();

    await page.getByText("New User Signup!").isVisible();

    let name: string = "Jay12Krishna";
    let emailId: string = "http.krishna+01@gmail.com";

    await page.locator("input[name=name]").fill(name);
    await page.locator("input[data-qa=signup-email]").fill(emailId);
    await page.locator("button[data-qa=signup-button]").click();

    await page.locator("input#id_gender1").check();

    expect(await page.locator("input[data-qa=name]")).toHaveValue(name);
    expect(await page.locator("input[id=email]")).toHaveValue(emailId);

    await page.locator("#password").fill("Automationqa@123");


    await page.locator("#days").selectOption("10");
    await page.locator("#months").selectOption("May");
    await page.locator("#years").selectOption("2003");

    await page.waitForTimeout(3000);

    await page.locator("#days").selectOption("20");
    await page.locator("#months").selectOption("August");
    await page.locator("#years").selectOption("2015");

    await page.waitForTimeout(3000);

    await page.locator("#days",).selectOption("30");
    await page.locator("#months").selectOption("November");
    await page.locator("#years").selectOption("2019");


})

test.afterEach("Wait for 5 sec after every test case", async ({ page }) => {
    await page.waitForTimeout(10000);
})