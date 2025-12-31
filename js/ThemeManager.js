/**
 * ThemeManager - Handles theme switching and unlock conditions
 */

export const THEME_DATA = [
    {
        id: 'christmas',
        name: 'Christmas',
        icon: '🎄',
        description: 'Festive holiday theme',
        unlockCondition: null, // Always available
        cssClass: 'theme-christmas'
    },
    {
        id: 'dark',
        name: 'Dark',
        icon: '🌙',
        description: 'Dark background, light text',
        unlockCondition: {
            type: 'totalPoints',
            value: 10000
        },
        cssClass: 'theme-dark'
    },
    {
        id: 'golden',
        name: 'Golden',
        icon: '⭐',
        description: 'Gold accents, luxury feel',
        unlockCondition: {
            type: 'totalAutoclickers',
            value: 50
        },
        cssClass: 'theme-golden'
    }
];

export class ThemeManager {
    /**
     * Creates a ThemeManager
     * @param {Function} getGameState - Function that returns current game state
     */
    constructor(getGameState) {
        this.getGameState = getGameState;
        this.activeTheme = 'christmas'; // Default theme
        this.unlockedThemes = new Set(['christmas']);
        this.onThemeChange = null;
        this.onThemeUnlock = null;
    }
    
    /**
     * Gets all theme data
     * @returns {Array} - Array of theme objects
     */
    getThemes() {
        return THEME_DATA;
    }
    
    /**
     * Gets the currently active theme ID
     * @returns {string} - Active theme ID
     */
    getActiveTheme() {
        return this.activeTheme;
    }
    
    /**
     * Checks if a theme is unlocked
     * @param {string} themeId - The theme ID
     * @returns {boolean} - True if unlocked
     */
    isThemeUnlocked(themeId) {
        const theme = THEME_DATA.find(t => t.id === themeId);
        if (!theme) return false;
        
        // No unlock condition means always available
        if (!theme.unlockCondition) return true;
        
        // Check cached unlock status
        if (this.unlockedThemes.has(themeId)) return true;
        
        // Check condition
        const gameState = this.getGameState();
        const condition = theme.unlockCondition;
        
        let unlocked = false;
        
        switch (condition.type) {
            case 'totalPoints':
                unlocked = gameState.totalPointsEarned >= condition.value;
                break;
            case 'totalAutoclickers':
                unlocked = gameState.totalAutoclickers >= condition.value;
                break;
        }
        
        // Cache unlock status
        if (unlocked) {
            this.unlockedThemes.add(themeId);
        }
        
        return unlocked;
    }
    
    /**
     * Checks all themes for new unlocks
     * @returns {Array} - Array of newly unlocked theme IDs
     */
    checkUnlocks() {
        const newUnlocks = [];
        
        THEME_DATA.forEach(theme => {
            if (!this.unlockedThemes.has(theme.id) && this.isThemeUnlocked(theme.id)) {
                newUnlocks.push(theme.id);
                
                if (this.onThemeUnlock) {
                    this.onThemeUnlock(theme);
                }
            }
        });
        
        return newUnlocks;
    }
    
    /**
     * Switches to a theme if unlocked
     * @param {string} themeId - The theme ID
     * @returns {boolean} - True if switch successful
     */
    setTheme(themeId) {
        if (!this.isThemeUnlocked(themeId)) {
            return false;
        }
        
        const oldTheme = this.activeTheme;
        this.activeTheme = themeId;
        
        // Apply theme CSS class to body
        this.applyTheme(themeId, oldTheme);
        
        if (this.onThemeChange) {
            this.onThemeChange(themeId);
        }
        
        return true;
    }
    
    /**
     * Applies theme CSS classes to the document
     * @param {string} newTheme - New theme ID
     * @param {string} oldTheme - Previous theme ID
     */
    applyTheme(newTheme, oldTheme) {
        const body = document.body;
        
        // Remove old theme class
        if (oldTheme) {
            const oldData = THEME_DATA.find(t => t.id === oldTheme);
            if (oldData) {
                body.classList.remove(oldData.cssClass);
            }
        }
        
        // Add new theme class
        const newData = THEME_DATA.find(t => t.id === newTheme);
        if (newData) {
            body.classList.add(newData.cssClass);
        }
    }
    
    /**
     * Serializes theme state for saving
     * @returns {Object} - Serializable state
     */
    toJSON() {
        return {
            activeTheme: this.activeTheme,
            unlockedThemes: Array.from(this.unlockedThemes)
        };
    }
    
    /**
     * Loads theme state from saved data
     * @param {Object} data - Saved theme data
     */
    fromJSON(data) {
        if (!data) return;
        
        if (data.unlockedThemes) {
            this.unlockedThemes = new Set(data.unlockedThemes);
        }
        
        if (data.activeTheme && this.isThemeUnlocked(data.activeTheme)) {
            this.setTheme(data.activeTheme);
        }
    }
    
    /**
     * Resets to default state
     */
    reset() {
        this.activeTheme = 'christmas';
        this.unlockedThemes = new Set(['christmas']);
        this.applyTheme('christmas', null);
    }
}
