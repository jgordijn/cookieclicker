import { test, expect } from '@playwright/test';

test.describe('Cookie Clicking', () => {
    test.beforeEach(async ({ page }) => {
        // Clear localStorage before each test
        await page.goto('/');
        await page.evaluate(() => localStorage.clear());
        await page.reload();
        // Wait for game to initialize
        await page.waitForSelector('#mainCookie');
    });

    test('clicking cookie increases points', async ({ page }) => {
        // Get initial points (should be 0)
        const initialPoints = await page.locator('#cookieCount').textContent();
        expect(initialPoints).toBe('0');

        // Click the cookie (force to bypass animation)
        await page.click('#mainCookie', { force: true });

        // Points should increase
        const newPoints = await page.locator('#cookieCount').textContent();
        expect(newPoints).toBe('1');
    });

    test('multiple clicks accumulate points', async ({ page }) => {
        // Click multiple times
        for (let i = 0; i < 10; i++) {
            await page.click('#mainCookie', { force: true });
        }

        // Points should be 10
        const points = await page.locator('#cookieCount').textContent();
        expect(points).toBe('10');
    });

    test('click animation plays on click', async ({ page }) => {
        // Click the cookie
        await page.click('#mainCookie', { force: true });

        // Check for particle element
        const particle = page.locator('.click-particle').first();
        await expect(particle).toBeVisible({ timeout: 2000 });
    });

    test('floating +X number appears', async ({ page }) => {
        // Click the cookie
        await page.click('#mainCookie', { force: true });

        // Check particle shows +1
        const particle = page.locator('.click-particle').first();
        await expect(particle).toContainText('+1');
    });

    test('click power display updates', async ({ page }) => {
        // Initial click power should be +1
        const clickPower = await page.locator('#clickPower').textContent();
        expect(clickPower).toBe('+1');
    });
});
