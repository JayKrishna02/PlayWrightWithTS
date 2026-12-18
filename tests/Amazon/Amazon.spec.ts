import {chromium, test} from '@playwright/test'

test("Login to Amazon dashboard", async () => {

    // const page= await ((await (await chromium.launch()).newContext())).newPage();
    const browser = await chromium.launch({headless: false, args: ['--start-maximized']});
    const browserContext = await browser.newContext({viewport: null});
    const page = await browserContext.newPage();
    // await page.setViewportSize({ width: 1920, height: 1080 });
    await page.waitForTimeout(5000)
    await page.goto("https://www.amazon.in/ap/signin?openid.return_to=https%3A%2F%2Fwww.amazon.in%2F%3Fref_%3Dnav_signin&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=inflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0");

    await page.getByRole("textbox", {name: "email"}).fill("http.krishna@gmail.com");
    await page.getByRole("button",{name:"Continue"}).click()
    await page.waitForTimeout(5000)

})