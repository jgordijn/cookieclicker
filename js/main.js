/**
 * Cookie Clicker - Christmas Edition
 * Main Entry Point
 */

import { Game } from './Game.js';
import { Cookie } from './Cookie.js';
import { GoldenCookie } from './GoldenCookie.js';
import { ThemeManager } from './ThemeManager.js';
import { Storage } from './Storage.js';
import { UI } from './UI.js';

// Global game instances
let game;
let cookie;
let goldenCookie;
let themeManager;
let storage;
let ui;

/**
 * Initializes the game
 */
function init() {
    // Create game instance
    game = new Game();
    
    // Create theme manager
    themeManager = new ThemeManager(() => ({
        totalPointsEarned: game.totalPointsEarned,
        totalAutoclickers: game.getTotalAutoclickers()
    }));
    
    // Create storage manager
    storage = new Storage(
        () => ({
            game: game.toJSON(),
            theme: themeManager.toJSON()
        }),
        (data) => {
            if (data.game) game.fromJSON(data.game);
            if (data.theme) themeManager.fromJSON(data.theme);
        }
    );
    
    // Create UI manager
    ui = new UI(game, themeManager);
    
    // Create cookie click handler
    const cookieElement = document.getElementById('mainCookie');
    if (cookieElement) {
        cookie = new Cookie(cookieElement, (pos) => {
            const clickValue = game.click();
            Cookie.createParticle(pos.x, pos.y, clickValue);
            ui.update();
        });
    }
    
    // Create golden cookie handler
    const goldenCookieElement = document.getElementById('goldenCookie');
    if (goldenCookieElement) {
        goldenCookie = new GoldenCookie(goldenCookieElement, () => {
            game.activateBonus(5, 30);
            ui.update();
        });
    }
    
    // Wire up UI callbacks
    ui.onAutoclickerBuy = (id) => {
        if (game.buyAutoclicker(id)) {
            const card = document.querySelector(`[data-autoclicker-id="${id}"]`);
            ui.animatePurchase(card);
            ui.update();
            
            // Check for theme unlocks
            const unlocks = themeManager.checkUnlocks();
            unlocks.forEach(themeId => {
                const theme = themeManager.getThemes().find(t => t.id === themeId);
                if (theme) ui.showThemeUnlock(theme);
            });
        }
    };
    
    ui.onUpgradeBuy = (id) => {
        if (game.buyUpgrade(id)) {
            const card = document.querySelector(`[data-upgrade-id="${id}"]`);
            ui.animatePurchase(card);
            ui.update();
        }
    };
    
    ui.onThemeSelect = (themeId) => {
        if (themeManager.setTheme(themeId)) {
            ui.updateThemes();
        }
    };
    
    ui.onSave = () => {
        if (storage.save()) {
            ui.showSaveIndicator();
        }
    };
    
    ui.onReset = () => {
        if (ui.confirmReset()) {
            storage.reset(true);
        }
    };
    
    // Set up game tick callback
    game.onTick = () => {
        ui.update();
        
        // Check for theme unlocks periodically
        themeManager.checkUnlocks();
    };
    
    // Set up save indicator callback
    storage.onSave = () => {
        ui.showSaveIndicator();
    };
    
    // Load saved game
    storage.load();
    
    // Initialize UI
    ui.init();
    
    // Start game loop
    game.start();
    
    // Start golden cookie spawn cycle
    if (goldenCookie) {
        goldenCookie.start();
    }
    
    // Start auto-save
    storage.startAutoSave();
    
    console.log('Cookie Clicker Christmas Edition loaded!');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
