type ConfigsTypes = {
    mapWidth: number
    mapHeight: number

    seed: number,

    perlin:{
        temperature:PerlinSettings,
        moisture:PerlinSettings,
        altitude:PerlinSettings,
    }
    altThresholds: {
        water:number,
        shallowWater:number,
        beach:number,
        plains:number,
        highMountain:number,
        midMountain:number,
        mountainPeak:number
    },
    TILES: TileDict,
    RESOURCES: ResourceDict
}

type PerlinSettings = {
    multiplier: {
        min:number
        max:number
        default:number
        current:number
        step:number
    },
    scale: {
        min: number
        max: number
        default:number
        current: number
        step: number
    },
    frequency: {
        min: number
        max: number
        default:number
        current: number
        step: number
    },
    octaves: {
        min: number
        max: number
        default:number
        current: number
        step: number
    },
    lacunarity: {
        min: number
        max: number
        default:number
        current: number
        step: number
    },
    persistance: {
        min: number
        max: number
        default:number
        current: number
        step: number
    }
}

type Resource = {
    name:string
    walkable: boolean
}
type ResourceDict = {
    [key:string]: Resource
}


type TileInfo = {
    tileType: string,
    canWalk: boolean,
    resources:{name:string,weight:number}[],
    resourcesChance: number
}

type TileDict = {[key:string]:TileInfo}
type ColorDict = {[key:string]: string}

type Coords2D = {x:number,y:number}
type MapGeneratorParameter = "low" | "standard" | "high"

type Partial<T> = { [P in keyof T]?: T[P] };

declare global {
    const PIXI: typeof import("pixi.js")
}

interface Window {
    PIXI: typeof import("pixi.js")
}












