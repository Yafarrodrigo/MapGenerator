import { Utils } from "../Utils/Utils.js";
import CONFIGS from "../CONFIGS.js";
export default class MapGeneratorTile {
    id;
    tileType;
    x;
    y;
    temp;
    moist;
    alt;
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
        this.x = x;
        this.y = y;
        this.temp = temp;
        this.moist = moist;
        this.alt = alt;
        this.resource = null;
    }
    spawnResource(randomFunc, which) {
        if (which) {
            this.resource = CONFIGS.RESOURCES[which];
        }
        else {
            const randomResource = Utils.weightedRandom(randomFunc, CONFIGS.TILES[this.tileType].resources);
            if (randomResource) {
                this.resource = CONFIGS.RESOURCES[randomResource];
            }
            else {
                this.resource = null;
            }
        }
    }
}
//# sourceMappingURL=MapGeneratorTile.js.map