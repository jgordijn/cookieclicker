/**
 * Autoclicker data definitions
 * Contains the 8 autoclicker types with their base stats
 */

export const AUTOCLICKER_DATA = [
    {
        id: 1,
        name: 'Cursor',
        icon: '👆',
        basePrice: 15,
        basePPS: 0.1,
        description: 'Autoclicks once every 10 seconds'
    },
    {
        id: 2,
        name: 'Grandma',
        icon: '👵',
        basePrice: 100,
        basePPS: 1,
        description: 'A nice grandma to bake more cookies'
    },
    {
        id: 3,
        name: 'Bakery',
        icon: '🥐',
        basePrice: 1100,
        basePPS: 8,
        description: 'Produces delicious cookies'
    },
    {
        id: 4,
        name: 'Mine',
        icon: '⛏️',
        basePrice: 12000,
        basePPS: 47,
        description: 'Mines out cookie dough'
    },
    {
        id: 5,
        name: 'Factory',
        icon: '🏭',
        basePrice: 130000,
        basePPS: 260,
        description: 'Mass produces cookies'
    },
    {
        id: 6,
        name: 'Bank',
        icon: '🏦',
        basePrice: 1400000,
        basePPS: 1400,
        description: 'Generates cookies from interest'
    },
    {
        id: 7,
        name: 'Temple',
        icon: '🛕',
        basePrice: 20000000,
        basePPS: 7800,
        description: 'Converts prayers into cookies'
    },
    {
        id: 8,
        name: 'Wizard Tower',
        icon: '🧙',
        basePrice: 330000000,
        basePPS: 44000,
        description: 'Conjures cookies through magic'
    }
];

// Price multiplier per owned unit
export const PRICE_MULTIPLIER = 1.15;
