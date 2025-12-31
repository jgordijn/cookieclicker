# Implementation Tasks

## 1. Project Setup

- [x] 1.1 Create project directory structure
- [x] 1.2 Create `index.html` with Bootstrap 5 CDN links
- [x] 1.3 Create `css/styles.css` with CSS variables for theming
- [x] 1.4 Create `package.json` with Jest and Playwright dependencies
- [x] 1.5 Configure `jest.config.js` for ES modules
- [x] 1.6 Configure `playwright.config.js` for E2E tests
- [x] 1.7 Create `.gitignore` file
- [x] 1.8 Find or create cookie image assets (cookie.png, golden-cookie.png) - Using emoji icons
- [x] 1.9 Create autoclicker icon assets (8 icons) - Using emoji icons

## 2. Core Game Engine

- [x] 2.1 Create `js/Game.js` - Game state class
  - [x] Points tracking (current, total earned)
  - [x] Click value calculation
  - [x] PPS calculation
  - [x] Game loop (tick function)
- [x] 2.2 Create `js/main.js` - Entry point and initialization
- [x] 2.3 Create `js/utils.js` - Number formatting utilities (K, M, B, T)
- [x] 2.4 **Unit Test**: Game.test.js - Points and PPS calculation

## 3. Cookie Clicking

- [x] 3.1 Create `js/Cookie.js` - Cookie click handler
  - [x] Click event binding
  - [x] Points awarding based on click value
  - [x] Animation trigger
- [x] 3.2 Implement cookie click animation (CSS + JS)
- [x] 3.3 Implement floating "+X" numbers on click

## 4. Autoclickers

- [x] 4.1 Create `js/autoclickers.js` - Autoclicker data definitions (8 types)
- [x] 4.2 Autoclicker logic in Game.js (no separate Autoclicker.js needed)
  - [x] Price calculation (exponential formula)
  - [x] Purchase logic
  - [x] PPS contribution calculation
- [x] 4.3 **Unit Test**: Game.test.js - Price calculation formula
- [x] 4.4 **Unit Test**: Game.test.js - PPS contribution with multipliers

## 5. Upgrades

- [x] 5.1 Create `js/upgrades.js` - Upgrade data definitions (5 types)
- [x] 5.2 Upgrade logic in Game.js (no separate Upgrade.js needed)
  - [x] Unlock condition checking
  - [x] Purchase logic (one-time)
  - [x] Effect application (click multiplier, autoclicker multiplier)
- [x] 5.3 **Unit Test**: Game.test.js - Unlock condition evaluation
- [x] 5.4 **Unit Test**: Game.test.js - Effect application (click value changes)
- [x] 5.5 **Unit Test**: Game.test.js - Effect application (autoclicker multipliers)

## 6. Special Events

- [x] 6.1 Create `js/GoldenCookie.js` - Golden cookie handler
  - [x] Random spawn timer (60-180 seconds)
  - [x] 10-second visibility duration
  - [x] Click handler with bonus activation
- [x] 6.2 Implement bonus multiplier system (5x for 30 seconds)
- [x] 6.3 Create golden cookie CSS animations (pulsing glow)
- [x] 6.4 **Unit Test**: GoldenCookie.test.js - Bonus multiplier calculation

## 7. Themes

- [x] 7.1 Create `js/ThemeManager.js` - Theme management
  - [x] Theme definitions (3 themes)
  - [x] Unlock condition checking
  - [x] Theme switching via CSS variables
- [x] 7.2 Define CSS variables for each theme in `styles.css`
- [x] 7.3 **Unit Test**: ThemeManager.test.js - Unlock conditions

## 8. Persistence (localStorage)

- [x] 8.1 Create `js/Storage.js` - Save/load functionality
  - [x] Save game state to localStorage
  - [x] Load game state from localStorage
  - [x] Handle corrupted/missing data gracefully
  - [x] Auto-save timer (30 seconds)
  - [x] Save on page unload
- [x] 8.2 Implement reset game functionality with confirmation
- [x] 8.3 **Unit Test**: Storage.test.js - Serialize/deserialize game state
- [x] 8.4 **Unit Test**: Storage.test.js - Handle corrupted data

## 9. User Interface

- [x] 9.1 Create `js/UI.js` - DOM manipulation and rendering
- [x] 9.2 Implement stats panel (points, PPS, click value)
- [x] 9.3 Implement shop panel (autoclickers list)
- [x] 9.4 Implement upgrades panel
- [x] 9.5 Implement purchase overview section
- [x] 9.6 Implement theme selector UI
- [x] 9.7 Implement bonus indicator bar
- [x] 9.8 Implement "Game Saved" indicator
- [x] 9.9 Style disabled/affordable shop items

## 10. Visual Polish

- [x] 10.1 Add purchase feedback animations
- [x] 10.2 Add hover effects on interactive elements
- [x] 10.3 Ensure responsive layout works on mobile
- [x] 10.4 Add focus states for accessibility
- [x] 10.5 Verify color contrast for all themes

## 11. E2E Testing (Playwright)

- [x] 11.1 Create `tests/e2e/cookie-click.spec.js` - Cookie clicking flow
- [x] 11.2 Create `tests/e2e/autoclicker-purchase.spec.js` - Buy autoclicker flow
- [x] 11.3 Create `tests/e2e/upgrade-purchase.spec.js` - Buy upgrade flow
- [x] 11.4 Create `tests/e2e/upgrade-availability.spec.js` - Upgrades appear when conditions met
- [x] 11.5 Create `tests/e2e/persistence.spec.js` - Save/load verification

## 12. Documentation

- [x] 12.1 Create activity diagram (game flow)
- [x] 12.2 Create class diagram (all JavaScript classes)
- [x] 12.3 Write README.md with setup and run instructions

## 13. Final Verification

- [x] 13.1 Run all unit tests - verify 75% coverage minimum (**achieved 94%+**)
- [x] 13.2 Run all E2E tests - verify all pass (**24/24 tests passing**)
- [x] 13.3 Manual testing of all features (core features verified working)
- [x] 13.4 Cross-browser testing (Chrome, Firefox, Safari)
- [x] 13.5 Mobile responsiveness testing

---

## Test Coverage Requirements

### Unit Tests (Jest) - Minimum 75% coverage

| File | Tests | Coverage |
|------|-------|----------|
| Game.js | Initial state, addPoints, tick, getTotalPPS | 95.04% |
| autoclickers.js | Price formula (multiple scenarios), PPS calculation | 100% |
| upgrades.js | Unlock conditions (all 5), effect application | 100% |
| Storage.js | Serialize, deserialize, corrupted data handling | 94.33% |
| ThemeManager.js | Unlock conditions (all 3) | 100% |
| GoldenCookie.js | Bonus multiplier calculation | 94% |
| Cookie.js | Click handling, animations, keyboard/touch events | 100% |
| utils.js | Number formatting, debounce | 95.65% |
| UI.js | DOM rendering, updates, callbacks | 100% |

**Overall: 94%+ line coverage (171 tests passing)**

### E2E Tests (Playwright)

| Test File | Flow Tested | Status |
|-----------|-------------|--------|
| cookie-click.spec.js | Click cookie, points increase, animation plays | 5/5 passing |
| autoclicker-purchase.spec.js | Buy autoclicker, points decrease, PPS increases | 6/6 passing |
| upgrade-purchase.spec.js | Buy upgrade, effect applies, marked as owned | 4/4 passing |
| upgrade-availability.spec.js | Upgrade hidden until condition met | 3/3 passing |
| persistence.spec.js | Save game, reload page, progress restored | 6/6 passing |

**Total: 24/24 E2E tests passing**

---

## Deliverables Checklist

- [x] Clickable cookie with points system
- [x] Points display with PPS
- [x] 8 autoclicker types
- [x] 5 unique upgrades
- [x] Purchase overview
- [x] Visual effects (animations)
- [x] Golden cookie special event
- [x] 3 unlockable themes
- [x] localStorage persistence
- [x] Bootstrap 5 CSS framework
- [x] Unit tests (75%+ coverage) - **achieved 94%+**
- [x] E2E tests (Playwright) - **24/24 tests passing**
- [x] Activity diagram
- [x] Class diagram
