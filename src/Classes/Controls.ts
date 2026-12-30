import MapGenerator from "./MapGenerator.js";
import EditorGraphics from "./EditorGraphics.js";

export default class Controls{
    seedInput: HTMLInputElement
    keepSeedCheckbox: HTMLInputElement
    resetButton:HTMLButtonElement
    constructor(){
        this.seedInput = document.getElementById('seedInput') as HTMLInputElement
        this.keepSeedCheckbox = document.getElementById('keepSeedCheckbox') as HTMLInputElement
        this.keepSeedCheckbox.addEventListener('click', () => this.keepSeedCheckbox.blur())
        this.resetButton = document.getElementById('resetInputs') as HTMLButtonElement
    }

    callGenereateMap(generator:MapGenerator){
        if(generator.working) return

        let seed
        if(this.keepSeedCheckbox.checked){
            seed = 0
        }else{
            seed = Math.random()*99999
        }
        generator.regenerate(seed)
        this.seedInput.value = generator.lastSeed.toString()
    }

    setupListeners(generator:MapGenerator, graphics:EditorGraphics, CONFIGS: ConfigsTypes){

        this.seedInput.value = CONFIGS.seed.toString()
        this.resetButton.addEventListener('click', (e) => {
            e.preventDefault()
            document.querySelectorAll('input[type="range"]').forEach( elem => {
                const settingToChange = elem.id.split("-")[0];
                const category = elem.id.split("-")[1].toLocaleLowerCase();
                //@ts-expect-error
                CONFIGS.perlin[category][settingToChange].current = CONFIGS.perlin[category][settingToChange].default;
                //@ts-expect-error
                (elem as HTMLInputElement).value = CONFIGS.perlin[category][settingToChange].default.toString()
            })
            this.callGenereateMap(generator)
        })

        document.querySelectorAll('input[name="showMapNoise"]').forEach( elem => {
            elem.addEventListener('change', (e) => {
                e.preventDefault()
                if((e.target as HTMLInputElement).checked){
                    const layerToFilter = (e.target as HTMLInputElement).id.split('-')[1]
                    //@ts-expect-error
                    graphics.changeFilter(layerToFilter)
                    graphics.drawMap(generator.currentMap)
                }
                
            })
        })

        window.addEventListener('keypress', (e) => {
            if(e.key === " "){
                this.callGenereateMap(generator)
            }
        })
        
        this.createNewPerlinSlider("Multiplier","altInputContainer",CONFIGS,"altitude","multiplier", generator)
        this.createNewPerlinSlider("Scale","altInputContainer",CONFIGS,"altitude","scale", generator)
        this.createNewPerlinSlider("Frequency","altInputContainer",CONFIGS,"altitude","frequency", generator)
        this.createNewPerlinSlider("Octaves","altInputContainer",CONFIGS,"altitude","octaves", generator)
        this.createNewPerlinSlider("Lacunarity","altInputContainer",CONFIGS,"altitude","lacunarity", generator)
        this.createNewPerlinSlider("Persistance","altInputContainer",CONFIGS,"altitude","persistance", generator)
        
        this.createNewPerlinSlider("Multiplier","tempInputContainer",CONFIGS,"temperature","multiplier", generator)
        this.createNewPerlinSlider("Scale","tempInputContainer",CONFIGS,"temperature","scale", generator)
        this.createNewPerlinSlider("Frequency","tempInputContainer",CONFIGS,"temperature","frequency", generator)
        this.createNewPerlinSlider("Octaves","tempInputContainer",CONFIGS,"temperature","octaves", generator)
        this.createNewPerlinSlider("Lacunarity","tempInputContainer",CONFIGS,"temperature","lacunarity", generator)
        this.createNewPerlinSlider("Persistance","tempInputContainer",CONFIGS,"temperature","persistance", generator)
        
        this.createNewPerlinSlider("Multiplier","moistInputContainer",CONFIGS,"moisture","multiplier", generator)
        this.createNewPerlinSlider("Scale","moistInputContainer",CONFIGS,"moisture","scale", generator)
        this.createNewPerlinSlider("Frequency","moistInputContainer",CONFIGS,"moisture","frequency", generator)
        this.createNewPerlinSlider("Octaves","moistInputContainer",CONFIGS,"moisture","octaves", generator)
        this.createNewPerlinSlider("Lacunarity","moistInputContainer",CONFIGS,"moisture","lacunarity", generator)
        this.createNewPerlinSlider("Persistance","moistInputContainer",CONFIGS,"moisture","persistance", generator)
    }

    disableAll(){
        document.querySelectorAll("input").forEach(input => (input as HTMLInputElement).disabled = true)
    }
    enableAll(){
        document.querySelectorAll("input").forEach(input => (input as HTMLInputElement).disabled = false)
    }

    createNewPerlinSlider(displayTxt:string, containerId:string, currentSettings:ConfigsTypes, category:"altitude"|"temperature"|"moisture", valueToChange:keyof PerlinSettings, generator:MapGenerator){
        const {min,max,step,current} = currentSettings.perlin[category][valueToChange]
        const container = document.getElementById(containerId) as HTMLDivElement        
        const outerDiv = document.createElement('div')
        outerDiv.classList.add("inputContainer")
        const name = document.createElement('span').innerText = displayTxt.toLocaleLowerCase()
        const input = document.createElement('input')
        input.type = "range"
        const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1)
        input.id = `${displayTxt.toLocaleLowerCase()}-${capitalizedCategory}-Input`
        input.min = min.toString()
        input.max = max.toString()
        input.step = step.toString()
        input.value = current.toString()
        const label = document.createElement('label')
        label.htmlFor = input.id
        label.innerText = input.value
        input.addEventListener('change' , () => {
            this.callGenereateMap(generator)
            this.disableAll()
        })
        input.addEventListener('input', (e) => {
            const value = parseFloat((e.target as HTMLInputElement).value);
            currentSettings.perlin[category][valueToChange].current = value
            label.textContent = value.toString()
        })
        outerDiv.append(name)
        outerDiv.append(input)
        outerDiv.append(label)
        container.append(outerDiv)
    }
}