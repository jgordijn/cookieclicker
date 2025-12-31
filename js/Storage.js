/**
 * Storage - Handles localStorage save/load functionality
 */

const STORAGE_KEY = 'cookieClickerSave';
const AUTO_SAVE_INTERVAL = 30000; // 30 seconds

export class Storage {
    /**
     * Creates a Storage manager
     * @param {Function} getState - Function that returns current game state
     * @param {Function} loadState - Function to load state into game
     */
    constructor(getState, loadState) {
        this.getState = getState;
        this.loadState = loadState;
        this.autoSaveTimer = null;
        this.onSave = null; // Callback for save indicator
    }
    
    /**
     * Starts the auto-save timer
     */
    startAutoSave() {
        this.stopAutoSave();
        
        this.autoSaveTimer = setInterval(() => {
            this.save();
        }, AUTO_SAVE_INTERVAL);
        
        // Save on page unload
        window.addEventListener('beforeunload', () => {
            this.save();
        });
    }
    
    /**
     * Stops the auto-save timer
     */
    stopAutoSave() {
        if (this.autoSaveTimer) {
            clearInterval(this.autoSaveTimer);
            this.autoSaveTimer = null;
        }
    }
    
    /**
     * Saves the current game state to localStorage
     * @returns {boolean} - True if save successful
     */
    save() {
        try {
            const state = this.getState();
            const json = JSON.stringify(state);
            localStorage.setItem(STORAGE_KEY, json);
            
            if (this.onSave) {
                this.onSave();
            }
            
            return true;
        } catch (e) {
            console.error('Failed to save game:', e);
            return false;
        }
    }
    
    /**
     * Loads game state from localStorage
     * @returns {boolean} - True if load successful
     */
    load() {
        try {
            const json = localStorage.getItem(STORAGE_KEY);
            
            if (!json) {
                // No save data exists
                return false;
            }
            
            const data = JSON.parse(json);
            
            // Validate basic structure
            if (!this.isValidSaveData(data)) {
                console.warn('Invalid save data structure');
                return false;
            }
            
            // Migrate if needed
            const migratedData = this.migrate(data);
            
            // Load into game
            this.loadState(migratedData);
            
            return true;
        } catch (e) {
            console.error('Failed to load game:', e);
            return false;
        }
    }
    
    /**
     * Validates that save data has required structure
     * @param {Object} data - The data to validate
     * @returns {boolean} - True if valid
     */
    isValidSaveData(data) {
        if (!data || typeof data !== 'object') return false;
        
        // Check for nested game object with points
        if (data.game && typeof data.game.points === 'number') {
            return true;
        }
        
        // Legacy format: points at top level
        if (typeof data.points === 'number') {
            return true;
        }
        
        return false;
    }
    
    /**
     * Migrates old save data to current format
     * @param {Object} data - The save data
     * @returns {Object} - Migrated data
     */
    migrate(data) {
        // Handle nested format (current)
        if (data.game) {
            // Already in new format
            return data;
        }
        
        // Legacy format: points at top level - wrap in game object
        const migratedData = {
            game: {
                version: data.version || '1.0',
                points: data.points || 0,
                totalPointsEarned: data.totalPointsEarned || data.points || 0,
                clickBonus: data.clickBonus || 0,
                clickMultiplier: data.clickMultiplier || 1,
                autoclickers: data.autoclickers || {},
                autoclickerMultipliers: data.autoclickerMultipliers || {},
                purchasedUpgrades: data.purchasedUpgrades || []
            },
            theme: data.theme || {
                activeTheme: 'christmas',
                unlockedThemes: ['christmas']
            }
        };
        
        return migratedData;
    }
    
    /**
     * Checks if save data exists
     * @returns {boolean} - True if save exists
     */
    hasSaveData() {
        return localStorage.getItem(STORAGE_KEY) !== null;
    }
    
    /**
     * Deletes all save data
     */
    deleteSave() {
        localStorage.removeItem(STORAGE_KEY);
    }
    
    /**
     * Resets the game (deletes save and reloads)
     * @param {boolean} confirmed - Whether user confirmed the reset
     */
    reset(confirmed = false) {
        if (!confirmed) {
            return false;
        }
        
        this.deleteSave();
        window.location.reload();
        return true;
    }
}
