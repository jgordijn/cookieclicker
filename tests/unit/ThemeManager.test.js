import { ThemeManager, THEME_DATA } from '../../js/ThemeManager.js';
import { jest, describe, test, expect, beforeEach, afterEach } from '@jest/globals';

describe('ThemeManager', () => {
    let themeManager;
    let mockGameState;

    beforeEach(() => {
        // Reset document body classes
        document.body.className = '';
        
        mockGameState = {
            totalPointsEarned: 0,
            totalAutoclickers: 0
        };
        
        themeManager = new ThemeManager(() => mockGameState);
    });

    describe('Initial State', () => {
        test('starts with christmas theme active', () => {
            expect(themeManager.getActiveTheme()).toBe('christmas');
        });

        test('christmas theme is always unlocked', () => {
            expect(themeManager.isThemeUnlocked('christmas')).toBe(true);
        });

        test('dark theme is locked initially', () => {
            expect(themeManager.isThemeUnlocked('dark')).toBe(false);
        });

        test('golden theme is locked initially', () => {
            expect(themeManager.isThemeUnlocked('golden')).toBe(false);
        });
    });

    describe('Theme Unlocks', () => {
        test('dark theme unlocks at 10,000 total points', () => {
            mockGameState.totalPointsEarned = 9999;
            expect(themeManager.isThemeUnlocked('dark')).toBe(false);
            
            mockGameState.totalPointsEarned = 10000;
            expect(themeManager.isThemeUnlocked('dark')).toBe(true);
        });

        test('golden theme unlocks at 50 autoclickers', () => {
            mockGameState.totalAutoclickers = 49;
            expect(themeManager.isThemeUnlocked('golden')).toBe(false);
            
            mockGameState.totalAutoclickers = 50;
            expect(themeManager.isThemeUnlocked('golden')).toBe(true);
        });

        test('checkUnlocks returns newly unlocked themes', () => {
            mockGameState.totalPointsEarned = 10000;
            
            const unlocks = themeManager.checkUnlocks();
            
            expect(unlocks).toContain('dark');
        });

        test('checkUnlocks calls onThemeUnlock callback', () => {
            const mockCallback = jest.fn();
            themeManager.onThemeUnlock = mockCallback;
            mockGameState.totalPointsEarned = 10000;
            
            themeManager.checkUnlocks();
            
            expect(mockCallback).toHaveBeenCalled();
        });

        test('checkUnlocks does not return already unlocked themes', () => {
            mockGameState.totalPointsEarned = 10000;
            themeManager.checkUnlocks(); // First time
            
            const unlocks = themeManager.checkUnlocks(); // Second time
            
            expect(unlocks).not.toContain('dark');
        });
    });

    describe('Theme Switching', () => {
        test('setTheme changes active theme', () => {
            mockGameState.totalPointsEarned = 10000;
            themeManager.isThemeUnlocked('dark'); // Unlock it
            
            const result = themeManager.setTheme('dark');
            
            expect(result).toBe(true);
            expect(themeManager.getActiveTheme()).toBe('dark');
        });

        test('setTheme fails for locked theme', () => {
            const result = themeManager.setTheme('dark');
            
            expect(result).toBe(false);
            expect(themeManager.getActiveTheme()).toBe('christmas');
        });

        test('setTheme applies CSS class to body', () => {
            mockGameState.totalPointsEarned = 10000;
            themeManager.isThemeUnlocked('dark');
            
            themeManager.setTheme('dark');
            
            expect(document.body.classList.contains('theme-dark')).toBe(true);
        });

        test('setTheme removes old theme CSS class', () => {
            document.body.classList.add('theme-christmas');
            mockGameState.totalPointsEarned = 10000;
            themeManager.isThemeUnlocked('dark');
            
            themeManager.setTheme('dark');
            
            expect(document.body.classList.contains('theme-christmas')).toBe(false);
        });

        test('setTheme calls onThemeChange callback', () => {
            const mockCallback = jest.fn();
            themeManager.onThemeChange = mockCallback;
            mockGameState.totalPointsEarned = 10000;
            themeManager.isThemeUnlocked('dark');
            
            themeManager.setTheme('dark');
            
            expect(mockCallback).toHaveBeenCalledWith('dark');
        });
    });

    describe('getThemes', () => {
        test('returns all theme data', () => {
            const themes = themeManager.getThemes();
            
            expect(themes).toEqual(THEME_DATA);
            expect(themes.length).toBe(3);
        });
    });

    describe('Serialization', () => {
        test('toJSON includes active theme and unlocked themes', () => {
            mockGameState.totalPointsEarned = 10000;
            themeManager.isThemeUnlocked('dark');
            themeManager.setTheme('dark');
            
            const json = themeManager.toJSON();
            
            expect(json.activeTheme).toBe('dark');
            expect(json.unlockedThemes).toContain('christmas');
            expect(json.unlockedThemes).toContain('dark');
        });

        test('fromJSON restores theme state', () => {
            const savedData = {
                activeTheme: 'dark',
                unlockedThemes: ['christmas', 'dark']
            };
            
            themeManager.fromJSON(savedData);
            
            expect(themeManager.getActiveTheme()).toBe('dark');
            expect(themeManager.isThemeUnlocked('dark')).toBe(true);
        });

        test('fromJSON handles null gracefully', () => {
            themeManager.fromJSON(null);
            
            expect(themeManager.getActiveTheme()).toBe('christmas');
        });

        test('fromJSON does not apply locked theme', () => {
            const savedData = {
                activeTheme: 'golden',
                unlockedThemes: ['christmas'] // golden not unlocked
            };
            
            themeManager.fromJSON(savedData);
            
            expect(themeManager.getActiveTheme()).toBe('christmas');
        });
    });

    describe('Reset', () => {
        test('reset restores default state', () => {
            mockGameState.totalPointsEarned = 10000;
            themeManager.isThemeUnlocked('dark');
            themeManager.setTheme('dark');
            
            themeManager.reset();
            
            expect(themeManager.getActiveTheme()).toBe('christmas');
            expect(themeManager.unlockedThemes.size).toBe(1);
            expect(themeManager.unlockedThemes.has('christmas')).toBe(true);
        });
    });
});
