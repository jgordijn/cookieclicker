import { formatNumber, formatNumberWithCommas, formatPPS, debounce, randomInt } from '../../js/utils.js';
import { jest, describe, test, expect, beforeEach, afterEach } from '@jest/globals';

describe('formatNumber', () => {
    test('formats small numbers without abbreviation', () => {
        expect(formatNumber(0)).toBe('0');
        expect(formatNumber(1)).toBe('1');
        expect(formatNumber(999)).toBe('999');
    });

    test('formats thousands with K suffix', () => {
        expect(formatNumber(1000)).toBe('1.00K');
        expect(formatNumber(1234)).toBe('1.23K');
        expect(formatNumber(12345)).toBe('12.3K');
        expect(formatNumber(123456)).toBe('123K');
        expect(formatNumber(999999)).toBe('999K');
    });

    test('formats millions with M suffix', () => {
        expect(formatNumber(1000000)).toBe('1.00M');
        expect(formatNumber(1234567)).toBe('1.23M');
        expect(formatNumber(12345678)).toBe('12.3M');
        expect(formatNumber(123456789)).toBe('123M');
    });

    test('formats billions with B suffix', () => {
        expect(formatNumber(1000000000)).toBe('1.00B');
        expect(formatNumber(1234567890)).toBe('1.23B');
    });

    test('formats trillions with T suffix', () => {
        expect(formatNumber(1000000000000)).toBe('1.00T');
        expect(formatNumber(1234567890123)).toBe('1.23T');
    });

    test('handles decimal numbers by flooring', () => {
        expect(formatNumber(1.9)).toBe('1');
        expect(formatNumber(999.9)).toBe('999');
    });
});

describe('formatNumberWithCommas', () => {
    test('formats numbers with comma separators', () => {
        expect(formatNumberWithCommas(0)).toBe('0');
        expect(formatNumberWithCommas(999)).toBe('999');
        expect(formatNumberWithCommas(1000)).toBe('1,000');
        expect(formatNumberWithCommas(1234567)).toBe('1,234,567');
    });

    test('floors decimal numbers', () => {
        expect(formatNumberWithCommas(1234.56)).toBe('1,234');
    });
});

describe('formatPPS', () => {
    test('formats small PPS with one decimal', () => {
        expect(formatPPS(0)).toBe('0.0');
        expect(formatPPS(0.1)).toBe('0.1');
        expect(formatPPS(1.5)).toBe('1.5');
        expect(formatPPS(9.9)).toBe('9.9');
    });

    test('uses formatNumber for PPS >= 10', () => {
        expect(formatPPS(10)).toBe('10');
        expect(formatPPS(100)).toBe('100');
        expect(formatPPS(1000)).toBe('1.00K');
    });
});

describe('debounce', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    test('delays function execution', () => {
        const mockFn = jest.fn();
        const debouncedFn = debounce(mockFn, 100);

        debouncedFn();
        expect(mockFn).not.toHaveBeenCalled();

        jest.advanceTimersByTime(100);
        expect(mockFn).toHaveBeenCalledTimes(1);
    });

    test('only executes once for multiple rapid calls', () => {
        const mockFn = jest.fn();
        const debouncedFn = debounce(mockFn, 100);

        debouncedFn();
        debouncedFn();
        debouncedFn();

        jest.advanceTimersByTime(100);
        expect(mockFn).toHaveBeenCalledTimes(1);
    });

    test('passes arguments to the debounced function', () => {
        const mockFn = jest.fn();
        const debouncedFn = debounce(mockFn, 100);

        debouncedFn('arg1', 'arg2');
        jest.advanceTimersByTime(100);

        expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
    });
});

describe('randomInt', () => {
    test('returns integer within range', () => {
        for (let i = 0; i < 100; i++) {
            const result = randomInt(1, 10);
            expect(result).toBeGreaterThanOrEqual(1);
            expect(result).toBeLessThanOrEqual(10);
            expect(Number.isInteger(result)).toBe(true);
        }
    });

    test('can return min and max values', () => {
        const results = new Set();
        for (let i = 0; i < 1000; i++) {
            results.add(randomInt(1, 3));
        }
        expect(results.has(1)).toBe(true);
        expect(results.has(2)).toBe(true);
        expect(results.has(3)).toBe(true);
    });

    test('works with same min and max', () => {
        expect(randomInt(5, 5)).toBe(5);
    });
});
