## ADDED Requirements

### Requirement: Golden Cookie Spawn

The system SHALL spawn golden cookies at random intervals as special events.

#### Scenario: Random spawn interval
- **WHEN** the game is running
- **THEN** a golden cookie SHALL spawn randomly between 60-180 seconds after the previous one despawned or was clicked

#### Scenario: First spawn
- **WHEN** the game starts
- **THEN** the first golden cookie SHALL spawn between 60-180 seconds after game start

### Requirement: Golden Cookie Appearance

The golden cookie SHALL be visually distinct and attention-grabbing.

#### Scenario: Visual appearance
- **WHEN** a golden cookie spawns
- **THEN** it SHALL appear with:
  - A golden/shimmering color
  - A pulsing or glowing animation
  - Random position on screen (within visible area)

#### Scenario: Duration
- **WHEN** a golden cookie spawns
- **THEN** it SHALL remain visible for exactly 10 seconds
- **AND** then disappear if not clicked

### Requirement: Golden Cookie Click Reward

Clicking a golden cookie SHALL activate a temporary bonus.

#### Scenario: Click activates bonus
- **WHEN** the player clicks on a golden cookie
- **THEN** the golden cookie disappears immediately
- **AND** a 5x production bonus is activated for 30 seconds

#### Scenario: Bonus effect on PPS
- **GIVEN** the player has 10 PPS
- **WHEN** a golden cookie bonus is active
- **THEN** the effective PPS SHALL be 50

#### Scenario: Bonus effect on clicks
- **GIVEN** the player has click value of 2
- **WHEN** a golden cookie bonus is active
- **THEN** each click SHALL award 10 points (2 * 5)

### Requirement: Bonus Timer Display

The system SHALL display when a bonus is active and its remaining duration.

#### Scenario: Active bonus indicator
- **WHEN** a golden cookie bonus is active
- **THEN** the UI SHALL display:
  - A visual indicator that a bonus is active
  - The remaining time in seconds
  - The multiplier (5x)

#### Scenario: Bonus expiration
- **WHEN** the bonus duration expires
- **THEN** the bonus indicator disappears
- **AND** production returns to normal rate
- **AND** a new golden cookie spawn timer begins

### Requirement: Bonus Stacking Prevention

The system SHALL NOT allow multiple golden cookie bonuses to stack.

#### Scenario: Clicking during active bonus
- **GIVEN** a golden cookie bonus is currently active
- **WHEN** another golden cookie appears and is clicked
- **THEN** the bonus timer SHALL reset to 30 seconds
- **AND** the multiplier SHALL remain at 5x (not increase)
