const { test, expect } = require('@playwright/test');

test('opens example.com and shows the landing page', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example Domain/i);
    await expect(page.locator('h1')).toContainText('Example Domain');
});
