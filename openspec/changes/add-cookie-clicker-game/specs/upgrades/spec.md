## ADDED Requirements

### Requirement: Upgrade Types

The system SHALL provide exactly 5 unique upgrades for purchase.

#### Scenario: Available upgrades
- **WHEN** viewing the upgrades section
- **THEN** the following 5 upgrades SHALL be available (when unlocked):

| ID | Name                       | Price  | Effect              | Unlock Condition  |
|----|----------------------------|--------|---------------------|-------------------|
| 1  | Reinforced Index Finger    | 100    | +1 point per click  | Own 1 Cursor      |
| 2  | Carpal Tunnel Prevention   | 500    | 2x click value      | Own 10 Cursors    |
| 3  | Forwards from Grandma      | 1,000  | Grandmas 2x PPS     | Own 1 Grandma     |
| 4  | Steel-plated Rolling Pins  | 5,000  | Grandmas 2x PPS     | Own 10 Grandmas   |
| 5  | Cheap Farming Tools        | 11,000 | Bakeries 2x PPS     | Own 1 Bakery      |

### Requirement: Upgrade Unlock Conditions

The system SHALL only display upgrades whose unlock conditions have been met.

#### Scenario: Upgrade initially hidden
- **GIVEN** the player owns 0 Cursors
- **WHEN** viewing the upgrades section
- **THEN** "Reinforced Index Finger" SHALL NOT be visible

#### Scenario: Upgrade becomes visible
- **GIVEN** the player owns 0 Cursors
- **WHEN** the player purchases their first Cursor
- **THEN** "Reinforced Index Finger" SHALL become visible
- **AND** SHALL be marked as available for purchase

#### Scenario: Carpal Tunnel Prevention unlock
- **GIVEN** the player owns 9 Cursors
- **WHEN** the player purchases their 10th Cursor
- **THEN** "Carpal Tunnel Prevention" SHALL become visible

### Requirement: One-Time Purchase

Each upgrade SHALL only be purchasable once.

#### Scenario: Purchased upgrade unavailable
- **GIVEN** the player has purchased "Reinforced Index Finger"
- **WHEN** viewing the upgrades section
- **THEN** "Reinforced Index Finger" SHALL be marked as owned
- **AND** SHALL NOT be purchasable again

### Requirement: Click Value Upgrades

Certain upgrades SHALL increase the points earned per click.

#### Scenario: Reinforced Index Finger effect
- **GIVEN** the player has base click value of 1
- **WHEN** the player purchases "Reinforced Index Finger"
- **THEN** the click value SHALL become 2 (base + 1)

#### Scenario: Carpal Tunnel Prevention effect
- **GIVEN** the player has click value of 2
- **WHEN** the player purchases "Carpal Tunnel Prevention"
- **THEN** the click value SHALL become 4 (2 * 2)

#### Scenario: Stacking click upgrades
- **GIVEN** the player has base click value of 1
- **WHEN** the player purchases both click upgrades
- **THEN** the click value SHALL be (1 + 1) * 2 = 4

### Requirement: Autoclicker Multiplier Upgrades

Certain upgrades SHALL multiply the production of specific autoclicker types.

#### Scenario: Forwards from Grandma effect
- **GIVEN** the player owns 5 Grandmas producing 5 PPS total
- **WHEN** the player purchases "Forwards from Grandma"
- **THEN** Grandma production SHALL become 10 PPS

#### Scenario: Stacking Grandma upgrades
- **GIVEN** the player owns 5 Grandmas producing 5 PPS total
- **WHEN** the player purchases both Grandma upgrades
- **THEN** Grandma production SHALL become 20 PPS (5 * 2 * 2)

### Requirement: Upgrade Display

The system SHALL display each upgrade with its name, price, effect description, and status.

#### Scenario: Available upgrade display
- **GIVEN** an upgrade's unlock condition is met
- **AND** the upgrade has not been purchased
- **WHEN** viewing the upgrade
- **THEN** the display SHALL show:
  - Upgrade name
  - Price
  - Effect description
  - Visual indication it can be purchased

#### Scenario: Locked upgrade display
- **GIVEN** an upgrade's unlock condition is NOT met
- **WHEN** viewing the upgrades section
- **THEN** the upgrade SHALL NOT be displayed

#### Scenario: Owned upgrade display
- **GIVEN** an upgrade has been purchased
- **WHEN** viewing the upgrades section
- **THEN** the upgrade SHALL be displayed as owned
- **AND** SHALL show a checkmark or similar indicator
