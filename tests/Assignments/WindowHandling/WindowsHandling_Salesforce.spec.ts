import { test, expect } from '@playwright/test';


test("Windows handling in salesforce", async ({ browser }) => {

    const browserContext = await browser.newContext();
    const loginPage = await browserContext.newPage();

    await loginPage.goto("https://test.salesforce.com/");
    console.log("main page=" + await loginPage.title());

    const frame = await loginPage.frameLocator("//iframe[@title='Marketing']");


    let [childPage] = await Promise.all(
        [
            browserContext.waitForEvent("page"),
            await frame.getByRole("link", { name: "Start for free" }).click()
        ]
    )
    console.log("Curent page=" + await childPage.title());

    let [childPage_Child1] = await Promise.all(
        [
            browserContext.waitForEvent("page"),
            await childPage.getByRole("link", { name: "Trailblazer account" }).click()
        ]
    )

    console.log("3=" + await childPage_Child1.title());

    await childPage_Child1.locator("//a[@aria-label='Sign up for free']").click();
    await expect(childPage_Child1.getByText("Log in using an existing account.")).toBeVisible();

    await childPage.close();

    await childPage_Child1.close();

    await loginPage.waitForTimeout(5000);


})