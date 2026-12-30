import mulberry32 from "../Utils/mulberry32.js";
// @ts-expect-error
import Noise from "../Utils/perlin.js";
import MapGeneratorTile from "./MapGeneratorTile.js";
import { Utils } from "../Utils/Utils.js";
let random;
let working = false;
const mapValues = { terrainMap: [] };
self.onmessage = async ({ data }) => {
    if (working)
        return;
    working = true;
    if (data.txt === "start") {
        const CONFIGS = data.CONFIGS;
        random = mulberry32(data.seed * 9999);
        const noise = new Noise(0);
        const { terrainMap: map, seeds } = generateMap(random, noise, CONFIGS);
        mapValues.terrainMap = map;
        self.postMessage({ txt: "finished terrain", map, seeds });
    }
    working = false;
};
function generateMap(random, noise, CONFIGS) {
    const cols = CONFIGS.mapWidth;
    const rows = CONFIGS.mapHeight;
    const { temperature: t, moisture: m, altitude: a } = CONFIGS.perlin;
    const terrainMap = new Array(cols).fill(null).map(() => new Array(rows).fill(null));
    const mapData = {
        temperature: [],
        moisture: [],
        altitude: []
    };
    const seeds = {
        temperature: 0,
        moisture: 0,
        altitude: 0
    };
    const tempNoiseMap = generateNoiseMap(noise, random, rows, cols, t.multiplier.current, t.scale.current, t.frequency.current, t.octaves.current, t.persistance.current, t.lacunarity.current);
    mapData.temperature = tempNoiseMap.map;
    seeds.temperature = tempNoiseMap.seed;
    const moistNoiseMap = generateNoiseMap(noise, random, rows, cols, m.multiplier.current, m.scale.current, m.frequency.current, m.octaves.current, m.persistance.current, m.lacunarity.current);
    mapData.moisture = moistNoiseMap.map;
    seeds.moisture = moistNoiseMap.seed;
    const altNoiseMap = generateNoiseMap(noise, random, rows, cols, a.multiplier.current, a.scale.current, a.frequency.current, a.octaves.current, a.persistance.current, a.lacunarity.current);
    mapData.altitude = altNoiseMap.map;
    seeds.altitude = altNoiseMap.seed;
    let counter = 0;
    let progress = 0;
    let lastProgress = 0;
    for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
            let temp = mapData.temperature[x][y];
            let alt = mapData.altitude[x][y];
            let moist = mapData.moisture[x][y];
            const altThresholds = { ...CONFIGS.altThresholds };
            /* progress = Math.floor(counter++ / (cols * rows) * 100)
            if(progress > lastProgress){
                lastProgress = progress
                self.postMessage({txt:"progress", progress})
            } */
            let id = y + (x * cols);
            let tileType = "water";
            // my abajo -> agua            
            if (Utils.between(alt, 0, altThresholds.water))
                tileType = "water";
            else if (Utils.between(alt, altThresholds.water, altThresholds.shallowWater)) {
                tileType = "shallowWater";
            }
            else if (Utils.between(alt, altThresholds.shallowWater, altThresholds.beach)) {
                tileType = "beach";
            }
            // lo demas, pero no muuuy alto -> diferentes biomas
            else if (Utils.between(alt, altThresholds.beach, altThresholds.plains)) {
                if (Utils.between(moist, 0, 0.3)) {
                    (Utils.between(temp, 0.75, 1)) ? tileType = "desert" : Utils.between(temp, 0, 0.25) ? tileType = "dirt" : tileType = "plains";
                }
                else if (Utils.between(moist, 0.3, 0.4)) {
                    (Utils.between(temp, 0.5, 1)) ? tileType = "plains" : tileType = "plains";
                }
                else if (Utils.between(moist, 0.4, 0.8)) {
                    (Utils.between(temp, 0, 0.75)) ? tileType = "forest" : tileType = "swamp";
                }
            }
            else if (Utils.between(moist, 0.8, 1)) {
                (Utils.between(temp, 0.5, 1)) ? tileType = "swamp" : tileType = "forest";
            }
            // arriba de todo montañas y nieve
            else {
                if (alt > altThresholds.mountainPeak && temp < 0.2)
                    tileType = "snow";
                else if (alt > altThresholds.highMountain)
                    tileType = "highMountain";
                else if (alt > altThresholds.midMountain)
                    tileType = "midMountain";
                else if (alt > altThresholds.plains) {
                    tileType = "lowMountain";
                }
                // ante la duda si todo sale mal al agua pato
                else
                    tileType = "plains";
            }
            terrainMap[x][y] = new MapGeneratorTile({ id, x, y, tileType, temp, moist, alt });
            const resourceFactor = 0.25;
            // CHOSE RESOURCE
            if (random() <= (CONFIGS.TILES[terrainMap[x][y].tileType].resourcesChance) * resourceFactor) {
                terrainMap[x][y].spawnResource(random);
            }
        }
    }
    return { terrainMap, seeds };
}
function generateNoiseMap(noise, random, rows, cols, mult, scale, freq, octaves, persistance, lacunarity) {
    const seed = random();
    noise.seed(seed);
    const map = new Array(cols).fill(null).map(() => new Array(rows).fill(null));
    let minNoiseHeight = 0;
    let maxNoiseHeight = 0;
    for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
            let noiseHeight = 0;
            let frequency = freq;
            let amplitude = 1;
            for (let i = 0; i < octaves; i++) {
                const sampleX = (x / cols) * scale * frequency;
                const sampleY = (y / rows) * scale * frequency;
                // SIMPLEX or PERLIN
                let value = noise.perlin2(sampleX, sampleY) + 0.5;
                noiseHeight += value * amplitude;
                amplitude *= persistance;
                frequency *= lacunarity;
            }
            if (noiseHeight > maxNoiseHeight)
                maxNoiseHeight = noiseHeight;
            else if (noiseHeight < minNoiseHeight)
                minNoiseHeight = noiseHeight;
            map[x][y] = noiseHeight *= (1 + mult);
        }
    }
    for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
            map[x][y] = Utils.invlerp(minNoiseHeight, maxNoiseHeight, map[x][y]);
        }
    }
    return { map, seed };
}
//# sourceMappingURL=MapGenWorker.js.map