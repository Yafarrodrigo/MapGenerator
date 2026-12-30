import { Utils } from "./Utils/Utils.js";
export default class MapGeneratorTile {
    id;
    tileType;
    x;
    y;
    temp;
    moist;
    alt;
    tempValue;
    altValue;
    moistValue;
    biome;
    resource;
    f = 0;
    g = 0;
    h = 0;
    neighbors = [];
    previous = null;
    constructor({ id, x, y, tileType, temp, moist, alt }) {
        // permanent
        this.id = id;
        this.tileType = tileType;
        this.biome = TILES[tileType].biome;
        this.x = x;
        this.y = y;
        this.temp = temp;
        this.moist = moist;
        this.alt = alt;
        this.tempValue = `${(50 * this.temp).toFixed(2)}°`;
        this.altValue = `${(this.alt - 0.35) >= 0 ? (1000 * (this.alt - 0.35)).toFixed(2) : 0}m`;
        this.moistValue = `${Math.floor(50 * this.moist)}%`;
        this.resource = null;
    }
    spawnResource(randomFunc, which) {
        if (this.isRoad || this.isSettlement)
            return;
        if (which) {
            this.resource = RESOURCES[which];
        }
        else {
            const randomResource = Utils.weightedRandom(randomFunc, TILES[this.tileType].resources);
            if (randomResource) {
                this.resource = RESOURCES[randomResource];
                this.resource.imageIndex = Math.floor(randomFunc() * this.resource.numberOfImages);
            }
            else {
                this.resource = null;
            }
        }
    }
}
//# sourceMappingURL=MapGeneratorTile.js.map