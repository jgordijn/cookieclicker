<!-- OPENSPEC:START -->
# OpenSpec Instructions

These instructions are for AI assistants working in this project.

Always open `@/openspec/AGENTS.md` when the request:
- Mentions planning or proposals (words like proposal, spec, change, plan)
- Introduces new capabilities, breaking changes, architecture shifts, or big performance/security work
- Sounds ambiguous and you need the authoritative spec before coding

Use `@/openspec/AGENTS.md` to learn:
- How to create and apply change proposals
- Spec format and conventions
- Project structure and guidelines

Keep this managed block so 'openspec update' can refresh the instructions.

<!-- OPENSPEC:END -->

# Cookie Clicker Game - AI Assistant Guide

## Project Overview

This is a Cookie Clicker browser game, created as an exam solution for 2nd year Software Developer students at Techniek College Rotterdam. The project demonstrates JavaScript, HTML, CSS, and Bootstrap skills.

## Tech Stack

- **HTML5** - Structure
- **CSS3** - Styling with CSS variables for theming
- **Bootstrap 5** - CSS framework (loaded via CDN)
- **Vanilla JavaScript** - ES6+ modules for game logic
- **Jest** - Unit testing (75% minimum coverage)
- **Playwright** - End-to-end testing

## Project Structure

```
cookieclicker/
├── index.html              # Main entry point
├── css/
│   └── styles.css          # Custom styles + theme variables
├── js/
│   ├── main.js             # Entry point, initialization
│   ├── Game.js             # Game state class
│   ├── Cookie.js           # Cookie click handling
│   ├── Autoclicker.js      # Autoclicker class
│   ├── autoclickers.js     # Autoclicker data (8 types)
│   ├── Upgrade.js          # Upgrade class
│   ├── upgrades.js         # Upgrade data (5 types)
│   ├── GoldenCookie.js     # Special event handling
│   ├── ThemeManager.js     # Theme switching
│   ├── Storage.js          # localStorage save/load
│   ├── UI.js               # DOM rendering
│   └── utils.js            # Number formatting utilities
├── assets/
│   └── images/             # Cookie and autoclicker images
├── tests/
│   ├── unit/               # Jest unit tests
│   └── e2e/                # Playwright E2E tests
├── docs/
│   ├── activity-diagram.png
│   └── class-diagram.png
├── package.json
├── jest.config.js
└── playwright.config.js
```

## Running the Project

### Start the Game
```bash
# Option 1: Simple HTTP server (Python)
python3 -m http.server 8080

# Option 2: Node.js http-server
npx http-server -p 8080

# Then open http://localhost:8080 in browser
```

### Running Tests

```bash
# Install dependencies first
npm install

# Run unit tests
npm test

# Run unit tests with coverage report
npm run test:coverage

# Run E2E tests (game must be running on localhost:8080)
npm run test:e2e

# Run E2E tests in headed mode (visible browser)
npm run test:e2e:headed
```

## Game Mechanics Summary

### Core Gameplay
- Click cookie to earn points (1 point per click initially)
- Buy autoclickers to generate passive points per second (PPS)
- Buy upgrades to boost click value or autoclicker production

### Autoclickers (8 types)
| Name | Base Price | Base PPS |
|------|------------|----------|
| Cursor | 15 | 0.1 |
| Grandma | 100 | 1 |
| Bakery | 1,100 | 8 |
| Mine | 12,000 | 47 |
| Factory | 130,000 | 260 |
| Bank | 1,400,000 | 1,400 |
| Temple | 20,000,000 | 7,800 |
| Wizard Tower | 330,000,000 | 44,000 |

**Price Formula**: `basePrice * 1.15^owned`

### Upgrades (5 types)
| Name | Price | Effect | Unlock |
|------|-------|--------|--------|
| Reinforced Index Finger | 100 | +1 click | 1 Cursor |
| Carpal Tunnel Prevention | 500 | 2x click | 10 Cursors |
| Forwards from Grandma | 1,000 | Grandmas 2x | 1 Grandma |
| Steel-plated Rolling Pins | 5,000 | Grandmas 2x | 10 Grandmas |
| Cheap Farming Tools | 11,000 | Bakeries 2x | 1 Bakery |

### Special Events
- **Golden Cookie**: Spawns randomly every 60-180 seconds
- Visible for 10 seconds
- Clicking gives 5x production bonus for 30 seconds

### Themes (3)
| Theme | Unlock Condition |
|-------|------------------|
| Classic | Default |
| Dark | 10,000 total points earned |
| Golden | 50 total autoclickers owned |

## OpenSpec Change Tracking

Active change proposal: `add-cookie-clicker-game`

View specs and tasks:
```bash
openspec show add-cookie-clicker-game
openspec list
```

## Key Implementation Notes

1. **No frameworks** - Pure vanilla JavaScript with ES6 modules
2. **Bootstrap 5 required** - Loaded via CDN, no custom build
3. **localStorage persistence** - Auto-save every 30 seconds
4. **75% test coverage** - Enforced via Jest configuration
5. **Responsive design** - Must work on mobile devices
