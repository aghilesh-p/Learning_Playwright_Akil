import { test, expect } from '@playwright/test';

test.describe('Login scenario for TTA Cart', () => {

    test('valid credentials', async ({ page }) => {
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('tta_secret');
        await page.locator('[data-test="login-button"]').click();
    });

    test('invalid credentials', async ({ page }) => {
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('invalid_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('invalid_password');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
        await page.locator('[data-test="error"]').click();
        await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
    });
});

test.describe('Cricbuzz login page', () => {
    test('cricbuzz login page loads', async ({ page }) => {
        await page.goto('https://www.cricbuzz.com/cricket-login');
    });

    test.skip('cricbuzz news page',async({page})=>{
        await page.goto('https://www.cricbuzz.com/cricket-news');
    });

});