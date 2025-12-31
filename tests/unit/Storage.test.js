import { Storage } from '../../js/Storage.js';
import { jest, describe, test, expect, beforeEach, afterEach } from '@jest/globals';

describe('Storage', () => {
    let storage;
    let mockGetState;
    let mockLoadState;

    beforeEach(() => {
        // Clear localStorage
        localStorage.clear();
        
        mockGetState = jest.fn(() => ({
            game: {
                version: '1.0',
                points: 100,
                totalPointsEarned: 200,
                autoclickers: { 1: 5 },
                purchasedUpgrades: [1]
            },
            theme: {
                activeTheme: 'christmas',
                unlockedThemes: ['christmas']
            }
        }));
        
        mockLoadState = jest.fn();
        
        storage = new Storage(mockGetState, mockLoadState);
    });

    afterEach(() => {
        storage.stopAutoSave();
        localStorage.clear();
    });

    describe('save', () => {
        test('saves state to localStorage', () => {
            storage.save();
            
            const saved = localStorage.getItem('cookieClickerSave');
            expect(saved).not.toBeNull();
            
            const parsed = JSON.parse(saved);
            expect(parsed.game.points).toBe(100);
        });

        test('returns true on successful save', () => {
            const result = storage.save();
            expect(result).toBe(true);
        });

        test('calls onSave callback', () => {
            const mockOnSave = jest.fn();
            storage.onSave = mockOnSave;
            
            storage.save();
            
            expect(mockOnSave).toHaveBeenCalled();
        });
    });

    describe('load', () => {
        test('returns false when no save exists', () => {
            const result = storage.load();
            expect(result).toBe(false);
        });

        test('returns true and loads state when save exists', () => {
            const saveData = {
                game: {
                    points: 500,
                    totalPointsEarned: 1000
                },
                theme: {
                    activeTheme: 'dark'
                }
            };
            localStorage.setItem('cookieClickerSave', JSON.stringify(saveData));
            
            const result = storage.load();
            
            expect(result).toBe(true);
            expect(mockLoadState).toHaveBeenCalled();
        });

        test('handles corrupted JSON gracefully', () => {
            localStorage.setItem('cookieClickerSave', 'not valid json');
            
            const result = storage.load();
            
            expect(result).toBe(false);
        });

        test('handles invalid save structure gracefully', () => {
            localStorage.setItem('cookieClickerSave', JSON.stringify({ invalid: true }));
            
            const result = storage.load();
            
            expect(result).toBe(false);
        });
    });

    describe('isValidSaveData', () => {
        test('returns true for valid nested format', () => {
            const data = { game: { points: 100 } };
            expect(storage.isValidSaveData(data)).toBe(true);
        });

        test('returns true for legacy format', () => {
            const data = { points: 100 };
            expect(storage.isValidSaveData(data)).toBe(true);
        });

        test('returns false for null', () => {
            expect(storage.isValidSaveData(null)).toBe(false);
        });

        test('returns false for non-object', () => {
            expect(storage.isValidSaveData('string')).toBe(false);
        });

        test('returns false for missing points', () => {
            expect(storage.isValidSaveData({ game: {} })).toBe(false);
        });
    });

    describe('migrate', () => {
        test('returns data unchanged if already in new format', () => {
            const data = {
                game: { points: 100 },
                theme: { activeTheme: 'dark' }
            };
            
            const result = storage.migrate(data);
            
            expect(result).toEqual(data);
        });

        test('migrates legacy format to new format', () => {
            const legacyData = {
                points: 100,
                totalPointsEarned: 200,
                autoclickers: { 1: 5 }
            };
            
            const result = storage.migrate(legacyData);
            
            expect(result.game).toBeDefined();
            expect(result.game.points).toBe(100);
            expect(result.theme).toBeDefined();
        });

        test('adds default values for missing fields in legacy format', () => {
            const legacyData = { points: 100 };
            
            const result = storage.migrate(legacyData);
            
            expect(result.game.clickBonus).toBe(0);
            expect(result.game.clickMultiplier).toBe(1);
            expect(result.game.autoclickers).toEqual({});
        });
    });

    describe('hasSaveData', () => {
        test('returns false when no save exists', () => {
            expect(storage.hasSaveData()).toBe(false);
        });

        test('returns true when save exists', () => {
            localStorage.setItem('cookieClickerSave', '{}');
            expect(storage.hasSaveData()).toBe(true);
        });
    });

    describe('deleteSave', () => {
        test('removes save from localStorage', () => {
            localStorage.setItem('cookieClickerSave', '{}');
            
            storage.deleteSave();
            
            expect(localStorage.getItem('cookieClickerSave')).toBeNull();
        });
    });

    describe('reset', () => {
        test('returns false when not confirmed', () => {
            const result = storage.reset(false);
            expect(result).toBe(false);
        });

        test('deletes save when confirmed', () => {
            localStorage.setItem('cookieClickerSave', '{}');
            
            // Mock window.location.reload
            delete window.location;
            window.location = { reload: jest.fn() };
            
            storage.reset(true);
            
            expect(localStorage.getItem('cookieClickerSave')).toBeNull();
        });
    });

    describe('autoSave', () => {
        beforeEach(() => {
            jest.useFakeTimers();
        });

        afterEach(() => {
            jest.useRealTimers();
        });

        test('startAutoSave sets up interval', () => {
            storage.startAutoSave();
            
            jest.advanceTimersByTime(30000);
            
            expect(mockGetState).toHaveBeenCalled();
        });

        test('stopAutoSave clears interval', () => {
            storage.startAutoSave();
            storage.stopAutoSave();
            
            mockGetState.mockClear();
            jest.advanceTimersByTime(60000);
            
            expect(mockGetState).not.toHaveBeenCalled();
        });
    });
});
