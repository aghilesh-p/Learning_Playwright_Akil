import { test, expect } from '@playwright/test'

test('Verify cricbuzz page', async ({ page }) => {
    await page.goto("https://www.cricbuzz.com");
});