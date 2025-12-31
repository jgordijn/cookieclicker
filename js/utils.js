/**
 * Utility functions for Cookie Clicker
 */

/**
 * Formats a number with abbreviations for large values
 * @param {number} num - The number to format
 * @returns {string} - Formatted string (e.g., "1.23M")
 */
export function formatNumber(num) {
    if (num < 1000) {
        return Math.floor(num).toString();
    }
    
    const abbreviations = [
        { value: 1e12, suffix: 'T' },
        { value: 1e9, suffix: 'B' },
        { value: 1e6, suffix: 'M' },
        { value: 1e3, suffix: 'K' }
    ];
    
    for (const abbr of abbreviations) {
        if (num >= abbr.value) {
            const formatted = num / abbr.value;
            // Show 3 significant digits
            if (formatted >= 100) {
                return Math.floor(formatted) + abbr.suffix;
            } else if (formatted >= 10) {
                return formatted.toFixed(1) + abbr.suffix;
            } else {
                return formatted.toFixed(2) + abbr.suffix;
            }
        }
    }
    
    return Math.floor(num).toString();
}

/**
 * Formats a number with commas for readability
 * @param {number} num - The number to format
 * @returns {string} - Formatted string (e.g., "1,234,567")
 */
export function formatNumberWithCommas(num) {
    return Math.floor(num).toLocaleString();
}

/**
 * Formats points per second with decimal precision
 * @param {number} pps - Points per second
 * @returns {string} - Formatted string
 */
export function formatPPS(pps) {
    if (pps < 10) {
        return pps.toFixed(1);
    }
    return formatNumber(pps);
}

/**
 * Creates a debounced version of a function
 * @param {Function} func - The function to debounce
 * @param {number} wait - The debounce wait time in milliseconds
 * @returns {Function} - The debounced function
 */
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Generates a random integer between min and max (inclusive)
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} - Random integer
 */
export function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
