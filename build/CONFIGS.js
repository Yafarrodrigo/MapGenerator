import RESOURCES from "./RESOURCES.js";
import TILES from "./TILES.js";
const CONFIGS = {
    mapWidth: 500,
    mapHeight: 500,
    seed: 666,
    perlin: {
        altitude: {
            multiplier: { min: -0.5, max: 0.5, default: 0, current: 0, step: 0.01 },
            scale: { min: 1, max: 10, default: 6, current: 6, step: 0.1 },
            frequency: { min: 0.1, max: 5, default: 0.8, current: 0.8, step: 0.1 },
            octaves: { min: 1, max: 10, default: 6, current: 6, step: 1 },
            lacunarity: { min: 1, max: 5, default: 2, current: 2, step: 0.1 },
            persistance: { min: 0.1, max: 0.9, default: 0.5, current: 0.5, step: 0.05 }
        },
        temperature: {
            multiplier: { min: -0.5, max: 0.5, default: 0, current: 0, step: 0.01 },
            scale: { min: 1, max: 10, default: 8, current: 8, step: 0.1 },
            frequency: { min: 0.1, max: 5, default: 0.5, current: 0.5, step: 0.1 },
            octaves: { min: 1, max: 10, default: 4, current: 4, step: 1 },
            lacunarity: { min: 1, max: 5, default: 2, current: 2, step: 0.1 },
            persistance: { min: 0.1, max: 0.9, default: 0.45, current: 0.45, step: 0.05 }
        },
        moisture: {
            multiplier: { min: -0.5, max: 0.5, default: 0, current: 0, step: 0.01 },
            scale: { min: 1, max: 10, default: 7, current: 7, step: 0.1 },
            frequency: { min: 0.1, max: 5, default: 1, current: 1, step: 0.1 },
            octaves: { min: 1, max: 10, default: 5, current: 5, step: 1 },
            lacunarity: { min: 1, max: 5, default: 2, current: 2, step: 0.1 },
            persistance: { min: 0.1, max: 0.9, default: 0.55, current: 0.55, step: 0.05 }
        }
    },
    altThresholds: {
        water: 0.3,
        shallowWater: 0.35,
        beach: 0.4,
        plains: 0.65,
        midMountain: 0.7,
        highMountain: 0.8,
        mountainPeak: 0.9
    },
    TILES,
    RESOURCES
};
export default CONFIGS;
//# sourceMappingURL=CONFIGS.js.map