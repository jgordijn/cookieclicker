/**
 * GoldenCookie - Handles golden cookie spawn events and bonuses
 */

import { randomInt } from './utils.js';

export class GoldenCookie {
    /**
     * Creates a GoldenCookie manager
     * @param {HTMLElement} element - The golden cookie DOM element
     * @param {Function} onCollect - Callback when golden cookie is collected
     */
    constructor(element, onCollect) {
        this.element = element;
        this.onCollect = onCollect;
        
        // Timing constants (in milliseconds)
        this.MIN_SPAWN_DELAY = 60000;  // 60 seconds
        this.MAX_SPAWN_DELAY = 180000; // 180 seconds
        this.VISIBLE_DURATION = 10000; // 10 seconds
        
        // State
        this.spawnTimer = null;
        this.hideTimer = null;
        this.isVisible = false;
        
        this.bindEvents();
    }
    
    /**
     * Binds click events to the golden cookie
     */
    bindEvents() {
        this.element.addEventListener('click', () => this.collect());
        this.element.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.collect();
        });
    }
    
    /**
     * Starts the golden cookie spawn cycle
     */
    start() {
        this.scheduleNextSpawn();
    }
    
    /**
     * Stops the golden cookie spawn cycle
     */
    stop() {
        if (this.spawnTimer) {
            clearTimeout(this.spawnTimer);
            this.spawnTimer = null;
        }
        if (this.hideTimer) {
            clearTimeout(this.hideTimer);
            this.hideTimer = null;
        }
        this.hide();
    }
    
    /**
     * Schedules the next golden cookie spawn
     */
    scheduleNextSpawn() {
        const delay = randomInt(this.MIN_SPAWN_DELAY, this.MAX_SPAWN_DELAY);
        
        this.spawnTimer = setTimeout(() => {
            this.spawn();
        }, delay);
    }
    
    /**
     * Spawns a golden cookie at a random position
     */
    spawn() {
        // Position randomly within viewport (with padding)
        const padding = 100;
        const maxX = window.innerWidth - padding * 2;
        const maxY = window.innerHeight - padding * 2;
        
        const x = randomInt(padding, maxX);
        const y = randomInt(padding, maxY);
        
        // Position the golden cookie container
        const container = this.element.parentElement;
        if (container) {
            container.style.left = `${x}px`;
            container.style.top = `${y}px`;
        }
        
        // Show the golden cookie
        this.show();
        
        // Schedule auto-hide after visibility duration
        this.hideTimer = setTimeout(() => {
            this.hide();
            this.scheduleNextSpawn();
        }, this.VISIBLE_DURATION);
    }
    
    /**
     * Shows the golden cookie
     */
    show() {
        this.element.style.display = 'block';
        this.isVisible = true;
    }
    
    /**
     * Hides the golden cookie
     */
    hide() {
        this.element.style.display = 'none';
        this.isVisible = false;
    }
    
    /**
     * Collects the golden cookie (player clicked it)
     */
    collect() {
        if (!this.isVisible) return;
        
        // Clear hide timer
        if (this.hideTimer) {
            clearTimeout(this.hideTimer);
            this.hideTimer = null;
        }
        
        // Hide immediately
        this.hide();
        
        // Trigger callback
        if (this.onCollect) {
            this.onCollect();
        }
        
        // Schedule next spawn
        this.scheduleNextSpawn();
    }
    
    /**
     * Gets the remaining visibility time in seconds
     * @returns {number} - Seconds remaining (0 if not visible)
     */
    getTimeRemaining() {
        // This would require tracking spawn time - for now return 0
        return 0;
    }
}
