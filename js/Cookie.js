/**
 * Cookie - Handles cookie click interactions and animations
 */

export class Cookie {
    /**
     * Creates a Cookie instance
     * @param {HTMLElement} cookieElement - The clickable cookie element
     * @param {Function} onClick - Callback when cookie is clicked, receives click position
     */
    constructor(cookieElement, onClick) {
        this.element = cookieElement;
        this.onClick = onClick;
        this.isAnimating = false;
        
        this.bindEvents();
    }
    
    /**
     * Binds click and touch events to the cookie
     */
    bindEvents() {
        // Mouse click
        this.element.addEventListener('click', (e) => this.handleClick(e));
        
        // Touch support for mobile
        this.element.addEventListener('touchend', (e) => {
            e.preventDefault();
            const touch = e.changedTouches[0];
            this.handleClick({
                clientX: touch.clientX,
                clientY: touch.clientY
            });
        });
        
        // Keyboard accessibility
        this.element.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const rect = this.element.getBoundingClientRect();
                this.handleClick({
                    clientX: rect.left + rect.width / 2,
                    clientY: rect.top + rect.height / 2
                });
            }
        });
    }
    
    /**
     * Handles a click on the cookie
     * @param {Object} event - Event or position object with clientX/clientY
     */
    handleClick(event) {
        // Trigger callback
        if (this.onClick) {
            this.onClick({
                x: event.clientX,
                y: event.clientY
            });
        }
        
        // Play click animation
        this.animateClick();
    }
    
    /**
     * Plays the cookie click animation (scale down then up)
     */
    animateClick() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        this.element.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            this.element.style.transform = '';
            this.isAnimating = false;
        }, 100);
    }
    
    /**
     * Creates a floating "+X" particle at the click position
     * @param {number} x - X coordinate
     * @param {number} y - Y coordinate
     * @param {number} value - The value to display
     */
    static createParticle(x, y, value) {
        const particle = document.createElement('div');
        particle.className = 'click-particle';
        particle.textContent = `+${Math.floor(value)}`;
        particle.style.left = `${x - 20}px`;
        particle.style.top = `${y - 20}px`;
        document.body.appendChild(particle);
        
        // Remove after animation completes
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}
