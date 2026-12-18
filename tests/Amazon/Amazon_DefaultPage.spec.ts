import { test, expect, chromium } from '@playwright/test'

test("Login to Amazon dashboard", async ({page}) => {

    
    // await page.setViewportSize({ width: 1920, height: 1080 });
    await page.waitForTimeout(5000)
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(5000)



})