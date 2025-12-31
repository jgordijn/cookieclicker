## ADDED Requirements

### Requirement: Theme Types

The system SHALL provide exactly 3 visual themes.

#### Scenario: Available themes
- **WHEN** viewing theme settings
- **THEN** the following themes SHALL exist:

| ID | Name    | Description                    | Unlock Condition           |
|----|---------|--------------------------------|----------------------------|
| 1  | Classic | Light theme, default colors    | Always available (default) |
| 2  | Dark    | Dark background, light text    | Earn 10,000 total points   |
| 3  | Golden  | Gold accents, luxury feel      | Own 50 total autoclickers  |

### Requirement: Theme Unlock Conditions

Themes beyond Classic SHALL be locked until their conditions are met.

#### Scenario: Classic always available
- **WHEN** the game starts for the first time
- **THEN** the Classic theme SHALL be active
- **AND** the Classic theme SHALL always be selectable

#### Scenario: Dark theme unlock
- **GIVEN** the player has earned less than 10,000 total points
- **WHEN** viewing themes
- **THEN** Dark theme SHALL be shown as locked
- **AND** display the unlock requirement

#### Scenario: Dark theme becomes available
- **WHEN** the player's total earned points reaches 10,000
- **THEN** the Dark theme SHALL become unlocked
- **AND** a notification SHALL inform the player

#### Scenario: Golden theme unlock
- **GIVEN** the player owns fewer than 50 total autoclickers
- **WHEN** viewing themes
- **THEN** Golden theme SHALL be shown as locked

#### Scenario: Golden theme becomes available
- **WHEN** the player owns 50 or more total autoclickers (sum of all types)
- **THEN** the Golden theme SHALL become unlocked

### Requirement: Theme Switching

The system SHALL allow players to switch between unlocked themes.

#### Scenario: Switch to unlocked theme
- **GIVEN** the Dark theme is unlocked
- **WHEN** the player selects the Dark theme
- **THEN** the UI SHALL immediately apply the Dark theme colors

#### Scenario: Cannot switch to locked theme
- **GIVEN** the Dark theme is locked
- **WHEN** the player attempts to select the Dark theme
- **THEN** the selection SHALL be prevented
- **AND** the unlock requirement SHALL be displayed

### Requirement: Theme Visual Changes

Each theme SHALL modify the visual appearance of the game.

#### Scenario: Classic theme appearance
- **WHEN** Classic theme is active
- **THEN** the UI SHALL use:
  - Light background (#f5f5f5)
  - Dark text (#333333)
  - Blue accent color (#4a90d9)

#### Scenario: Dark theme appearance
- **WHEN** Dark theme is active
- **THEN** the UI SHALL use:
  - Dark background (#1a1a2e)
  - Light text (#eaeaea)
  - Purple accent color (#7b68ee)

#### Scenario: Golden theme appearance
- **WHEN** Golden theme is active
- **THEN** the UI SHALL use:
  - Cream background (#fff8e7)
  - Dark brown text (#5d4e37)
  - Gold accent color (#ffd700)

### Requirement: Theme Persistence

The selected theme SHALL be saved and restored.

#### Scenario: Theme saved on change
- **WHEN** the player switches to a different theme
- **THEN** the selection SHALL be saved to localStorage

#### Scenario: Theme restored on load
- **WHEN** the game loads from a saved state
- **THEN** the previously selected theme SHALL be applied
