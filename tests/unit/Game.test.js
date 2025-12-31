import { Game } from '../../js/Game.js';
import { AUTOCLICKER_DATA, PRICE_MULTIPLIER } from '../../js/autoclickers.js';
import { UPGRADE_DATA } from '../../js/upgrades.js';
import { jest, describe, test, expect, beforeEach, afterEach } from '@jest/globals';

describe('Game', () => {
    let game;

    beforeEach(() => {
        game = new Game();
    });

    afterEach(() => {
        game.stop();
    });

    describe('Initial State', () => {
        test('starts with 0 points', () => {
            expect(game.points).toBe(0);
        });

        test('starts with 0 total points earned', () => {
            expect(game.totalPointsEarned).toBe(0);
        });

        test('starts with base click value of 1', () => {
            expect(game.baseClickValue).toBe(1);
            expect(game.getClickValue()).toBe(1);
        });

        test('starts with no autoclickers', () => {
            AUTOCLICKER_DATA.forEach(ac => {
                expect(game.autoclickers[ac.id]).toBe(0);
            });
        });

        test('starts with 0 PPS', () => {
            expect(game.getTotalPPS()).toBe(0);
        });

        test('starts with no purchased upgrades', () => {
            expect(game.purchasedUpgrades.size).toBe(0);
        });

        test('starts with no bonus active', () => {
            expect(game.isBonusActive()).toBe(false);
            expect(game.bonusMultiplier).toBe(1);
        });
    });

    describe('Points Management', () => {
        test('addPoints increases both points and totalPointsEarned', () => {
            game.addPoints(100);
            expect(game.points).toBe(100);
            expect(game.totalPointsEarned).toBe(100);
        });

        test('addPoints accumulates correctly', () => {
            game.addPoints(50);
            game.addPoints(30);
            expect(game.points).toBe(80);
            expect(game.totalPointsEarned).toBe(80);
        });

        test('spendPoints decreases points', () => {
            game.addPoints(100);
            const result = game.spendPoints(40);
            expect(result).toBe(true);
            expect(game.points).toBe(60);
        });

        test('spendPoints does not affect totalPointsEarned', () => {
            game.addPoints(100);
            game.spendPoints(40);
            expect(game.totalPointsEarned).toBe(100);
        });

        test('spendPoints returns false when insufficient points', () => {
            game.addPoints(30);
            const result = game.spendPoints(50);
            expect(result).toBe(false);
            expect(game.points).toBe(30);
        });
    });

    describe('Click Handling', () => {
        test('click adds points based on click value', () => {
            const clickValue = game.click();
            expect(clickValue).toBe(1);
            expect(game.points).toBe(1);
        });

        test('click returns the click value', () => {
            game.clickBonus = 5;
            const clickValue = game.click();
            expect(clickValue).toBe(6);
        });

        test('click value includes click bonus', () => {
            game.clickBonus = 2;
            expect(game.getClickValue()).toBe(3);
        });

        test('click value includes click multiplier', () => {
            game.clickMultiplier = 2;
            expect(game.getClickValue()).toBe(2);
        });

        test('click value stacks bonus and multiplier correctly', () => {
            game.clickBonus = 1; // base 1 + bonus 1 = 2
            game.clickMultiplier = 2; // 2 * 2 = 4
            expect(game.getClickValue()).toBe(4);
        });

        test('click value includes bonus multiplier', () => {
            game.activateBonus(5, 30);
            expect(game.getClickValue()).toBe(5);
        });
    });

    describe('Autoclicker Purchase', () => {
        test('getAutoclickerPrice returns base price when owning 0', () => {
            const cursor = AUTOCLICKER_DATA.find(ac => ac.id === 1);
            expect(game.getAutoclickerPrice(1)).toBe(cursor.basePrice);
        });

        test('getAutoclickerPrice applies exponential formula', () => {
            const cursor = AUTOCLICKER_DATA.find(ac => ac.id === 1);
            game.autoclickers[1] = 1;
            const expectedPrice = Math.floor(cursor.basePrice * Math.pow(PRICE_MULTIPLIER, 1));
            expect(game.getAutoclickerPrice(1)).toBe(expectedPrice);
        });

        test('getAutoclickerPrice for 10th purchase', () => {
            const cursor = AUTOCLICKER_DATA.find(ac => ac.id === 1);
            game.autoclickers[1] = 9;
            const expectedPrice = Math.floor(cursor.basePrice * Math.pow(PRICE_MULTIPLIER, 9));
            expect(game.getAutoclickerPrice(1)).toBe(expectedPrice);
        });

        test('buyAutoclicker succeeds with sufficient points', () => {
            game.addPoints(100);
            const result = game.buyAutoclicker(2); // Grandma costs 100
            expect(result).toBe(true);
            expect(game.autoclickers[2]).toBe(1);
            expect(game.points).toBe(0);
        });

        test('buyAutoclicker fails with insufficient points', () => {
            game.addPoints(50);
            const result = game.buyAutoclicker(2); // Grandma costs 100
            expect(result).toBe(false);
            expect(game.autoclickers[2]).toBe(0);
            expect(game.points).toBe(50);
        });

        test('canAffordAutoclicker returns correct value', () => {
            game.addPoints(50);
            expect(game.canAffordAutoclicker(1)).toBe(true); // Cursor costs 15
            expect(game.canAffordAutoclicker(2)).toBe(false); // Grandma costs 100
        });

        test('getTotalAutoclickers sums all autoclickers', () => {
            game.autoclickers[1] = 5;
            game.autoclickers[2] = 3;
            game.autoclickers[3] = 2;
            expect(game.getTotalAutoclickers()).toBe(10);
        });
    });

    describe('PPS Calculation', () => {
        test('getTotalPPS sums all autoclicker contributions', () => {
            game.autoclickers[1] = 10; // 10 * 0.1 = 1
            game.autoclickers[2] = 5;  // 5 * 1 = 5
            expect(game.getTotalPPS()).toBe(6);
        });

        test('getAutoclickerPPS returns contribution from one type', () => {
            game.autoclickers[2] = 5;
            expect(game.getAutoclickerPPS(2)).toBe(5); // 5 * 1 PPS
        });

        test('autoclicker multipliers affect PPS', () => {
            game.autoclickers[2] = 5;
            game.autoclickerMultipliers[2] = 2;
            expect(game.getAutoclickerPPS(2)).toBe(10); // 5 * 1 * 2
        });

        test('bonus multiplier affects total PPS', () => {
            game.autoclickers[2] = 5;
            game.activateBonus(5, 30);
            expect(game.getTotalPPS()).toBe(25); // 5 * 5
        });

        test('getAutoclickerPPSGain returns base PPS for autoclicker', () => {
            expect(game.getAutoclickerPPSGain(1)).toBe(0.1); // Cursor base PPS
            expect(game.getAutoclickerPPSGain(2)).toBe(1);   // Grandma base PPS
        });

        test('getAutoclickerPPSGain includes multiplier from upgrades', () => {
            game.autoclickerMultipliers[2] = 2;
            expect(game.getAutoclickerPPSGain(2)).toBe(2); // 1 * 2
        });

        test('getAutoclickerPPSGain stacks multipliers correctly', () => {
            game.autoclickerMultipliers[2] = 4; // e.g., 2 upgrades at 2x each
            expect(game.getAutoclickerPPSGain(2)).toBe(4); // 1 * 4
        });

        test('getAutoclickerPPSGain returns 0 for invalid ID', () => {
            expect(game.getAutoclickerPPSGain(999)).toBe(0);
        });
    });

    describe('Upgrade System', () => {
        test('isUpgradeUnlocked returns false when condition not met', () => {
            expect(game.isUpgradeUnlocked(1)).toBe(false); // Needs 1 Cursor
        });

        test('isUpgradeUnlocked returns true when condition met', () => {
            game.autoclickers[1] = 1;
            expect(game.isUpgradeUnlocked(1)).toBe(true);
        });

        test('isUpgradeUnlocked checks correct autoclicker count', () => {
            game.autoclickers[1] = 9;
            expect(game.isUpgradeUnlocked(2)).toBe(false); // Needs 10 Cursors
            game.autoclickers[1] = 10;
            expect(game.isUpgradeUnlocked(2)).toBe(true);
        });

        test('buyUpgrade succeeds when conditions met', () => {
            game.autoclickers[1] = 1;
            game.addPoints(100);
            const result = game.buyUpgrade(1);
            expect(result).toBe(true);
            expect(game.purchasedUpgrades.has(1)).toBe(true);
        });

        test('buyUpgrade fails when not unlocked', () => {
            game.addPoints(100);
            const result = game.buyUpgrade(1); // Needs 1 Cursor
            expect(result).toBe(false);
        });

        test('buyUpgrade fails when already purchased', () => {
            game.autoclickers[1] = 1;
            game.addPoints(200);
            game.buyUpgrade(1);
            const result = game.buyUpgrade(1);
            expect(result).toBe(false);
        });

        test('buyUpgrade fails when insufficient points', () => {
            game.autoclickers[1] = 1;
            game.addPoints(50);
            const result = game.buyUpgrade(1); // Costs 100
            expect(result).toBe(false);
        });

        test('click bonus upgrade increases click value', () => {
            game.autoclickers[1] = 1;
            game.addPoints(100);
            game.buyUpgrade(1); // +1 click
            expect(game.clickBonus).toBe(1);
            expect(game.getClickValue()).toBe(2);
        });

        test('click multiplier upgrade doubles click value', () => {
            game.autoclickers[1] = 10;
            game.addPoints(500);
            game.buyUpgrade(2); // 2x click
            expect(game.clickMultiplier).toBe(2);
            expect(game.getClickValue()).toBe(2);
        });

        test('autoclicker multiplier upgrade doubles specific autoclicker', () => {
            game.autoclickers[2] = 5;
            game.addPoints(1000);
            game.buyUpgrade(3); // Grandmas 2x
            expect(game.autoclickerMultipliers[2]).toBe(2);
            expect(game.getAutoclickerPPS(2)).toBe(10);
        });

        test('stacking upgrades works correctly', () => {
            // Buy both click upgrades
            game.autoclickers[1] = 10;
            game.addPoints(600);
            game.buyUpgrade(1); // +1 click
            game.buyUpgrade(2); // 2x click
            // (1 + 1) * 2 = 4
            expect(game.getClickValue()).toBe(4);
        });

        test('stacking Grandma upgrades works correctly', () => {
            game.autoclickers[2] = 10;
            game.addPoints(6000);
            game.buyUpgrade(3); // 2x
            game.buyUpgrade(4); // 2x
            // 10 * 1 * 2 * 2 = 40
            expect(game.getAutoclickerPPS(2)).toBe(40);
        });
    });

    describe('Bonus System', () => {
        test('activateBonus sets multiplier and end time', () => {
            game.activateBonus(5, 30);
            expect(game.bonusMultiplier).toBe(5);
            expect(game.bonusEndTime).not.toBeNull();
            expect(game.isBonusActive()).toBe(true);
        });

        test('getBonusTimeRemaining returns seconds left', () => {
            game.activateBonus(5, 30);
            const remaining = game.getBonusTimeRemaining();
            expect(remaining).toBeLessThanOrEqual(30);
            expect(remaining).toBeGreaterThan(0);
        });

        test('getBonusTimeRemaining returns 0 when no bonus', () => {
            expect(game.getBonusTimeRemaining()).toBe(0);
        });
    });

    describe('Game Loop', () => {
        test('tick adds points based on PPS', () => {
            game.autoclickers[2] = 10; // 10 PPS
            game.tick();
            // 10 PPS / 10 ticks per second = 1 point per tick
            expect(game.points).toBe(1);
        });

        test('tick calls onTick callback', () => {
            const mockCallback = jest.fn();
            game.onTick = mockCallback;
            game.tick();
            expect(mockCallback).toHaveBeenCalled();
        });

        test('tick expires bonus when time is up', () => {
            game.bonusMultiplier = 5;
            game.bonusEndTime = Date.now() - 1000; // Expired
            game.tick();
            expect(game.bonusMultiplier).toBe(1);
            expect(game.bonusEndTime).toBeNull();
        });
    });

    describe('Serialization', () => {
        test('toJSON includes all relevant state', () => {
            game.addPoints(100);
            game.autoclickers[1] = 5;
            game.purchasedUpgrades.add(1);
            
            const json = game.toJSON();
            
            expect(json.version).toBe('1.0');
            expect(json.points).toBe(100);
            expect(json.totalPointsEarned).toBe(100);
            expect(json.autoclickers[1]).toBe(5);
            expect(json.purchasedUpgrades).toContain(1);
            expect(json.savedAt).toBeDefined();
        });

        test('fromJSON restores state correctly', () => {
            const savedData = {
                points: 500,
                totalPointsEarned: 1000,
                clickBonus: 2,
                clickMultiplier: 2,
                autoclickers: { 1: 10, 2: 5 },
                autoclickerMultipliers: { 2: 2 },
                purchasedUpgrades: [1, 2]
            };
            
            game.fromJSON(savedData);
            
            expect(game.points).toBe(500);
            expect(game.totalPointsEarned).toBe(1000);
            expect(game.clickBonus).toBe(2);
            expect(game.clickMultiplier).toBe(2);
            expect(game.autoclickers[1]).toBe(10);
            expect(game.autoclickers[2]).toBe(5);
            expect(game.autoclickerMultipliers[2]).toBe(2);
            expect(game.purchasedUpgrades.has(1)).toBe(true);
            expect(game.purchasedUpgrades.has(2)).toBe(true);
        });

        test('fromJSON handles missing data gracefully', () => {
            game.fromJSON({});
            expect(game.points).toBe(0);
        });

        test('fromJSON handles null gracefully', () => {
            game.fromJSON(null);
            expect(game.points).toBe(0);
        });
    });

    describe('Reset', () => {
        test('reset clears all state', () => {
            game.addPoints(1000);
            game.autoclickers[1] = 10;
            game.purchasedUpgrades.add(1);
            game.clickBonus = 5;
            game.activateBonus(5, 30);
            
            game.reset();
            
            expect(game.points).toBe(0);
            expect(game.totalPointsEarned).toBe(0);
            expect(game.autoclickers[1]).toBe(0);
            expect(game.purchasedUpgrades.size).toBe(0);
            expect(game.clickBonus).toBe(0);
            expect(game.bonusMultiplier).toBe(1);
        });
    });
});
