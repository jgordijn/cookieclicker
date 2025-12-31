/**
 * Game - Core game state management class
 * Handles points, autoclickers, upgrades, and game loop
 */

import { AUTOCLICKER_DATA, PRICE_MULTIPLIER } from './autoclickers.js';
import { UPGRADE_DATA } from './upgrades.js';

export class Game {
    constructor() {
        // Points tracking
        this.points = 0;
        this.totalPointsEarned = 0;
        
        // Click value (base = 1)
        this.baseClickValue = 1;
        this.clickBonus = 0;
        this.clickMultiplier = 1;
        
        // Autoclickers: { autoclickerId: count }
        this.autoclickers = {};
        
        // Autoclicker multipliers: { autoclickerId: multiplier }
        this.autoclickerMultipliers = {};
        
        // Purchased upgrades: Set of upgrade IDs
        this.purchasedUpgrades = new Set();
        
        // Golden cookie bonus
        this.bonusMultiplier = 1;
        this.bonusEndTime = null;
        
        // Game loop
        this.tickInterval = null;
        this.onTick = null; // Callback for UI updates
        
        // Initialize autoclicker counts to 0
        AUTOCLICKER_DATA.forEach(ac => {
            this.autoclickers[ac.id] = 0;
            this.autoclickerMultipliers[ac.id] = 1;
        });
    }
    
    /**
     * Starts the game loop (ticks every 100ms)
     */
    start() {
        if (this.tickInterval) return;
        
        this.tickInterval = setInterval(() => {
            this.tick();
        }, 100);
    }
    
    /**
     * Stops the game loop
     */
    stop() {
        if (this.tickInterval) {
            clearInterval(this.tickInterval);
            this.tickInterval = null;
        }
    }
    
    /**
     * Game tick - called every 100ms
     * Adds points from autoclickers and updates bonus status
     */
    tick() {
        // Calculate points to add this tick (PPS / 10 since we tick 10x per second)
        const pps = this.getTotalPPS();
        const pointsThisTick = pps / 10;
        
        if (pointsThisTick > 0) {
            this.addPoints(pointsThisTick);
        }
        
        // Check if bonus has expired
        if (this.bonusEndTime && Date.now() >= this.bonusEndTime) {
            this.bonusMultiplier = 1;
            this.bonusEndTime = null;
        }
        
        // Notify UI
        if (this.onTick) {
            this.onTick();
        }
    }
    
    /**
     * Adds points to current and total counters
     * @param {number} amount - Points to add
     */
    addPoints(amount) {
        this.points += amount;
        this.totalPointsEarned += amount;
    }
    
    /**
     * Removes points (for purchases)
     * @param {number} amount - Points to remove
     * @returns {boolean} - True if successful
     */
    spendPoints(amount) {
        if (this.points >= amount) {
            this.points -= amount;
            return true;
        }
        return false;
    }
    
    /**
     * Gets the current click value (affected by upgrades and bonus)
     * @returns {number} - Points per click
     */
    getClickValue() {
        const baseValue = (this.baseClickValue + this.clickBonus) * this.clickMultiplier;
        return baseValue * this.bonusMultiplier;
    }
    
    /**
     * Handles a cookie click
     * @returns {number} - Points earned from click
     */
    click() {
        const clickValue = this.getClickValue();
        this.addPoints(clickValue);
        return clickValue;
    }
    
    /**
     * Calculates total points per second from all autoclickers
     * @returns {number} - Total PPS
     */
    getTotalPPS() {
        let totalPPS = 0;
        
        AUTOCLICKER_DATA.forEach(ac => {
            const count = this.autoclickers[ac.id] || 0;
            const multiplier = this.autoclickerMultipliers[ac.id] || 1;
            totalPPS += count * ac.basePPS * multiplier;
        });
        
        // Apply bonus multiplier
        return totalPPS * this.bonusMultiplier;
    }
    
    /**
     * Gets the PPS contribution from a specific autoclicker type
     * @param {number} autoclickerId - The autoclicker ID
     * @returns {number} - PPS from this autoclicker type
     */
    getAutoclickerPPS(autoclickerId) {
        const acData = AUTOCLICKER_DATA.find(ac => ac.id === autoclickerId);
        if (!acData) return 0;
        
        const count = this.autoclickers[autoclickerId] || 0;
        const multiplier = this.autoclickerMultipliers[autoclickerId] || 1;
        return count * acData.basePPS * multiplier;
    }
    
    /**
     * Gets the PPS gain from buying one more of a specific autoclicker
     * @param {number} autoclickerId - The autoclicker ID
     * @returns {number} - PPS that would be added by purchasing one
     */
    getAutoclickerPPSGain(autoclickerId) {
        const acData = AUTOCLICKER_DATA.find(ac => ac.id === autoclickerId);
        if (!acData) return 0;
        
        const multiplier = this.autoclickerMultipliers[autoclickerId] || 1;
        return acData.basePPS * multiplier;
    }
    
    /**
     * Calculates the current price for an autoclicker
     * @param {number} autoclickerId - The autoclicker ID
     * @returns {number} - Current price
     */
    getAutoclickerPrice(autoclickerId) {
        const acData = AUTOCLICKER_DATA.find(ac => ac.id === autoclickerId);
        if (!acData) return Infinity;
        
        const owned = this.autoclickers[autoclickerId] || 0;
        return Math.floor(acData.basePrice * Math.pow(PRICE_MULTIPLIER, owned));
    }
    
    /**
     * Attempts to purchase an autoclicker
     * @param {number} autoclickerId - The autoclicker ID
     * @returns {boolean} - True if purchase successful
     */
    buyAutoclicker(autoclickerId) {
        const price = this.getAutoclickerPrice(autoclickerId);
        
        if (this.spendPoints(price)) {
            this.autoclickers[autoclickerId] = (this.autoclickers[autoclickerId] || 0) + 1;
            return true;
        }
        return false;
    }
    
    /**
     * Checks if an autoclicker can be afforded
     * @param {number} autoclickerId - The autoclicker ID
     * @returns {boolean} - True if affordable
     */
    canAffordAutoclicker(autoclickerId) {
        return this.points >= this.getAutoclickerPrice(autoclickerId);
    }
    
    /**
     * Gets total count of all autoclickers
     * @returns {number} - Total autoclickers owned
     */
    getTotalAutoclickers() {
        return Object.values(this.autoclickers).reduce((sum, count) => sum + count, 0);
    }
    
    /**
     * Checks if an upgrade is unlocked (condition met)
     * @param {number} upgradeId - The upgrade ID
     * @returns {boolean} - True if unlocked
     */
    isUpgradeUnlocked(upgradeId) {
        const upgrade = UPGRADE_DATA.find(u => u.id === upgradeId);
        if (!upgrade) return false;
        
        const condition = upgrade.unlockCondition;
        
        if (condition.type === 'autoclicker') {
            const owned = this.autoclickers[condition.autoclickerId] || 0;
            return owned >= condition.count;
        }
        
        return false;
    }
    
    /**
     * Checks if an upgrade has been purchased
     * @param {number} upgradeId - The upgrade ID
     * @returns {boolean} - True if purchased
     */
    isUpgradePurchased(upgradeId) {
        return this.purchasedUpgrades.has(upgradeId);
    }
    
    /**
     * Attempts to purchase an upgrade
     * @param {number} upgradeId - The upgrade ID
     * @returns {boolean} - True if purchase successful
     */
    buyUpgrade(upgradeId) {
        const upgrade = UPGRADE_DATA.find(u => u.id === upgradeId);
        if (!upgrade) return false;
        
        // Check if already purchased
        if (this.purchasedUpgrades.has(upgradeId)) return false;
        
        // Check if unlocked
        if (!this.isUpgradeUnlocked(upgradeId)) return false;
        
        // Check if affordable
        if (this.points < upgrade.price) return false;
        
        // Purchase
        this.spendPoints(upgrade.price);
        this.purchasedUpgrades.add(upgradeId);
        
        // Apply effect
        this.applyUpgradeEffect(upgrade);
        
        return true;
    }
    
    /**
     * Applies an upgrade's effect
     * @param {Object} upgrade - The upgrade data
     */
    applyUpgradeEffect(upgrade) {
        const effect = upgrade.effect;
        
        switch (effect.type) {
            case 'clickBonus':
                this.clickBonus += effect.value;
                break;
            case 'clickMultiplier':
                this.clickMultiplier *= effect.value;
                break;
            case 'autoclickerMultiplier':
                this.autoclickerMultipliers[effect.autoclickerId] = 
                    (this.autoclickerMultipliers[effect.autoclickerId] || 1) * effect.value;
                break;
        }
    }
    
    /**
     * Checks if an upgrade can be afforded
     * @param {number} upgradeId - The upgrade ID
     * @returns {boolean} - True if affordable
     */
    canAffordUpgrade(upgradeId) {
        const upgrade = UPGRADE_DATA.find(u => u.id === upgradeId);
        if (!upgrade) return false;
        return this.points >= upgrade.price;
    }
    
    /**
     * Activates the golden cookie bonus
     * @param {number} multiplier - Bonus multiplier (default 5)
     * @param {number} duration - Duration in seconds (default 30)
     */
    activateBonus(multiplier = 5, duration = 30) {
        this.bonusMultiplier = multiplier;
        this.bonusEndTime = Date.now() + (duration * 1000);
    }
    
    /**
     * Checks if a bonus is currently active
     * @returns {boolean} - True if bonus active
     */
    isBonusActive() {
        return this.bonusMultiplier > 1 && this.bonusEndTime !== null;
    }
    
    /**
     * Gets remaining bonus time in seconds
     * @returns {number} - Seconds remaining (0 if no bonus)
     */
    getBonusTimeRemaining() {
        if (!this.bonusEndTime) return 0;
        return Math.max(0, Math.ceil((this.bonusEndTime - Date.now()) / 1000));
    }
    
    /**
     * Serializes game state for saving
     * @returns {Object} - Serializable game state
     */
    toJSON() {
        return {
            version: '1.0',
            points: this.points,
            totalPointsEarned: this.totalPointsEarned,
            clickBonus: this.clickBonus,
            clickMultiplier: this.clickMultiplier,
            autoclickers: { ...this.autoclickers },
            autoclickerMultipliers: { ...this.autoclickerMultipliers },
            purchasedUpgrades: Array.from(this.purchasedUpgrades),
            savedAt: new Date().toISOString()
        };
    }
    
    /**
     * Loads game state from saved data
     * @param {Object} data - Saved game data
     */
    fromJSON(data) {
        if (!data) return;
        
        this.points = data.points || 0;
        this.totalPointsEarned = data.totalPointsEarned || 0;
        this.clickBonus = data.clickBonus || 0;
        this.clickMultiplier = data.clickMultiplier || 1;
        
        if (data.autoclickers) {
            Object.keys(data.autoclickers).forEach(id => {
                this.autoclickers[parseInt(id)] = data.autoclickers[id];
            });
        }
        
        if (data.autoclickerMultipliers) {
            Object.keys(data.autoclickerMultipliers).forEach(id => {
                this.autoclickerMultipliers[parseInt(id)] = data.autoclickerMultipliers[id];
            });
        }
        
        if (data.purchasedUpgrades) {
            this.purchasedUpgrades = new Set(data.purchasedUpgrades);
        }
    }
    
    /**
     * Resets game to initial state
     */
    reset() {
        this.points = 0;
        this.totalPointsEarned = 0;
        this.baseClickValue = 1;
        this.clickBonus = 0;
        this.clickMultiplier = 1;
        this.bonusMultiplier = 1;
        this.bonusEndTime = null;
        
        AUTOCLICKER_DATA.forEach(ac => {
            this.autoclickers[ac.id] = 0;
            this.autoclickerMultipliers[ac.id] = 1;
        });
        
        this.purchasedUpgrades = new Set();
    }
}
