# Class Diagram - Cookie Clicker Architecture

This diagram shows all JavaScript classes and their relationships.

```mermaid
classDiagram
    direction TB

    %% Main Entry Point
    class main {
        <<module>>
        +init()
    }

    %% Core Game Class
    class Game {
        -points: number
        -totalPointsEarned: number
        -baseClickValue: number
        -clickBonus: number
        -clickMultiplier: number
        -autoclickers: Object
        -autoclickerMultipliers: Object
        -purchasedUpgrades: Set
        -bonusMultiplier: number
        -bonusEndTime: number
        -tickInterval: number
        -onTick: Function
        +start()
        +stop()
        +tick()
        +addPoints(amount)
        +spendPoints(amount): boolean
        +getClickValue(): number
        +click(): number
        +getTotalPPS(): number
        +getAutoclickerPPS(id): number
        +getAutoclickerPrice(id): number
        +buyAutoclicker(id): boolean
        +canAffordAutoclicker(id): boolean
        +getTotalAutoclickers(): number
        +isUpgradeUnlocked(id): boolean
        +isUpgradePurchased(id): boolean
        +buyUpgrade(id): boolean
        +applyUpgradeEffect(upgrade)
        +canAffordUpgrade(id): boolean
        +activateBonus(multiplier, duration)
        +isBonusActive(): boolean
        +getBonusTimeRemaining(): number
        +toJSON(): Object
        +fromJSON(data)
        +reset()
    }

    %% Cookie Click Handler
    class Cookie {
        -element: HTMLElement
        -onClick: Function
        -isAnimating: boolean
        +bindEvents()
        +handleClick(event)
        +animateClick()
        +createParticle(x, y, value)$
    }

    %% Golden Cookie Manager
    class GoldenCookie {
        -element: HTMLElement
        -onCollect: Function
        -MIN_SPAWN_DELAY: number
        -MAX_SPAWN_DELAY: number
        -VISIBLE_DURATION: number
        -spawnTimer: number
        -hideTimer: number
        -isVisible: boolean
        +bindEvents()
        +start()
        +stop()
        +scheduleNextSpawn()
        +spawn()
        +show()
        +hide()
        +collect()
        +getTimeRemaining(): number
    }

    %% Theme Manager
    class ThemeManager {
        -getGameState: Function
        -activeTheme: string
        -unlockedThemes: Set
        -onThemeChange: Function
        -onThemeUnlock: Function
        +getThemes(): Array
        +getActiveTheme(): string
        +isThemeUnlocked(themeId): boolean
        +checkUnlocks(): Array
        +setTheme(themeId): boolean
        +applyTheme(newTheme, oldTheme)
        +toJSON(): Object
        +fromJSON(data)
        +reset()
    }

    %% Storage Manager
    class Storage {
        -getState: Function
        -loadState: Function
        -autoSaveTimer: number
        -onSave: Function
        +startAutoSave()
        +stopAutoSave()
        +save(): boolean
        +load(): boolean
        +isValidSaveData(data): boolean
        +migrate(data): Object
        +hasSaveData(): boolean
        +deleteSave()
        +reset(confirmed): boolean
    }

    %% UI Manager
    class UI {
        -game: Game
        -themeManager: ThemeManager
        -elements: Object
        -onAutoclickerBuy: Function
        -onUpgradeBuy: Function
        -onThemeSelect: Function
        -onSave: Function
        -onReset: Function
        +init()
        +update()
        +updateStats()
        +renderAutoclickers()
        +updateAutoclickers()
        +renderUpgrades()
        +updateUpgrades()
        +bindThemeButtons()
        +updateThemes()
        +bindControlButtons()
        +updateBonus()
        +showSaveIndicator()
        +showThemeUnlock(theme)
        +confirmReset(): boolean
        +animatePurchase(element)
    }

    %% Data Modules
    class autoclickers {
        <<module>>
        +AUTOCLICKER_DATA: Array
        +PRICE_MULTIPLIER: number
    }

    class upgrades {
        <<module>>
        +UPGRADE_DATA: Array
    }

    class utils {
        <<module>>
        +formatNumber(num): string
        +formatNumberWithCommas(num): string
        +formatPPS(pps): string
        +debounce(func, wait): Function
        +randomInt(min, max): number
    }

    %% Data Types (for reference)
    class AutoclickerData {
        <<interface>>
        +id: number
        +name: string
        +icon: string
        +basePrice: number
        +basePPS: number
        +description: string
    }

    class UpgradeData {
        <<interface>>
        +id: number
        +name: string
        +icon: string
        +price: number
        +description: string
        +effect: EffectData
        +unlockCondition: ConditionData
    }

    class ThemeData {
        <<interface>>
        +id: string
        +name: string
        +icon: string
        +description: string
        +unlockCondition: ConditionData
        +cssClass: string
    }

    %% Relationships
    main --> Game : creates
    main --> Cookie : creates
    main --> GoldenCookie : creates
    main --> ThemeManager : creates
    main --> Storage : creates
    main --> UI : creates

    Game --> autoclickers : uses
    Game --> upgrades : uses

    GoldenCookie --> utils : uses randomInt

    ThemeManager --> ThemeData : contains
    
    UI --> Game : references
    UI --> ThemeManager : references
    UI --> autoclickers : uses
    UI --> upgrades : uses
    UI --> utils : uses formatNumber

    Storage --> Game : serializes/deserializes
    Storage --> ThemeManager : serializes/deserializes

    autoclickers --> AutoclickerData : exports
    upgrades --> UpgradeData : exports
```

## Class Descriptions

### Game
The central game state class. Manages:
- Points (current and total earned)
- Click value with bonuses and multipliers
- Autoclicker ownership and production
- Upgrade purchases and effects
- Golden cookie bonus activation
- Game loop (tick every 100ms)

### Cookie
Handles the main cookie click interaction:
- Binds mouse, touch, and keyboard events
- Triggers click animations (scale effect)
- Creates floating "+X" particles on click
- Reports click position for particle placement

### GoldenCookie
Manages the golden cookie special event:
- Spawns at random positions every 60-180 seconds
- Visible for 10 seconds before despawning
- Awards 5x production bonus for 30 seconds when clicked
- Self-schedules next spawn after collection or despawn

### ThemeManager
Handles visual theme switching:
- Tracks 3 themes: Christmas (default), Dark, Golden
- Checks unlock conditions against game state
- Applies CSS classes to document body
- Notifies UI when themes are unlocked

### Storage
Manages localStorage persistence:
- Auto-saves every 30 seconds
- Saves on page unload
- Validates and migrates save data
- Handles corrupted data gracefully

### UI
Renders and updates all DOM elements:
- Stats display (points, PPS, click power)
- Autoclicker shop with prices and counts
- Upgrade shop with unlock visibility
- Theme selector buttons
- Save/Reset control buttons
- Notifications and animations

### Data Modules

#### autoclickers.js
Exports `AUTOCLICKER_DATA` array with 8 autoclicker definitions and `PRICE_MULTIPLIER` (1.15) constant.

#### upgrades.js
Exports `UPGRADE_DATA` array with 5 upgrade definitions including effects and unlock conditions.

#### utils.js
Utility functions for number formatting, debouncing, and random number generation.

## Data Flow

```mermaid
flowchart LR
    subgraph UserInput
        A[Click Cookie]
        B[Buy Autoclicker]
        C[Buy Upgrade]
        D[Click Golden Cookie]
        E[Change Theme]
    end

    subgraph GameLogic
        G[Game]
        T[ThemeManager]
    end

    subgraph Persistence
        S[Storage]
        L[(localStorage)]
    end

    subgraph Display
        U[UI]
        DOM[DOM Elements]
    end

    A --> G
    B --> G
    C --> G
    D --> G
    E --> T

    G --> U
    T --> U
    U --> DOM

    G --> S
    T --> S
    S <--> L
```
