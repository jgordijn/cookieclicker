import { test, expect } from '@playwright/test';

test.describe('Upgrade Availability', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => localStorage.clear());
        await page.reload();
        await page.waitForSelector('#mainCookie');
    });

    test('upgrades are hidden before unlock condition met', async ({ page }) => {
        // First upgrade requires 1 cursor - should be hidden initially
        const upgrade1 = page.locator('[data-upgrade-id="1"]');
        await expect(upgrade1).toBeHidden();
    });

    test('upgrade appears when condition is met', async ({ page }) => {
        // Buy a cursor to unlock first upgrade
        for (let i = 0; i < 15; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="1"]');

        // First upgrade should now be visible
        const upgrade1 = page.locator('[data-upgrade-id="1"]');
        await expect(upgrade1).toBeVisible();
    });

    test('Grandma upgrade requires 1 grandma', async ({ page }) => {
        // Upgrade 3 should be hidden
        const upgrade3 = page.locator('[data-upgrade-id="3"]');
        await expect(upgrade3).toBeHidden();

        // Buy a grandma (100 points)
        for (let i = 0; i < 100; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="2"]');

        // Upgrade 3 should be visible
        await expect(upgrade3).toBeVisible();
    });
});
