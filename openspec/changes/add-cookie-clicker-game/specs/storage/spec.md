## ADDED Requirements

### Requirement: Auto-Save

The system SHALL automatically save game progress at regular intervals.

#### Scenario: Periodic auto-save
- **WHEN** the game is running
- **THEN** the game state SHALL be saved to localStorage every 30 seconds

#### Scenario: Save on page unload
- **WHEN** the player closes or navigates away from the page
- **THEN** the game state SHALL be saved to localStorage before unload

### Requirement: Save Data Structure

The system SHALL save all relevant game state to localStorage.

#### Scenario: Saved data contents
- **WHEN** the game is saved
- **THEN** the following data SHALL be stored:
  - Current points (number)
  - Total points ever earned (number)
  - Owned autoclickers (object: {type: count})
  - Purchased upgrades (array of upgrade IDs)
  - Unlocked themes (array of theme IDs)
  - Active theme (theme ID)
  - Last save timestamp (ISO date string)
  - Save version (string for migration)

#### Scenario: Save format
- **WHEN** saving to localStorage
- **THEN** data SHALL be stored as JSON under key "cookieClickerSave"

### Requirement: Load Game State

The system SHALL load saved game state when the game starts.

#### Scenario: Successful load
- **GIVEN** valid save data exists in localStorage
- **WHEN** the game starts
- **THEN** the game state SHALL be restored from the save
- **AND** gameplay continues from saved state

#### Scenario: No save data
- **GIVEN** no save data exists in localStorage
- **WHEN** the game starts
- **THEN** a new game SHALL start with default values

#### Scenario: Corrupted save data
- **GIVEN** save data in localStorage is corrupted or invalid
- **WHEN** the game starts
- **THEN** a new game SHALL start with default values
- **AND** no error SHALL be shown to the player

### Requirement: Offline Progress

The system SHALL NOT calculate offline progress (points earned while game was closed).

#### Scenario: No offline points
- **GIVEN** the player had 1000 points and 10 PPS when closing the game
- **AND** 1 hour has passed
- **WHEN** the game loads
- **THEN** the player SHALL have 1000 points (not 1000 + 36000)

### Requirement: Save Version Migration

The system SHALL handle save data from older versions gracefully.

#### Scenario: Version field present
- **WHEN** saving game state
- **THEN** a "version" field SHALL be included with value "1.0"

#### Scenario: Loading old version
- **GIVEN** save data exists without a version field
- **WHEN** the game loads
- **THEN** the save data SHALL be migrated to current format
- **AND** missing fields SHALL use default values

### Requirement: Manual Save Indicator

The system SHALL provide visual feedback when the game is saved.

#### Scenario: Auto-save indicator
- **WHEN** an auto-save occurs
- **THEN** a brief "Game Saved" indicator SHALL appear
- **AND** disappear after 2 seconds

### Requirement: Reset Game Option

The system SHALL allow players to reset their progress.

#### Scenario: Reset confirmation
- **WHEN** the player clicks the reset button
- **THEN** a confirmation dialog SHALL appear
- **AND** warn that all progress will be lost

#### Scenario: Reset execution
- **GIVEN** the player confirms the reset
- **WHEN** the reset is executed
- **THEN** localStorage save data SHALL be deleted
- **AND** game state SHALL reset to initial values
- **AND** the page SHALL reload
