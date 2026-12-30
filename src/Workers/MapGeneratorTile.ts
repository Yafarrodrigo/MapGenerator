import { Utils } from "../Utils/Utils.js"
import CONFIGS from "../CONFIGS.js"

type TileConstructorType = {
    id:number, x:number, y:number, tileType:string, temp:number, moist:number, alt:number,
}

export default class MapGeneratorTile{
    id:number
    tileType:string
    x:number
    y:number
    temp:number
    moist:number
    alt:number
    resource: Resource | null
    f:number = 0
    g:number = 0
    h:number = 0
    neighbors:MapGeneratorTile[] = []
    previous: MapGeneratorTile | null = null

    constructor({id,x,y,tileType,temp,moist,alt}:TileConstructorType){
        // permanent
        this.id = id
        this.tileType = tileType
        this.x = x
        this.y = y
        this.temp = temp
        this.moist = moist
        this.alt = alt
        this.resource = null
    }

    spawnResource(randomFunc: () => number, which?:string){
        if(which){
            this.resource = CONFIGS.RESOURCES[which]
        }else{
            const randomResource = Utils.weightedRandom(randomFunc, CONFIGS.TILES[this.tileType].resources) as string | null
            if(randomResource){
                this.resource = CONFIGS.RESOURCES[randomResource]   
            }else{
                this.resource = null
            }
        }
    }
}