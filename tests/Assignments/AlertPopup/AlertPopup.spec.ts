import {test,expect} from '@playwright/test';

test("Handle Alert popup-Ok", async({page})=> {

await page.goto("file:///D:/PlayWrightWithJS/PlayWright/Selenium%20Elements/Selenium%20Elements/Alert%20Message.html");

await expect(page.getByText("Alerts is an Interface")).toBeVisible();

page.on("dialog",async(alert)=>{
    console.log("Current popup type="+alert.type());
    // console.log("Current popup deafult value="+alert.defaultValue());
    console.log("Current popup message content="+alert.message());

    alert.accept();
})

await page.locator("//button").click();

})