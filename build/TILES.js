const TILES = {
    plains: {
        tileType: "plains",
        canWalk: true,
        resources: [
            { name: "plainsTree", weight: 1 },
            { name: "rock", weight: 1 },
            { name: "plainsBush", weight: 8 },
            { name: "stump", weight: 2 },
            { name: "log", weight: 2 }
        ],
        resourcesChance: 0.5,
    },
    dirt: {
        tileType: "dirt",
        canWalk: true,
        resources: [
            { name: "rock", weight: 5 },
            { name: "bones", weight: 1 },
        ],
        resourcesChance: 0.35,
    },
    forest: {
        tileType: "forest",
        canWalk: true,
        resources: [
            { name: "log", weight: 2 },
            { name: "forestTree", weight: 8 },
            { name: "forestBush", weight: 4 },
            { name: "mushrooms", weight: 1 },
            { name: "stump", weight: 1 }
        ],
        resourcesChance: 1,
    },
    swamp: {
        tileType: "swamp",
        canWalk: true,
        resources: [
            { name: "pebbles", weight: 1 },
            { name: "swampTree", weight: 7 },
            { name: "forestBush", weight: 2 },
            { name: "stump", weight: 1 }
        ],
        resourcesChance: 0.35,
    },
    beach: {
        tileType: "beach",
        canWalk: true,
        resources: [
            { name: "rock", weight: 3 },
            { name: "desertBush", weight: 3 },
            { name: "shells", weight: 4 },
            { name: "log", weight: 1 }
        ],
        resourcesChance: 0.35,
    },
    desert: {
        tileType: "desert",
        canWalk: true,
        resources: [
            { name: "rock", weight: 3 },
            { name: "pebbles", weight: 3 },
            { name: "desertBush", weight: 4 },
            { name: "cactus", weight: 2 },
            { name: "bones", weight: 1 }
        ],
        resourcesChance: 0.25,
    },
    lowMountain: {
        tileType: "lowMountain",
        canWalk: true,
        resources: [
            { name: "rock", weight: 6 },
            { name: "pebbles", weight: 3 },
            { name: "desertBush", weight: 1 }
        ],
        resourcesChance: 0.5,
    },
    midMountain: {
        tileType: "midMountain",
        canWalk: false,
        resources: [],
        resourcesChance: 0.35,
    },
    highMountain: {
        tileType: "highMountain",
        canWalk: false,
        resources: [],
        resourcesChance: 0,
    },
    water: {
        tileType: "water",
        canWalk: false,
        resources: [
            { name: "fish", weight: 1 }
        ],
        resourcesChance: 0.1,
    },
    shallowWater: {
        tileType: "shallowWater",
        canWalk: true,
        resources: [
            { name: "reeds", weight: 1 }
        ],
        resourcesChance: 0.1,
    },
    lake: {
        tileType: "lake",
        canWalk: false,
        resources: [
            { name: "reeds", weight: 2 },
            { name: "fish", weight: 1 }
        ],
        resourcesChance: 0.1,
    },
    oasis: {
        tileType: "oasis",
        canWalk: true,
        resources: [
            { name: "reeds", weight: 1 }
        ],
        resourcesChance: 0.1,
    },
    snow: {
        tileType: "snow",
        canWalk: false,
        resources: [
            { name: "rock", weight: 1 }
        ],
        resourcesChance: 0.1,
    }
};
export default TILES;
//# sourceMappingURL=TILES.js.map