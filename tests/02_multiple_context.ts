import { chromium } from "playwright";
async function multiUserTest() {
    let browser = await chromium.launch({ headless: false });
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://www.cricbuzz.com/login");
    console.log("Admin login page opened");

    let viwerContext = await browser.newContext();
    let viwerPage = await viwerContext.newPage();
    await viwerPage.goto("https://www.cricbuzz.com/login");
    console.log("Viewer login page opened");

    await adminContext.close();
    await viwerContext.close();
    await browser.close();
}
multiUserTest();