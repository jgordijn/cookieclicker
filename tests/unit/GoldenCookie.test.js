import { GoldenCookie } from '../../js/GoldenCookie.js';
import { jest, describe, test, expect, beforeEach, afterEach } from '@jest/globals';

describe('GoldenCookie', () => {
    let goldenCookie;
    let mockElement;
    let mockContainer;
    let mockOnCollect;

    beforeEach(() => {
        jest.useFakeTimers();
        
        mockContainer = {
            style: {}
        };
        
        mockElement = {
            style: { display: 'none' },
            parentElement: mockContainer,
            addEventListener: jest.fn()
        };
        
        mockOnCollect = jest.fn();
        
        goldenCookie = new GoldenCookie(mockElement, mockOnCollect);
    });

    afterEach(() => {
        goldenCookie.stop();
        jest.useRealTimers();
    });

    describe('Initialization', () => {
        test('binds click events', () => {
            expect(mockElement.addEventListener).toHaveBeenCalledWith('click', expect.any(Function));
            expect(mockElement.addEventListener).toHaveBeenCalledWith('touchend', expect.any(Function));
        });

        test('starts not visible', () => {
            expect(goldenCookie.isVisible).toBe(false);
        });
    });

    describe('Spawn Timing', () => {
        test('schedules spawn on start', () => {
            goldenCookie.start();
            
            expect(goldenCookie.spawnTimer).not.toBeNull();
        });

        test('spawns within expected time range', () => {
            // Mock Math.random to return a predictable value (0.5 = 120s delay)
            const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.5);
            
            goldenCookie.start();
            
            // With random = 0.5: delay = 60000 + 0.5 * (180000 - 60000) = 120000ms
            jest.advanceTimersByTime(119999);
            expect(goldenCookie.isVisible).toBe(false);
            
            jest.advanceTimersByTime(1);
            expect(goldenCookie.isVisible).toBe(true);
            
            mockRandom.mockRestore();
        });

        test('despawns after 10 seconds', () => {
            goldenCookie.spawn();
            
            expect(goldenCookie.isVisible).toBe(true);
            
            jest.advanceTimersByTime(10000);
            
            expect(goldenCookie.isVisible).toBe(false);
        });

        test('schedules next spawn after despawn', () => {
            goldenCookie.spawn();
            
            jest.advanceTimersByTime(10000);
            
            expect(goldenCookie.spawnTimer).not.toBeNull();
        });
    });

    describe('Show/Hide', () => {
        test('show makes element visible', () => {
            goldenCookie.show();
            
            expect(mockElement.style.display).toBe('block');
            expect(goldenCookie.isVisible).toBe(true);
        });

        test('hide makes element invisible', () => {
            goldenCookie.show();
            goldenCookie.hide();
            
            expect(mockElement.style.display).toBe('none');
            expect(goldenCookie.isVisible).toBe(false);
        });
    });

    describe('Collection', () => {
        test('collect triggers onCollect callback', () => {
            goldenCookie.spawn();
            
            goldenCookie.collect();
            
            expect(mockOnCollect).toHaveBeenCalled();
        });

        test('collect hides golden cookie', () => {
            goldenCookie.spawn();
            
            goldenCookie.collect();
            
            expect(goldenCookie.isVisible).toBe(false);
        });

        test('collect does nothing if not visible', () => {
            goldenCookie.collect();
            
            expect(mockOnCollect).not.toHaveBeenCalled();
        });

        test('collect cancels hide timer', () => {
            goldenCookie.spawn();
            const originalTimer = goldenCookie.hideTimer;
            
            goldenCookie.collect();
            
            expect(goldenCookie.hideTimer).toBeNull();
        });

        test('collect schedules next spawn', () => {
            goldenCookie.spawn();
            
            goldenCookie.collect();
            
            expect(goldenCookie.spawnTimer).not.toBeNull();
        });
    });

    describe('Stop', () => {
        test('stop clears all timers', () => {
            goldenCookie.start();
            goldenCookie.spawn();
            
            goldenCookie.stop();
            
            expect(goldenCookie.spawnTimer).toBeNull();
            expect(goldenCookie.hideTimer).toBeNull();
        });

        test('stop hides golden cookie', () => {
            goldenCookie.spawn();
            
            goldenCookie.stop();
            
            expect(goldenCookie.isVisible).toBe(false);
        });
    });

    describe('Positioning', () => {
        test('spawn positions within viewport', () => {
            // Mock window dimensions
            Object.defineProperty(window, 'innerWidth', { value: 1000, writable: true });
            Object.defineProperty(window, 'innerHeight', { value: 800, writable: true });
            
            goldenCookie.spawn();
            
            // Container should have position set
            expect(mockContainer.style.left).toBeDefined();
            expect(mockContainer.style.top).toBeDefined();
        });
    });
});
