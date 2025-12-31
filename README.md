# Cookie Clicker - Christmas Edition

A browser-based Cookie Clicker game built with vanilla JavaScript, HTML5, CSS3, and Bootstrap 5.

## Features

- Click the cookie to earn points
- Purchase 8 different autoclickers for passive income
- Unlock 5 upgrades to boost production
- Catch golden cookies for temporary bonuses
- 3 unlockable themes (Christmas, Dark, Golden)
- Auto-save to localStorage every 30 seconds
- Responsive design for desktop and mobile

## Requirements

- Node.js 18+ (for running tests)
- Python 3.x (for local development server) or any HTTP server
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

1. Clone or download the project:
   ```bash
   cd cookieclicker
   ```

2. Install dependencies (for testing only):
   ```bash
   npm install
   ```

3. Install Playwright browsers (for E2E tests):
   ```bash
   npx playwright install
   ```

## Running the Game

### Option 1: Python HTTP Server (recommended)
```bash
npm start
```
Then open http://localhost:8080 in your browser.

### Option 2: Node.js HTTP Server
```bash
npx http-server -p 8080
```

### Option 3: Any HTTP Server
Serve the project root directory on any port and open `index.html`.

> **Note**: The game must be served via HTTP(S) due to ES6 module imports. Opening `index.html` directly from the filesystem will not work.

## Running Tests

### Unit Tests (Jest)
```bash
# Run all unit tests
npm test

# Run with coverage report
npm run test:coverage

# Run in watch mode
npm run test:watch
```

### E2E Tests (Playwright)
```bash
# Start the game server first (in a separate terminal)
npm start

# Run E2E tests (headless)
npm run test:e2e

# Run E2E tests with visible browser
npm run test:e2e:headed
```

## Project Structure

```
cookieclicker/
├── index.html              # Main HTML entry point
├── css/
│   └── styles.css          # Custom styles + CSS variables for themes
├── js/
│   ├── main.js             # Entry point, wires everything together
│   ├── Game.js             # Core game state management
│   ├── Cookie.js           # Cookie click handling + animations
│   ├── autoclickers.js     # Autoclicker data (8 types)
│   ├── upgrades.js         # Upgrade data (5 types)
│   ├── GoldenCookie.js     # Golden cookie spawn events
│   ├── ThemeManager.js     # Theme switching + unlock conditions
│   ├── Storage.js          # localStorage save/load
│   ├── UI.js               # DOM rendering + updates
│   └── utils.js            # Number formatting utilities
├── tests/
│   ├── unit/               # Jest unit tests
│   └── e2e/                # Playwright E2E tests
├── docs/
│   ├── activity-diagram.md # Game flow diagram (Mermaid)
│   └── class-diagram.md    # Class relationship diagram (Mermaid)
├── package.json
├── jest.config.js
└── playwright.config.js
```

## Game Mechanics

### Autoclickers

| Name | Base Price | Base PPS | Description |
|------|------------|----------|-------------|
| Cursor | 15 | 0.1 | Autoclicks once every 10 seconds |
| Grandma | 100 | 1 | A nice grandma to bake cookies |
| Bakery | 1,100 | 8 | Produces delicious cookies |
| Mine | 12,000 | 47 | Mines out cookie dough |
| Factory | 130,000 | 260 | Mass produces cookies |
| Bank | 1,400,000 | 1,400 | Generates cookies from interest |
| Temple | 20,000,000 | 7,800 | Converts prayers into cookies |
| Wizard Tower | 330,000,000 | 44,000 | Conjures cookies through magic |

**Price Formula**: `basePrice * 1.15^owned`

### Upgrades

| Name | Price | Effect | Unlock Condition |
|------|-------|--------|------------------|
| Reinforced Index Finger | 100 | +1 cookie per click | Own 1 Cursor |
| Carpal Tunnel Prevention | 500 | 2x click power | Own 10 Cursors |
| Forwards from Grandma | 1,000 | Grandmas 2x efficient | Own 1 Grandma |
| Steel-plated Rolling Pins | 5,000 | Grandmas 2x efficient | Own 10 Grandmas |
| Cheap Farming Tools | 11,000 | Bakeries 2x efficient | Own 1 Bakery |

### Golden Cookie

- Spawns randomly every 60-180 seconds
- Visible for 10 seconds before disappearing
- Clicking awards a 5x production bonus for 30 seconds

### Themes

| Theme | Icon | Unlock Condition |
|-------|------|------------------|
| Christmas | Default | Always available |
| Dark | 10,000 total points earned |
| Golden | 50 total autoclickers owned |

## Test Coverage

- **Unit Tests**: 171 tests, 94%+ line coverage
- **E2E Tests**: 24 tests covering all major user flows

## Tech Stack

- **HTML5** - Structure
- **CSS3** - Styling with CSS custom properties for theming
- **Bootstrap 5** - UI framework (loaded via CDN)
- **Vanilla JavaScript** - ES6 modules, no framework dependencies
- **Jest** - Unit testing
- **Playwright** - End-to-end testing

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT
