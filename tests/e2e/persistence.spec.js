import { test, expect } from '@playwright/test';

test.describe('Persistence', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => localStorage.clear());
        await page.reload();
        await page.waitForSelector('#mainCookie');
    });

    test('clicking save stores game state', async ({ page }) => {
        // Earn some points
        for (let i = 0; i < 20; i++) {
            await page.click('#mainCookie', { force: true });
        }

        // Click save button
        await page.click('.btn-save');

        // Check localStorage has data
        const savedData = await page.evaluate(() => localStorage.getItem('cookieClickerSave'));
        expect(savedData).not.toBeNull();
        
        const parsed = JSON.parse(savedData);
        expect(parsed.game.points).toBe(20);
    });

    test('game loads saved state on reload', async ({ page }) => {
        // Earn and save points
        for (let i = 0; i < 50; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('.btn-save');

        // Reload page
        await page.reload();

        // Points should be restored
        const points = await page.locator('#cookieCount').textContent();
        expect(points).toBe('50');
    });

    test('autoclickers are persisted', async ({ page }) => {
        // Buy a cursor
        for (let i = 0; i < 15; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="1"]');
        await page.click('.btn-save');

        // Reload
        await page.reload();

        // Cursor should still be owned
        const owned = await page.locator('[data-autoclicker-id="1"] .owned-count').textContent();
        expect(owned).toBe('1');
    });

    test('upgrades are persisted', async ({ page }) => {
        // Buy cursor and upgrade
        for (let i = 0; i < 115; i++) {
            await page.click('#mainCookie', { force: true });
        }
        await page.click('[data-autoclicker-id="1"]');
        await page.click('[data-upgrade-id="1"]');
        await page.click('.btn-save');

        // Reload
        await page.reload();

        // Upgrade should be owned
        const upgradeCard = page.locator('[data-upgrade-id="1"]');
        await expect(upgradeCard).toHaveClass(/owned/);
    });

    test('reset shows confirmation dialog', async ({ page }) => {
        let dialogReceived = false;
        
        // Listen for dialog
        page.once('dialog', async dialog => {
            dialogReceived = true;
            expect(dialog.message()).toContain('progress will be lost');
            await dialog.dismiss(); // Don't actually reset
        });

        // Click reset
        await page.click('.btn-reset');
        
        // Verify dialog was shown
        expect(dialogReceived).toBe(true);
    });

    test('save indicator appears when saving', async ({ page }) => {
        await page.click('.btn-save');

        // Save indicator should appear (use first() for multiple indicators)
        const indicator = page.locator('.save-indicator').first();
        await expect(indicator).toBeVisible();
        await expect(indicator).toContainText('Game Saved');
    });
});
