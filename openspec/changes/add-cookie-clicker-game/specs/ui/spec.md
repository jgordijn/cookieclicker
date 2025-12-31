## ADDED Requirements

### Requirement: Responsive Layout

The system SHALL use Bootstrap 5 for responsive layout.

#### Scenario: Desktop layout
- **WHEN** viewport width is >= 992px
- **THEN** the layout SHALL display:
  - Left column: Cookie area (clicking zone)
  - Middle column: Stats and upgrades
  - Right column: Shop (autoclickers)

#### Scenario: Tablet layout
- **WHEN** viewport width is 768px - 991px
- **THEN** the layout SHALL stack appropriately with Bootstrap grid

#### Scenario: Mobile layout
- **WHEN** viewport width is < 768px
- **THEN** all sections SHALL stack vertically

### Requirement: Cookie Display Area

The system SHALL have a dedicated area for the clickable cookie.

#### Scenario: Cookie visibility
- **WHEN** viewing the game
- **THEN** a large cookie image SHALL be prominently displayed
- **AND** the cookie SHALL be clearly clickable (cursor: pointer)

#### Scenario: Cookie size
- **WHEN** viewing on desktop
- **THEN** the cookie SHALL be approximately 200x200 pixels

### Requirement: Click Animation

The system SHALL provide visual feedback when the cookie is clicked.

#### Scenario: Cookie bounce effect
- **WHEN** the player clicks the cookie
- **THEN** the cookie SHALL briefly scale down then back up
- **AND** the animation SHALL complete in ~100ms

#### Scenario: Floating number effect
- **WHEN** the player clicks the cookie
- **THEN** a "+X" text (where X is click value) SHALL appear
- **AND** float upward from the click position
- **AND** fade out over ~1 second

### Requirement: Stats Panel

The system SHALL display game statistics clearly.

#### Scenario: Stats display
- **WHEN** viewing the stats panel
- **THEN** the following SHALL be visible:
  - Current points (large, prominent)
  - Points per second
  - Points per click
  - Total points earned (all time)
  - Total autoclickers owned

### Requirement: Shop Interface

The system SHALL display purchasable autoclickers in a shop panel.

#### Scenario: Shop layout
- **WHEN** viewing the shop
- **THEN** each autoclicker SHALL be displayed as a row/card with:
  - Icon or visual representation
  - Name
  - Owned count
  - Current price
  - PPS per unit
  - Buy button

#### Scenario: Affordable items
- **GIVEN** the player can afford an autoclicker
- **WHEN** viewing the shop
- **THEN** the buy button SHALL be enabled
- **AND** the item SHALL have normal styling

#### Scenario: Unaffordable items
- **GIVEN** the player cannot afford an autoclicker
- **WHEN** viewing the shop
- **THEN** the buy button SHALL be disabled
- **AND** the item SHALL have dimmed/grayed styling

### Requirement: Upgrades Interface

The system SHALL display available upgrades in a dedicated section.

#### Scenario: Upgrade display
- **WHEN** viewing the upgrades section
- **THEN** each unlocked upgrade SHALL show:
  - Name
  - Price
  - Effect description
  - Purchase button (if not owned)
  - Owned indicator (if purchased)

#### Scenario: Compact upgrade display
- **GIVEN** screen space is limited
- **WHEN** displaying upgrades
- **THEN** upgrades MAY be shown as icons with tooltip descriptions

### Requirement: Theme Selector

The system SHALL provide a UI for selecting themes.

#### Scenario: Theme selector location
- **WHEN** viewing the game
- **THEN** a theme selector SHALL be accessible (e.g., settings icon or dropdown)

#### Scenario: Theme selector display
- **WHEN** opening the theme selector
- **THEN** all themes SHALL be listed
- **AND** locked themes SHALL show their unlock conditions
- **AND** the active theme SHALL be highlighted

### Requirement: Golden Cookie Display

The system SHALL display golden cookies when they spawn.

#### Scenario: Golden cookie appearance
- **WHEN** a golden cookie spawns
- **THEN** it SHALL appear as an overlay on the game
- **AND** have a distinct golden appearance
- **AND** animate (pulse/glow) to attract attention

#### Scenario: Golden cookie click target
- **WHEN** a golden cookie is visible
- **THEN** it SHALL be clickable
- **AND** have a larger click target area for usability

### Requirement: Bonus Indicator

The system SHALL display active bonus status prominently.

#### Scenario: Bonus bar display
- **WHEN** a golden cookie bonus is active
- **THEN** a bonus indicator SHALL appear showing:
  - "5x BONUS ACTIVE"
  - Countdown timer (seconds remaining)
  - Progress bar showing time remaining

### Requirement: Purchase Feedback

The system SHALL provide feedback when purchases are made.

#### Scenario: Successful purchase animation
- **WHEN** the player successfully purchases an autoclicker or upgrade
- **THEN** visual feedback SHALL be provided (e.g., brief highlight, particle effect)
- **AND** the relevant counters SHALL update immediately

### Requirement: Accessibility

The system SHALL follow basic accessibility guidelines.

#### Scenario: Keyboard navigation
- **WHEN** using keyboard navigation
- **THEN** all interactive elements SHALL be focusable
- **AND** have visible focus indicators

#### Scenario: Color contrast
- **WHEN** displaying text
- **THEN** text SHALL meet WCAG AA contrast requirements
- **AND** important information SHALL not rely on color alone
