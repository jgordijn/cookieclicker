/**
 * Upgrade data definitions
 * Contains the 5 upgrade types with their effects and unlock conditions
 */

export const UPGRADE_DATA = [
    {
        id: 1,
        name: 'Reinforced Index Finger',
        icon: '👆',
        price: 100,
        description: '+1 cookie per click',
        effect: {
            type: 'clickBonus',
            value: 1
        },
        unlockCondition: {
            type: 'autoclicker',
            autoclickerId: 1, // Cursor
            count: 1
        }
    },
    {
        id: 2,
        name: 'Carpal Tunnel Prevention',
        icon: '🖱️',
        price: 500,
        description: '2x click power',
        effect: {
            type: 'clickMultiplier',
            value: 2
        },
        unlockCondition: {
            type: 'autoclicker',
            autoclickerId: 1, // Cursor
            count: 10
        }
    },
    {
        id: 3,
        name: 'Forwards from Grandma',
        icon: '📧',
        price: 1000,
        description: 'Grandmas are 2x as efficient',
        effect: {
            type: 'autoclickerMultiplier',
            autoclickerId: 2, // Grandma
            value: 2
        },
        unlockCondition: {
            type: 'autoclicker',
            autoclickerId: 2, // Grandma
            count: 1
        }
    },
    {
        id: 4,
        name: 'Steel-plated Rolling Pins',
        icon: '🥖',
        price: 5000,
        description: 'Grandmas are 2x as efficient',
        effect: {
            type: 'autoclickerMultiplier',
            autoclickerId: 2, // Grandma
            value: 2
        },
        unlockCondition: {
            type: 'autoclicker',
            autoclickerId: 2, // Grandma
            count: 10
        }
    },
    {
        id: 5,
        name: 'Cheap Farming Tools',
        icon: '🌾',
        price: 11000,
        description: 'Bakeries are 2x as efficient',
        effect: {
            type: 'autoclickerMultiplier',
            autoclickerId: 3, // Bakery
            value: 2
        },
        unlockCondition: {
            type: 'autoclicker',
            autoclickerId: 3, // Bakery
            count: 1
        }
    }
];
