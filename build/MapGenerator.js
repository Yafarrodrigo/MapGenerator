import CONFIGS from "./CONFIGS.js";
import RESOURCES from "./RESOURCES.js";
import TILES from "./TILES.js";
export default class MapGenerator {
    mapGenWorker;
    working;
    constructor() {
        this.mapGenWorker = null;
        this.working = false;
    }
    start(seed, callback) {
        this.working = true;
        const url = new URL("./Workers/MapGenWorker.js", import.meta.url);
        this.mapGenWorker = new Worker(url, { type: "module" });
        this.mapGenWorker.postMessage({ txt: "start", seed: Math.floor(seed), CONFIGS });
        this.mapGenWorker.onmessage = ({ data }) => {
            if (data.txt === "finished terrain")
                this.working = false;
            callback(data);
        };
    }
    regenerate(seed, config = CONFIGS) {
        if (this.working)
            return;
        if (!this.mapGenWorker)
            return;
        this.working = true;
        this.mapGenWorker.postMessage({ txt: "start", seed, CONFIGS: config });
    }
    listTiles() {
        return Array.from(Object.values(TILES));
    }
    listResources() {
        return Array.from(Object.values(RESOURCES));
    }
}
//# sourceMappingURL=MapGenerator.js.map