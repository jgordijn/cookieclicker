import { test, expect } from '@playwright/test';

test.describe('Autoclicker Purchase', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => localStorage.clear());
        await page.reload();
        await page.waitForSelector('#mainCookie');
    });

    test('can purchase cursor with enough points', async ({ page }) => {
        // Click to get 15 points (cursor costs 15)
        for (let i = 0; i < 15; i++) {
            await page.click('#mainCookie', { force: true });
        }

        // Click on cursor card to buy
        await page.click('[data-autoclicker-id="1"]');

        // Points should decrease
        const points = await page.locator('#cookieCount').textContent();
        expect(points).toBe('0');

        // Owned count should be 1
        const owned = await page.locator('[data-autoclicker-id="1"] .owned-count').textContent();
        expect(owned).toBe('1');
    });

    test('cannot purchase without enough points', async ({ page }) => {
        // Try to buy cursor with 0 points
        await page.click('[data-autoclicker-id="1"]');

        // Owned count should still be 0
        const owned = await page.locator('[data-autoclicker-id="1"] .owned-count').textContent();
        expect(owned).toBe('0');
    });

    test('PPS increases after purchase', async ({ page }) => {
        // Initial PPS should be 0
        const initialPPS = await page.locator('#cps').textContent();
        expect(initialPPS).toBe('0.0');

        // Get enough points for cursor
        for (let i = 0; i < 15; i++) {
            await page.click('#mainCookie', { force: true });
        }

        // Buy cursor
        await page.click('[data-autoclicker-id="1"]');

        // PPS should increase to 0.1
        const newPPS = await page.locator('#cps').textContent();
        expect(newPPS).toBe('0.1');
    });

    test('price increases after purchase', async ({ page }) => {
        // Get initial price
        const initialPrice = await page.locator('[data-autoclicker-id="1"] .price-value').textContent();
        expect(initialPrice).toBe('15');

        // Get enough points and buy
        for (let i = 0; i < 15; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="1"]');

        // Price should increase (15 * 1.15 = 17.25, floored to 17)
        const newPrice = await page.locator('[data-autoclicker-id="1"] .price-value').textContent();
        expect(newPrice).toBe('17');
    });

    test('affordable items show available styling', async ({ page }) => {
        // Get enough points
        for (let i = 0; i < 20; i++) {
            await page.click('#mainCookie', { force: true });
        }

        // Cursor should be available
        const cursorCard = page.locator('[data-autoclicker-id="1"]');
        await expect(cursorCard).toHaveClass(/available/);
    });

    test('unaffordable items show locked styling', async ({ page }) => {
        // Grandma (100 points) should be locked
        const grandmaCard = page.locator('[data-autoclicker-id="2"]');
        await expect(grandmaCard).toHaveClass(/locked/);
    });
});
