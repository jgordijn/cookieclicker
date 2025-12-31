## ADDED Requirements

### Requirement: Autoclicker Types

The system SHALL provide exactly 8 different autoclicker types for purchase.

#### Scenario: Available autoclickers
- **WHEN** viewing the shop
- **THEN** the following 8 autoclickers SHALL be available:

| ID | Name         | Base Price | Base PPS |
|----|--------------|------------|----------|
| 1  | Cursor       | 15         | 0.1      |
| 2  | Grandma      | 100        | 1        |
| 3  | Bakery       | 1,100      | 8        |
| 4  | Mine         | 12,000     | 47       |
| 5  | Factory      | 130,000    | 260      |
| 6  | Bank         | 1,400,000  | 1,400    |
| 7  | Temple       | 20,000,000 | 7,800    |
| 8  | Wizard Tower | 330,000,000| 44,000   |

### Requirement: Autoclicker Pricing

The system SHALL calculate autoclicker prices using an exponential formula.

#### Scenario: Price calculation formula
- **GIVEN** an autoclicker with basePrice B
- **AND** the player owns N of this autoclicker
- **WHEN** calculating the next purchase price
- **THEN** the price SHALL be: floor(B * 1.15^N)

#### Scenario: First purchase price
- **GIVEN** the player owns 0 Cursors
- **WHEN** viewing the Cursor price
- **THEN** the price SHALL be 15 points

#### Scenario: Second purchase price
- **GIVEN** the player owns 1 Cursor (basePrice 15)
- **WHEN** viewing the Cursor price
- **THEN** the price SHALL be floor(15 * 1.15) = 17 points

#### Scenario: Tenth purchase price
- **GIVEN** the player owns 9 Cursors
- **WHEN** viewing the Cursor price
- **THEN** the price SHALL be floor(15 * 1.15^9) = 59 points

### Requirement: Autoclicker Purchase

The system SHALL allow players to purchase autoclickers when they have sufficient points.

#### Scenario: Successful purchase
- **GIVEN** the player has 100 points
- **AND** a Grandma costs 100 points
- **WHEN** the player clicks buy on Grandma
- **THEN** the player's points decrease by 100
- **AND** the player owns 1 Grandma
- **AND** the player's PPS increases by 1

#### Scenario: Insufficient funds
- **GIVEN** the player has 50 points
- **AND** a Grandma costs 100 points
- **WHEN** the player attempts to buy a Grandma
- **THEN** the purchase SHALL be rejected
- **AND** the buy button SHALL be visually disabled

### Requirement: Autoclicker Display

The system SHALL display each autoclicker with its name, owned count, price, and production rate.

#### Scenario: Shop item display
- **WHEN** viewing an autoclicker in the shop
- **THEN** the display SHALL show:
  - Autoclicker name
  - Number currently owned
  - Current purchase price
  - Production per second per unit
  - Total production from this type

### Requirement: Points Per Second Contribution

Each autoclicker SHALL contribute to the total points per second based on quantity owned and upgrades.

#### Scenario: Single autoclicker PPS
- **GIVEN** the player owns 5 Grandmas (1 PPS each)
- **AND** no Grandma upgrades are active
- **WHEN** calculating Grandma contribution
- **THEN** the contribution SHALL be 5 PPS

#### Scenario: Upgraded autoclicker PPS
- **GIVEN** the player owns 5 Grandmas (1 PPS each)
- **AND** a 2x Grandma upgrade is active
- **WHEN** calculating Grandma contribution
- **THEN** the contribution SHALL be 10 PPS
