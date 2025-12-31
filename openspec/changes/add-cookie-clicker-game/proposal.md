# Change: Cookie Clicker Game Implementation

## Why

This project implements a Cookie Clicker game as an exam solution for 2nd year Software Developer students at Techniek College Rotterdam. The game demonstrates JavaScript, HTML, CSS, and Bootstrap skills while meeting all curriculum requirements.

## What Changes

- **NEW**: Complete browser-based Cookie Clicker game
- **NEW**: Core gameplay with clickable cookie and points system
- **NEW**: 8 purchasable autoclicker types with exponential pricing
- **NEW**: 5 unique upgrades with unlock conditions
- **NEW**: Golden cookie special events
- **NEW**: 3 unlockable themes
- **NEW**: localStorage persistence for game progress
- **NEW**: Bootstrap 5 responsive UI
- **NEW**: Unit tests (75% coverage minimum)
- **NEW**: Playwright E2E tests
- **NEW**: Activity diagram and class diagram documentation

## Impact

- Affected specs: All specs are new (greenfield project)
- Affected code: Creates new project structure with:
  - `index.html` - Main entry point
  - `css/styles.css` - Custom styles
  - `js/*.js` - Game logic modules
  - `tests/unit/*.test.js` - Jest unit tests
  - `tests/e2e/*.spec.js` - Playwright E2E tests
  - `docs/` - Diagrams

## Tech Stack

- HTML5
- CSS3
- Bootstrap 5 (CSS framework requirement)
- Vanilla JavaScript (ES6+ modules)
- Jest (unit testing)
- Playwright (E2E testing)

## Acceptance Criteria

Per the project requirements document:
- [x] Clickable cookie with points
- [x] Points display with points-per-second
- [x] 8 different autoclicker types
- [x] 5 unique upgrades
- [x] Purchase overview
- [x] Visual effects (animations)
- [x] Special events (golden cookie)
- [x] Themes and unlocks (3 themes)
- [x] localStorage persistence
- [x] Bootstrap CSS framework
- [x] Unit tests (75% coverage) - achieved 94%+
- [x] E2E tests with Playwright - 24/24 passing
- [x] Activity diagram
- [x] Class diagram
