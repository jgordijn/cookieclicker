import { test, expect } from '@playwright/test';

test.describe('Upgrade Purchase', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => localStorage.clear());
        await page.reload();
        await page.waitForSelector('#mainCookie');
    });

    test('can purchase upgrade when unlocked and affordable', async ({ page }) => {
        // Buy a cursor (15 points)
        for (let i = 0; i < 15; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="1"]');

        // Now upgrade should be visible - get points for it (100)
        for (let i = 0; i < 100; i++) {
            await page.click('#mainCookie', { force: true });
        }

        // Click upgrade
        await page.click('[data-upgrade-id="1"]');

        // Should be marked as owned
        const upgradeCard = page.locator('[data-upgrade-id="1"]');
        await expect(upgradeCard).toHaveClass(/owned/);
    });

    test('purchased upgrade increases click value', async ({ page }) => {
        // Initial click power
        const initialPower = await page.locator('#clickPower').textContent();
        expect(initialPower).toBe('+1');

        // Buy cursor and first upgrade
        for (let i = 0; i < 115; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="1"]'); // Buy cursor
        await page.click('[data-upgrade-id="1"]'); // Buy upgrade

        // Click power should be +2 now
        const newPower = await page.locator('#clickPower').textContent();
        expect(newPower).toBe('+2');
    });

    test('purchased upgrade shows owned indicator', async ({ page }) => {
        // Setup: buy cursor and upgrade
        for (let i = 0; i < 115; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="1"]');
        await page.click('[data-upgrade-id="1"]');

        // Check for owned indicator
        const upgradePrice = page.locator('[data-upgrade-id="1"] .upgrade-price');
        await expect(upgradePrice).toContainText('Owned');
    });

    test('cannot purchase same upgrade twice', async ({ page }) => {
        // Buy cursor and first upgrade
        for (let i = 0; i < 115; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="1"]');
        const pointsBefore = await page.locator('#cookieCount').textContent();
        await page.click('[data-upgrade-id="1"]');
        const pointsAfter = await page.locator('#cookieCount').textContent();

        // Try to buy again - points should not change
        await page.click('[data-upgrade-id="1"]');
        const pointsFinal = await page.locator('#cookieCount').textContent();
        expect(pointsFinal).toBe(pointsAfter);
    });
});
