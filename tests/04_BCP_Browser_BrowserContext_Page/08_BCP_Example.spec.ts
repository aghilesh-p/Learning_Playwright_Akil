import { chromium, Browser, BrowserContext, Page } from "playwright";

async function run() {

    let browser: Browser = await chromium.launch({ headless: false });
    console.log("Browser is launched successfully", browser);

    let context: BrowserContext = await browser.newContext();
    console.log("Browser context is created successfully", context);

    let page: Page = await context.newPage();
    console.log("New page is opened successfully", page);

    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    console.log("Page is navigated successfully");
    page.pause();

    await page.close();
    await context.close();
    await browser.close();

}

run();

