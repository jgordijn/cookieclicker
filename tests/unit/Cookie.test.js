import { Cookie } from '../../js/Cookie.js';
import { jest, describe, test, expect, beforeEach, afterEach } from '@jest/globals';

describe('Cookie', () => {
    let cookie;
    let mockElement;
    let mockOnClick;

    beforeEach(() => {
        jest.useFakeTimers();
        
        mockElement = {
            style: {},
            addEventListener: jest.fn()
        };
        
        mockOnClick = jest.fn();
        
        cookie = new Cookie(mockElement, mockOnClick);
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    describe('Event Binding', () => {
        test('binds click event', () => {
            expect(mockElement.addEventListener).toHaveBeenCalledWith('click', expect.any(Function));
        });

        test('binds touchend event', () => {
            expect(mockElement.addEventListener).toHaveBeenCalledWith('touchend', expect.any(Function));
        });

        test('binds keydown event for accessibility', () => {
            expect(mockElement.addEventListener).toHaveBeenCalledWith('keydown', expect.any(Function));
        });
    });

    describe('Click Handling', () => {
        test('handleClick calls onClick callback with position', () => {
            const event = { clientX: 100, clientY: 200 };
            
            cookie.handleClick(event);
            
            expect(mockOnClick).toHaveBeenCalledWith({ x: 100, y: 200 });
        });

        test('handleClick triggers animation', () => {
            const event = { clientX: 100, clientY: 200 };
            
            cookie.handleClick(event);
            
            expect(mockElement.style.transform).toBe('scale(0.95)');
        });
    });

    describe('Animation', () => {
        test('animateClick scales down then resets', () => {
            cookie.animateClick();
            
            expect(mockElement.style.transform).toBe('scale(0.95)');
            
            jest.advanceTimersByTime(100);
            
            expect(mockElement.style.transform).toBe('');
        });

        test('animateClick prevents double animation', () => {
            cookie.animateClick();
            cookie.animateClick(); // Should be ignored
            
            expect(cookie.isAnimating).toBe(true);
            
            jest.advanceTimersByTime(100);
            
            expect(cookie.isAnimating).toBe(false);
        });
    });

    describe('Particle Creation', () => {
        beforeEach(() => {
            // Create container for particles
            document.body.innerHTML = '';
        });

        test('createParticle adds element to body', () => {
            Cookie.createParticle(100, 200, 5);
            
            const particle = document.querySelector('.click-particle');
            expect(particle).not.toBeNull();
        });

        test('createParticle positions at click location', () => {
            Cookie.createParticle(100, 200, 5);
            
            const particle = document.querySelector('.click-particle');
            expect(particle.style.left).toBe('80px');
            expect(particle.style.top).toBe('180px');
        });

        test('createParticle displays value', () => {
            Cookie.createParticle(100, 200, 5);
            
            const particle = document.querySelector('.click-particle');
            expect(particle.textContent).toBe('+5');
        });

        test('createParticle floors decimal values', () => {
            Cookie.createParticle(100, 200, 5.7);
            
            const particle = document.querySelector('.click-particle');
            expect(particle.textContent).toBe('+5');
        });

        test('createParticle removes itself after 1 second', () => {
            Cookie.createParticle(100, 200, 5);
            
            expect(document.querySelector('.click-particle')).not.toBeNull();
            
            jest.advanceTimersByTime(1000);
            
            expect(document.querySelector('.click-particle')).toBeNull();
        });
    });

    describe('Keyboard Handling', () => {
        test('Enter key triggers click', () => {
            // Get the keydown handler
            const keydownCall = mockElement.addEventListener.mock.calls.find(
                call => call[0] === 'keydown'
            );
            const handler = keydownCall[1];
            
            // Create mock event
            const mockEvent = {
                key: 'Enter',
                preventDefault: jest.fn()
            };
            
            // Mock getBoundingClientRect
            mockElement.getBoundingClientRect = () => ({
                left: 0,
                top: 0,
                width: 200,
                height: 200
            });
            
            handler(mockEvent);
            
            expect(mockEvent.preventDefault).toHaveBeenCalled();
            expect(mockOnClick).toHaveBeenCalled();
        });

        test('Space key triggers click', () => {
            const keydownCall = mockElement.addEventListener.mock.calls.find(
                call => call[0] === 'keydown'
            );
            const handler = keydownCall[1];
            
            const mockEvent = {
                key: ' ',
                preventDefault: jest.fn()
            };
            
            mockElement.getBoundingClientRect = () => ({
                left: 0,
                top: 0,
                width: 200,
                height: 200
            });
            
            handler(mockEvent);
            
            expect(mockOnClick).toHaveBeenCalled();
        });

        test('Other keys do not trigger click', () => {
            const keydownCall = mockElement.addEventListener.mock.calls.find(
                call => call[0] === 'keydown'
            );
            const handler = keydownCall[1];
            
            const mockEvent = {
                key: 'a',
                preventDefault: jest.fn()
            };
            
            handler(mockEvent);
            
            expect(mockOnClick).not.toHaveBeenCalled();
        });
    });

    describe('Touch Handling', () => {
        test('touchend triggers click with touch coordinates', () => {
            const touchendCall = mockElement.addEventListener.mock.calls.find(
                call => call[0] === 'touchend'
            );
            const handler = touchendCall[1];
            
            const mockEvent = {
                preventDefault: jest.fn(),
                changedTouches: [{
                    clientX: 150,
                    clientY: 250
                }]
            };
            
            handler(mockEvent);
            
            expect(mockEvent.preventDefault).toHaveBeenCalled();
            expect(mockOnClick).toHaveBeenCalledWith({ x: 150, y: 250 });
        });
    });
});
