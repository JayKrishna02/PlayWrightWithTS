import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import path from 'path';

test("Handle modal popup", async ({ page }) => {

    const url = pathToFileURL(path.join(process.cwd(), 'Selenium Elements/Selenium Elements/Model Popup.html')).href;


    await page.goto(url);
    await expect(page.getByText("Modal Example")).toBeVisible();

    await page.getByRole('button', { name: "Open Modal" }).click();

    await expect(page.getByText("Handling PopUp Message")).toBeVisible();
    const attribute = page.locator("#myModal");
    console.log("Before=" + await attribute.getAttribute("style"));

    await expect(attribute).toHaveAttribute("style", /block/);
    await page.locator("//span[@class='close']").click();
    expect(await page.locator("#myModal").getAttribute("style")).toContain("none");
    console.log("After=" + await attribute.getAttribute("style"));


})