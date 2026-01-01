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

// App version - update this when deploying new versions
const APP_VERSION = '1.1.0';

// Global game instances
let game;
let cookie;
let goldenCookie;
let themeManager;
let storage;
let ui;

/**
 * Register service worker for cache management
 */
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('[App] ServiceWorker registered:', registration.scope);

                // Check for updates periodically (every 60 seconds)
                setInterval(() => {
                    registration.update();
                }, 60000);

                // Handle updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    console.log('[App] New ServiceWorker installing...');

                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            // New version available
                            console.log('[App] New version available!');
                            showUpdateNotification();
                        }
                    });
                });
            })
            .catch((error) => {
                console.error('[App] ServiceWorker registration failed:', error);
            });

        // Listen for messages from service worker
        navigator.serviceWorker.addEventListener('message', (event) => {
            if (event.data && event.data.type === 'CACHE_UPDATED') {
                console.log('[App] Cache updated to version:', event.data.version);
            }
        });

        // Handle controller change (new service worker took over)
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            console.log('[App] New ServiceWorker activated, reloading...');
            window.location.reload();
        });
    }
}

/**
 * Show update notification to user
 */
function showUpdateNotification() {
    // Create update notification element
    const notification = document.createElement('div');
    notification.id = 'update-notification';
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            z-index: 10000;
            font-family: 'Nunito', sans-serif;
            text-align: center;
            max-width: 90%;
        ">
            <p style="margin: 0 0 10px 0; font-weight: bold;">New version available!</p>
            <button id="update-btn" style="
                background: white;
                color: #28a745;
                border: none;
                padding: 8px 20px;
                border-radius: 5px;
                cursor: pointer;
                font-weight: bold;
                margin-right: 10px;
            ">Update Now</button>
            <button id="dismiss-btn" style="
                background: transparent;
                color: white;
                border: 1px solid white;
                padding: 8px 20px;
                border-radius: 5px;
                cursor: pointer;
            ">Later</button>
        </div>
    `;

    document.body.appendChild(notification);

    // Handle update button click
    document.getElementById('update-btn').addEventListener('click', () => {
        // Tell service worker to skip waiting and activate new version
        if (navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
        }
        // Force reload to get new content
        window.location.reload(true);
    });

    // Handle dismiss button click
    document.getElementById('dismiss-btn').addEventListener('click', () => {
        notification.remove();
    });
}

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

    // Register service worker for cache management (important for Safari mobile)
    registerServiceWorker();

    console.log('Cookie Clicker Christmas Edition loaded! Version:', APP_VERSION);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
