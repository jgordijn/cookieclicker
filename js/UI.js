/**
 * UI - Handles DOM rendering and updates
 */

import { formatNumber, formatPPS, formatNumberWithCommas } from './utils.js';
import { AUTOCLICKER_DATA } from './autoclickers.js';
import { UPGRADE_DATA } from './upgrades.js';
import { THEME_DATA } from './ThemeManager.js';

export class UI {
    /**
     * Creates a UI manager
     * @param {Game} game - The game instance
     * @param {ThemeManager} themeManager - The theme manager
     */
    constructor(game, themeManager) {
        this.game = game;
        this.themeManager = themeManager;
        
        // Cache DOM elements
        this.elements = {
            cookieCount: document.getElementById('cookieCount'),
            cps: document.getElementById('cps'),
            clickPower: document.getElementById('clickPower'),
            autoclickersList: document.querySelector('.autoclickers-list'),
            upgradesList: document.querySelector('.upgrades-list'),
            themeButtons: document.querySelectorAll('.theme-btn'),
            saveButton: document.querySelector('.btn-save'),
            resetButton: document.querySelector('.btn-reset'),
            goldenCookie: document.getElementById('goldenCookie'),
            footer: document.querySelector('.game-footer'),
            footerToggle: document.querySelector('.footer-toggle')
        };
        
        // Callbacks
        this.onAutoclickerBuy = null;
        this.onUpgradeBuy = null;
        this.onThemeSelect = null;
        this.onSave = null;
        this.onReset = null;
    }
    
    /**
     * Initializes all UI elements and event handlers
     */
    init() {
        this.renderAutoclickers();
        this.renderUpgrades();
        this.bindThemeButtons();
        this.bindControlButtons();
        this.bindFooterToggle();
        this.update();
    }
    
    /**
     * Updates all UI elements to reflect current game state
     */
    update() {
        this.updateStats();
        this.updateAutoclickers();
        this.updateUpgrades();
        this.updateThemes();
        this.updateBonus();
    }
    
    /**
     * Updates the stats display (points, PPS, click power)
     */
    updateStats() {
        const points = this.game.points;
        const pps = this.game.getTotalPPS();
        const clickValue = this.game.getClickValue();
        
        // Update cookie count
        if (this.elements.cookieCount) {
            this.elements.cookieCount.textContent = formatNumberWithCommas(points);
        }
        
        // Update PPS
        if (this.elements.cps) {
            this.elements.cps.textContent = formatPPS(pps);
        }
        
        // Update click power
        if (this.elements.clickPower) {
            this.elements.clickPower.textContent = `+${formatNumber(clickValue)}`;
        }
    }
    
    /**
     * Renders the autoclickers list
     */
    renderAutoclickers() {
        if (!this.elements.autoclickersList) return;
        
        this.elements.autoclickersList.innerHTML = AUTOCLICKER_DATA.map(ac => `
            <div class="autoclicker-card" data-autoclicker-id="${ac.id}">
                <div class="autoclicker-icon">${ac.icon}</div>
                <div class="autoclicker-info">
                    <h3 class="autoclicker-name">${ac.name}</h3>
                    <p class="autoclicker-stats">
                        <span class="owned">Owned: <strong class="owned-count">0</strong></span>
                        <span class="production">producing <strong class="production-total">0</strong>/s</span>
                    </p>
                    <p class="autoclicker-gain">
                        <span class="gain-label">+1 adds:</span>
                        <span class="gain-value">+${formatPPS(ac.basePPS)}/s</span>
                    </p>
                </div>
                <div class="autoclicker-buy">
                    <span class="buy-price">🍪 <span class="price-value">${formatNumber(ac.basePrice)}</span></span>
                </div>
            </div>
        `).join('');
        
        // Bind click events
        this.elements.autoclickersList.querySelectorAll('.autoclicker-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.autoclickerId);
                if (this.onAutoclickerBuy) {
                    this.onAutoclickerBuy(id);
                }
            });
        });
    }
    
    /**
     * Updates autoclicker display states (prices, owned counts, affordability)
     */
    updateAutoclickers() {
        if (!this.elements.autoclickersList) return;
        
        AUTOCLICKER_DATA.forEach(ac => {
            const card = this.elements.autoclickersList.querySelector(`[data-autoclicker-id="${ac.id}"]`);
            if (!card) return;
            
            const owned = this.game.autoclickers[ac.id] || 0;
            const price = this.game.getAutoclickerPrice(ac.id);
            const canAfford = this.game.canAffordAutoclicker(ac.id);
            const pps = this.game.getAutoclickerPPS(ac.id);
            const ppsGain = this.game.getAutoclickerPPSGain(ac.id);
            
            // Update owned count
            const ownedEl = card.querySelector('.owned-count');
            if (ownedEl) ownedEl.textContent = owned;
            
            // Update price
            const priceEl = card.querySelector('.price-value');
            if (priceEl) priceEl.textContent = formatNumber(price);
            
            // Update current production total
            const prodTotalEl = card.querySelector('.production-total');
            if (prodTotalEl) prodTotalEl.textContent = formatPPS(pps);
            
            // Update gain per purchase (affected by multipliers from upgrades)
            const gainEl = card.querySelector('.gain-value');
            if (gainEl) gainEl.textContent = `+${formatPPS(ppsGain)}/s`;
            
            // Update affordability styling
            card.classList.toggle('available', canAfford);
            card.classList.toggle('locked', !canAfford);
        });
    }
    
    /**
     * Renders the upgrades list
     */
    renderUpgrades() {
        if (!this.elements.upgradesList) return;
        
        this.elements.upgradesList.innerHTML = UPGRADE_DATA.map(upgrade => `
            <div class="upgrade-card" data-upgrade-id="${upgrade.id}" style="display: none;">
                <div class="upgrade-icon">${upgrade.icon}</div>
                <div class="upgrade-info">
                    <h3 class="upgrade-name">${upgrade.name}</h3>
                    <p class="upgrade-desc">${upgrade.description}</p>
                </div>
                <div class="upgrade-price">
                    <span class="price-icon">🍪</span>
                    <span class="price-value">${formatNumber(upgrade.price)}</span>
                </div>
            </div>
        `).join('');
        
        // Bind click events
        this.elements.upgradesList.querySelectorAll('.upgrade-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.upgradeId);
                if (this.onUpgradeBuy) {
                    this.onUpgradeBuy(id);
                }
            });
        });
    }
    
    /**
     * Updates upgrade display states (visibility, affordability, owned)
     */
    updateUpgrades() {
        if (!this.elements.upgradesList) return;
        
        UPGRADE_DATA.forEach(upgrade => {
            const card = this.elements.upgradesList.querySelector(`[data-upgrade-id="${upgrade.id}"]`);
            if (!card) return;
            
            const isUnlocked = this.game.isUpgradeUnlocked(upgrade.id);
            const isPurchased = this.game.isUpgradePurchased(upgrade.id);
            const canAfford = this.game.canAffordUpgrade(upgrade.id);
            
            // Show/hide based on unlock status
            card.style.display = isUnlocked ? 'flex' : 'none';
            
            // Update styling
            if (isPurchased) {
                card.classList.remove('available', 'locked');
                card.classList.add('owned');
                
                // Update price area to show "Owned"
                const priceDiv = card.querySelector('.upgrade-price');
                if (priceDiv && !priceDiv.classList.contains('owned-indicator')) {
                    priceDiv.innerHTML = '<span class="owned-check">✓</span> Owned';
                    priceDiv.classList.add('owned-indicator');
                }
            } else {
                card.classList.toggle('available', canAfford);
                card.classList.toggle('locked', !canAfford);
                card.classList.remove('owned');
            }
        });
    }
    
    /**
     * Binds theme button click events
     */
    bindThemeButtons() {
        this.elements.themeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const themeId = btn.dataset.theme;
                if (this.onThemeSelect) {
                    this.onThemeSelect(themeId);
                }
            });
        });
    }
    
    /**
     * Updates theme button states
     */
    updateThemes() {
        const activeTheme = this.themeManager.getActiveTheme();
        
        this.elements.themeButtons.forEach(btn => {
            const themeId = btn.dataset.theme;
            const isUnlocked = this.themeManager.isThemeUnlocked(themeId);
            const isActive = themeId === activeTheme;
            
            btn.classList.toggle('active', isActive);
            btn.classList.toggle('locked', !isUnlocked);
            btn.disabled = !isUnlocked;
        });
    }
    
    /**
     * Binds save and reset button events
     */
    bindControlButtons() {
        if (this.elements.saveButton) {
            this.elements.saveButton.addEventListener('click', () => {
                if (this.onSave) this.onSave();
            });
        }

        if (this.elements.resetButton) {
            this.elements.resetButton.addEventListener('click', () => {
                if (this.onReset) this.onReset();
            });
        }
    }

    /**
     * Binds footer toggle button for mobile collapsible footer
     */
    bindFooterToggle() {
        if (!this.elements.footerToggle || !this.elements.footer) return;

        // Restore saved state from localStorage
        const isExpanded = localStorage.getItem('footerExpanded') === 'true';
        if (isExpanded) {
            this.elements.footer.classList.add('expanded');
            this.elements.footerToggle.setAttribute('aria-expanded', 'true');
        }

        this.elements.footerToggle.addEventListener('click', () => {
            const footer = this.elements.footer;
            const isCurrentlyExpanded = footer.classList.contains('expanded');

            footer.classList.toggle('expanded');
            this.elements.footerToggle.setAttribute('aria-expanded', !isCurrentlyExpanded);

            // Save state to localStorage
            localStorage.setItem('footerExpanded', !isCurrentlyExpanded);
        });
    }

    /**
     * Updates the bonus indicator display
     */
    updateBonus() {
        if (!this.game.isBonusActive()) return;
        
        // Could add a bonus bar element here
        const remaining = this.game.getBonusTimeRemaining();
        const multiplier = this.game.bonusMultiplier;
        
        // For now, we update the click power display to show the bonus
        if (this.elements.clickPower) {
            const clickValue = this.game.getClickValue();
            if (this.game.isBonusActive()) {
                this.elements.clickPower.textContent = `+${formatNumber(clickValue)} (${multiplier}x!)`;
            }
        }
    }
    
    /**
     * Shows a "Game Saved" indicator
     */
    showSaveIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'save-indicator';
        indicator.textContent = 'Game Saved!';
        indicator.style.cssText = `
            position: fixed;
            bottom: 80px;
            right: 20px;
            background: rgba(34, 139, 34, 0.9);
            color: white;
            padding: 10px 20px;
            border-radius: 8px;
            font-weight: bold;
            z-index: 1000;
            animation: fadeInOut 2s ease-in-out;
        `;
        
        document.body.appendChild(indicator);
        
        setTimeout(() => {
            indicator.remove();
        }, 2000);
    }
    
    /**
     * Shows a theme unlock notification
     * @param {Object} theme - The unlocked theme
     */
    showThemeUnlock(theme) {
        const notification = document.createElement('div');
        notification.className = 'unlock-notification';
        notification.innerHTML = `
            <span class="unlock-icon">${theme.icon}</span>
            <span class="unlock-text">Theme Unlocked: ${theme.name}!</span>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #ffd700, #daa520);
            color: #333;
            padding: 15px 30px;
            border-radius: 10px;
            font-weight: bold;
            z-index: 1000;
            animation: slideDown 3s ease-in-out;
            box-shadow: 0 4px 20px rgba(255, 215, 0, 0.5);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    /**
     * Shows the reset confirmation dialog
     * @returns {boolean} - True if user confirmed
     */
    confirmReset() {
        return confirm('Are you sure you want to reset? All progress will be lost!');
    }
    
    /**
     * Animates a successful purchase
     * @param {HTMLElement} element - The purchased item's element
     */
    animatePurchase(element) {
        if (!element) return;
        
        element.style.transform = 'scale(0.95)';
        element.style.transition = 'transform 0.15s ease';
        
        setTimeout(() => {
            element.style.transform = '';
        }, 150);
    }
}
