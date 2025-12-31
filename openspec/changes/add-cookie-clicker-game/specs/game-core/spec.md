## ADDED Requirements

### Requirement: Cookie Clicking

The system SHALL provide a clickable cookie that awards points when clicked.

#### Scenario: Player clicks cookie
- **WHEN** the player clicks on the cookie
- **THEN** the player's points increase by the current click value
- **AND** a visual click animation is displayed

#### Scenario: Initial click value
- **GIVEN** the game has just started
- **WHEN** no upgrades have been purchased
- **THEN** each click SHALL award 1 point

### Requirement: Points Display

The system SHALL display the player's current points and points-per-second (PPS) at all times.

#### Scenario: Points counter visibility
- **WHEN** the game is running
- **THEN** the current point total is displayed prominently
- **AND** the points-per-second rate is displayed below the total

#### Scenario: Large number formatting
- **WHEN** the player has more than 999,999 points
- **THEN** the display SHALL use abbreviations (K, M, B, T)
- **AND** show 3 significant digits (e.g., "1.23M")

### Requirement: Game Loop

The system SHALL run a continuous game loop that updates the game state.

#### Scenario: Points accumulation from autoclickers
- **GIVEN** the player owns autoclickers producing X points per second
- **WHEN** the game loop ticks (every 100ms)
- **THEN** the player's points SHALL increase by X/10

#### Scenario: UI update frequency
- **WHEN** the game loop ticks
- **THEN** all UI elements reflecting game state SHALL update

### Requirement: Points Per Second Calculation

The system SHALL calculate total points per second based on all owned autoclickers and active bonuses.

#### Scenario: Base PPS calculation
- **GIVEN** the player owns multiple autoclickers
- **WHEN** calculating total PPS
- **THEN** the system SHALL sum each autoclicker's (count * basePPS * upgradeMultiplier)

#### Scenario: Bonus multiplier applied
- **GIVEN** a golden cookie bonus is active with 5x multiplier
- **WHEN** calculating total PPS
- **THEN** the base PPS SHALL be multiplied by the bonus multiplier
