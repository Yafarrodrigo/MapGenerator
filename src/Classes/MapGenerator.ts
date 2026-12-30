import CONFIGS from "../CONFIGS.js"
import MapGeneratorTile from "../Workers/MapGeneratorTile.js"

export default class MapGenerator {

    mapGenWorker: Worker| null
    working:boolean
    currentSettings: ConfigsTypes
    lastSeed: number
    currentMap: MapGeneratorTile[][]

    constructor(){
        this.mapGenWorker = null
        this.working = false
        this.currentSettings = {
            ...CONFIGS
        }
        this.lastSeed = this.currentSettings.seed
        this.currentMap = []
    }

    start(callback:(data:any)=>void){
        this.working = true
        const url = new URL("../Workers/MapGenWorker.js", import.meta.url)

        let seed = this.currentSettings.seed
        if(seed === 0) seed = this.lastSeed
        seed = Math.floor(seed)

        this.mapGenWorker = new Worker(url, {type: "module"})
        this.mapGenWorker.postMessage({txt:"start", seed,CONFIGS:this.currentSettings})
        this.lastSeed = seed

        this.mapGenWorker.onmessage = ({data}) => {  
            if(data.txt === "finished terrain"){
                this.working = false
                this.currentMap = data.map
            }
            callback(data)
        }
    }

    regenerate(seed:number, config:ConfigsTypes = this.currentSettings){
        if(this.working) return
        if(!this.mapGenWorker) return
        
        if(seed === 0) seed = this.lastSeed

        seed = Math.floor(seed)

        this.working = true
        this.mapGenWorker.postMessage({txt:"start", seed, CONFIGS:config})
        this.lastSeed = seed
    }

    listTiles(){
        return Array.from(Object.values(CONFIGS.TILES))
    }

    listResources(){
        return Array.from(Object.values(CONFIGS.RESOURCES))
    }
}