# Activity Diagram - Cookie Clicker Game Flow

This diagram shows the main game flow and user interactions.

```mermaid
flowchart TD
    subgraph Init["Game Initialization"]
        A[Page Load] --> B{Saved Game Exists?}
        B -->|Yes| C[Load Save Data]
        B -->|No| D[Initialize New Game]
        C --> E[Restore Game State]
        D --> E
        E --> F[Initialize UI]
        F --> G[Start Game Loop]
        G --> H[Start Auto-Save Timer]
        H --> I[Start Golden Cookie Timer]
    end

    subgraph GameLoop["Game Loop (100ms tick)"]
        I --> J[Calculate PPS]
        J --> K[Add Points from Autoclickers]
        K --> L{Bonus Active?}
        L -->|Yes| M{Bonus Expired?}
        M -->|Yes| N[Deactivate Bonus]
        M -->|No| O[Keep Bonus]
        L -->|No| O
        N --> P[Update UI]
        O --> P
        P --> J
    end

    subgraph UserActions["User Actions"]
        Q[Click Cookie] --> R[Calculate Click Value]
        R --> S[Add Points]
        S --> T[Show Click Animation]
        T --> U[Show Floating Number]
        U --> V[Update Display]

        W[Buy Autoclicker] --> X{Can Afford?}
        X -->|Yes| Y[Deduct Points]
        Y --> Z[Add Autoclicker]
        Z --> AA[Update Price]
        AA --> AB[Check Upgrade Unlocks]
        AB --> AC[Update UI]
        X -->|No| AD[Show Disabled]

        AE[Buy Upgrade] --> AF{Unlocked & Affordable?}
        AF -->|Yes| AG[Deduct Points]
        AG --> AH[Mark as Purchased]
        AH --> AI[Apply Effect]
        AI --> AJ[Update UI]
        AF -->|No| AK[Cannot Purchase]

        AL[Click Golden Cookie] --> AM[Activate 5x Bonus]
        AM --> AN[Set 30s Timer]
        AN --> AO[Schedule Next Spawn]
        AO --> AP[Update UI]

        AQ[Change Theme] --> AR{Theme Unlocked?}
        AR -->|Yes| AS[Apply Theme CSS]
        AS --> AT[Save Preference]
        AR -->|No| AU[Show Lock Message]

        AV[Click Save] --> AW[Save to localStorage]
        AW --> AX[Show Save Indicator]

        AY[Click Reset] --> AZ{Confirm?}
        AZ -->|Yes| BA[Clear localStorage]
        BA --> BB[Reload Page]
        AZ -->|No| BC[Cancel]
    end

    subgraph Persistence["Auto-Save (30s interval)"]
        BD[Timer Tick] --> BE[Serialize Game State]
        BE --> BF[Save to localStorage]
        BF --> BG[Show Save Indicator]
    end

    subgraph GoldenCookie["Golden Cookie Cycle"]
        BH[Wait 60-180s] --> BI[Spawn Golden Cookie]
        BI --> BJ[Show for 10s]
        BJ --> BK{Clicked?}
        BK -->|Yes| BL[Award Bonus]
        BK -->|No| BM[Despawn]
        BL --> BH
        BM --> BH
    end
```

## Flow Description

### Initialization
1. When the page loads, check if saved game data exists in localStorage
2. Load existing save or create new game with default values
3. Initialize the UI with current game state
4. Start the game loop (ticks every 100ms)
5. Start auto-save timer (saves every 30 seconds)
6. Start golden cookie spawn timer

### Game Loop
- Runs every 100ms (10 times per second)
- Calculates total PPS from all autoclickers
- Adds PPS/10 points each tick
- Checks if active bonus has expired
- Updates UI to reflect current state

### User Interactions
- **Cookie Click**: Adds points based on click value, shows animation
- **Buy Autoclicker**: Deducts points, increases autoclicker count, recalculates PPS
- **Buy Upgrade**: One-time purchase, applies permanent effect
- **Golden Cookie**: Temporary 5x multiplier for 30 seconds
- **Theme Selection**: Changes visual appearance if theme is unlocked
- **Save/Reset**: Manual save or full reset with confirmation
