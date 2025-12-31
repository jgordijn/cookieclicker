import { UI } from '../../js/UI.js';
import { Game } from '../../js/Game.js';
import { ThemeManager } from '../../js/ThemeManager.js';
import { jest, describe, test, expect, beforeEach, afterEach } from '@jest/globals';

describe('UI', () => {
    let ui;
    let game;
    let themeManager;

    beforeEach(() => {
        // Set up DOM elements
        document.body.innerHTML = `
            <div id="cookieCount">0</div>
            <div id="cps">0</div>
            <div id="clickPower">+1</div>
            <div class="autoclickers-list"></div>
            <div class="upgrades-list"></div>
            <button class="theme-btn" data-theme="christmas"></button>
            <button class="theme-btn" data-theme="dark"></button>
            <button class="theme-btn" data-theme="golden"></button>
            <button class="btn-save"></button>
            <button class="btn-reset"></button>
            <button id="goldenCookie"></button>
        `;
        
        game = new Game();
        themeManager = new ThemeManager(() => ({
            totalPointsEarned: game.totalPointsEarned,
            totalAutoclickers: game.getTotalAutoclickers()
        }));
        
        ui = new UI(game, themeManager);
    });

    afterEach(() => {
        game.stop();
        document.body.innerHTML = '';
    });

    describe('Initialization', () => {
        test('caches DOM elements', () => {
            expect(ui.elements.cookieCount).toBeTruthy();
            expect(ui.elements.cps).toBeTruthy();
            expect(ui.elements.clickPower).toBeTruthy();
            expect(ui.elements.autoclickersList).toBeTruthy();
            expect(ui.elements.upgradesList).toBeTruthy();
        });

        test('init renders autoclickers and upgrades', () => {
            ui.init();
            
            expect(ui.elements.autoclickersList.children.length).toBe(8);
        });
    });

    describe('Stats Display', () => {
        test('updateStats displays current points', () => {
            game.addPoints(1234567);
            ui.updateStats();
            
            expect(ui.elements.cookieCount.textContent).toBe('1,234,567');
        });

        test('updateStats displays PPS', () => {
            game.autoclickers[2] = 5; // 5 grandmas = 5 PPS
            ui.updateStats();
            
            expect(ui.elements.cps.textContent).toBe('5.0');
        });

        test('updateStats displays click power', () => {
            game.clickBonus = 4;
            ui.updateStats();
            
            expect(ui.elements.clickPower.textContent).toBe('+5');
        });
    });

    describe('Autoclickers Rendering', () => {
        test('renderAutoclickers creates cards for all 8 types', () => {
            ui.renderAutoclickers();
            
            const cards = ui.elements.autoclickersList.querySelectorAll('.autoclicker-card');
            expect(cards.length).toBe(8);
        });

        test('updateAutoclickers shows owned count', () => {
            ui.renderAutoclickers();
            game.autoclickers[1] = 5;
            ui.updateAutoclickers();
            
            const card = ui.elements.autoclickersList.querySelector('[data-autoclicker-id="1"]');
            expect(card.querySelector('.owned-count').textContent).toBe('5');
        });

        test('updateAutoclickers marks affordable items as available', () => {
            ui.renderAutoclickers();
            game.addPoints(100);
            ui.updateAutoclickers();
            
            const cursorCard = ui.elements.autoclickersList.querySelector('[data-autoclicker-id="1"]');
            expect(cursorCard.classList.contains('available')).toBe(true);
        });

        test('updateAutoclickers marks unaffordable items as locked', () => {
            ui.renderAutoclickers();
            ui.updateAutoclickers();
            
            const grandmaCard = ui.elements.autoclickersList.querySelector('[data-autoclicker-id="2"]');
            expect(grandmaCard.classList.contains('locked')).toBe(true);
        });

        test('clicking autoclicker triggers callback', () => {
            ui.renderAutoclickers();
            const mockCallback = jest.fn();
            ui.onAutoclickerBuy = mockCallback;
            
            const card = ui.elements.autoclickersList.querySelector('[data-autoclicker-id="1"]');
            card.click();
            
            expect(mockCallback).toHaveBeenCalledWith(1);
        });
    });

    describe('Upgrades Rendering', () => {
        test('renderUpgrades creates cards for all 5 types', () => {
            ui.renderUpgrades();
            
            const cards = ui.elements.upgradesList.querySelectorAll('.upgrade-card');
            expect(cards.length).toBe(5);
        });

        test('updateUpgrades hides locked upgrades', () => {
            ui.renderUpgrades();
            ui.updateUpgrades();
            
            const card = ui.elements.upgradesList.querySelector('[data-upgrade-id="1"]');
            expect(card.style.display).toBe('none');
        });

        test('updateUpgrades shows unlocked upgrades', () => {
            ui.renderUpgrades();
            game.autoclickers[1] = 1; // Unlock first upgrade
            ui.updateUpgrades();
            
            const card = ui.elements.upgradesList.querySelector('[data-upgrade-id="1"]');
            expect(card.style.display).toBe('flex');
        });

        test('updateUpgrades marks purchased upgrades as owned', () => {
            ui.renderUpgrades();
            game.autoclickers[1] = 1;
            game.addPoints(100);
            game.buyUpgrade(1);
            ui.updateUpgrades();
            
            const card = ui.elements.upgradesList.querySelector('[data-upgrade-id="1"]');
            expect(card.classList.contains('owned')).toBe(true);
        });

        test('clicking upgrade triggers callback', () => {
            ui.renderUpgrades();
            const mockCallback = jest.fn();
            ui.onUpgradeBuy = mockCallback;
            
            const card = ui.elements.upgradesList.querySelector('[data-upgrade-id="1"]');
            card.click();
            
            expect(mockCallback).toHaveBeenCalledWith(1);
        });
    });

    describe('Theme Buttons', () => {
        test('bindThemeButtons sets up click handlers', () => {
            const mockCallback = jest.fn();
            ui.onThemeSelect = mockCallback;
            ui.bindThemeButtons();
            
            const btn = document.querySelector('[data-theme="christmas"]');
            btn.click();
            
            expect(mockCallback).toHaveBeenCalledWith('christmas');
        });

        test('updateThemes marks active theme', () => {
            ui.updateThemes();
            
            const btn = document.querySelector('[data-theme="christmas"]');
            expect(btn.classList.contains('active')).toBe(true);
        });

        test('updateThemes marks locked themes', () => {
            ui.updateThemes();
            
            const btn = document.querySelector('[data-theme="dark"]');
            expect(btn.classList.contains('locked')).toBe(true);
        });
    });

    describe('Control Buttons', () => {
        test('save button triggers callback', () => {
            const mockCallback = jest.fn();
            ui.onSave = mockCallback;
            ui.bindControlButtons();
            
            ui.elements.saveButton.click();
            
            expect(mockCallback).toHaveBeenCalled();
        });

        test('reset button triggers callback', () => {
            const mockCallback = jest.fn();
            ui.onReset = mockCallback;
            ui.bindControlButtons();
            
            ui.elements.resetButton.click();
            
            expect(mockCallback).toHaveBeenCalled();
        });
    });

    describe('Indicators', () => {
        beforeEach(() => {
            jest.useFakeTimers();
        });

        afterEach(() => {
            jest.useRealTimers();
        });

        test('showSaveIndicator creates indicator element', () => {
            ui.showSaveIndicator();
            
            const indicator = document.querySelector('.save-indicator');
            expect(indicator).toBeTruthy();
            expect(indicator.textContent).toBe('Game Saved!');
        });

        test('showSaveIndicator removes indicator after 2 seconds', () => {
            ui.showSaveIndicator();
            
            jest.advanceTimersByTime(2000);
            
            const indicator = document.querySelector('.save-indicator');
            expect(indicator).toBeNull();
        });

        test('showThemeUnlock creates notification', () => {
            ui.showThemeUnlock({ id: 'dark', name: 'Dark', icon: '🌙' });
            
            const notification = document.querySelector('.unlock-notification');
            expect(notification).toBeTruthy();
            expect(notification.textContent).toContain('Dark');
        });

        test('showThemeUnlock removes notification after 3 seconds', () => {
            ui.showThemeUnlock({ id: 'dark', name: 'Dark', icon: '🌙' });
            
            jest.advanceTimersByTime(3000);
            
            const notification = document.querySelector('.unlock-notification');
            expect(notification).toBeNull();
        });
    });

    describe('Utilities', () => {
        test('confirmReset returns confirm result', () => {
            window.confirm = jest.fn().mockReturnValue(true);
            
            expect(ui.confirmReset()).toBe(true);
            expect(window.confirm).toHaveBeenCalled();
        });

        test('animatePurchase applies and removes transform', () => {
            jest.useFakeTimers();
            
            const element = document.createElement('div');
            ui.animatePurchase(element);
            
            expect(element.style.transform).toBe('scale(0.95)');
            
            jest.advanceTimersByTime(150);
            
            expect(element.style.transform).toBe('');
            
            jest.useRealTimers();
        });

        test('animatePurchase handles null element', () => {
            expect(() => ui.animatePurchase(null)).not.toThrow();
        });
    });

    describe('Bonus Display', () => {
        test('updateBonus shows multiplier when active', () => {
            game.activateBonus(5, 30);
            ui.updateBonus();
            
            expect(ui.elements.clickPower.textContent).toContain('5x');
        });
    });

    describe('Full Update', () => {
        test('update calls all update methods', () => {
            ui.init();
            game.addPoints(1000);
            game.autoclickers[1] = 5;
            
            ui.update();
            
            expect(ui.elements.cookieCount.textContent).toBe('1,000');
        });
    });
});
