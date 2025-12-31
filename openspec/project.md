# Project Context

## Purpose

Cookie Clicker browser game - an exam solution for 2nd year Software Developer students at Techniek College Rotterdam. Demonstrates proficiency in JavaScript, HTML, CSS, and Bootstrap.

## Tech Stack

- HTML5
- CSS3 with CSS variables for theming
- Bootstrap 5 (CDN)
- Vanilla JavaScript (ES6+ modules)
- Jest (unit testing)
- Playwright (E2E testing)

## Project Conventions

### Code Style

- ES6+ JavaScript with modules (`import`/`export`)
- Classes for game entities (Game, Autoclicker, Upgrade, etc.)
- Separation of data (autoclickers.js, upgrades.js) from logic (Autoclicker.js, Upgrade.js)
- camelCase for variables and functions
- PascalCase for classes
- Descriptive names, no abbreviations except common ones (PPS = points per second)

### Architecture Patterns

- **Module pattern**: Each class in its own file
- **MVC-like separation**: Game.js (model), UI.js (view), main.js (controller)
- **Data-driven**: Autoclicker and upgrade definitions are pure data objects
- **Event-driven**: User interactions trigger game state updates

### Testing Strategy

- **Unit tests (Jest)**: 75% minimum coverage
  - Game state calculations
  - Price formulas
  - Upgrade unlock conditions
  - Save/load serialization
- **E2E tests (Playwright)**: User flow validation
  - Cookie clicking
  - Purchasing autoclickers/upgrades
  - Upgrade availability conditions
  - Persistence across page reload

### Git Workflow

- Feature branches for new work
- Commits should be atomic and descriptive
- Run tests before committing

## Domain Context

### Game Mechanics

- **Points**: Primary currency, earned by clicking or autoclickers
- **PPS (Points Per Second)**: Passive income from autoclickers
- **Click Value**: Points earned per click (base 1, modified by upgrades)
- **Autoclickers**: Generate PPS automatically, price increases exponentially
- **Upgrades**: One-time purchases that boost click value or autoclicker production
- **Golden Cookie**: Random special event giving temporary 5x bonus
- **Themes**: Visual customization unlocked by achievements

### Key Formulas

- Autoclicker price: `basePrice * 1.15^owned`
- Total PPS: Sum of (autoclicker.count * autoclicker.basePPS * upgradeMultiplier)
- Click value: (baseClickValue + clickBonuses) * clickMultiplier

## Important Constraints

1. **No JavaScript frameworks** - Must use vanilla JS only
2. **Bootstrap required** - CSS framework requirement from curriculum
3. **Browser-only** - No backend, all state in localStorage
4. **75% test coverage** - Enforced requirement
5. **Responsive design** - Must work on mobile

## External Dependencies

- Bootstrap 5 (CDN): https://cdn.jsdelivr.net/npm/bootstrap@5/dist/css/bootstrap.min.css
- No other external runtime dependencies
- Dev dependencies: Jest, Playwright
