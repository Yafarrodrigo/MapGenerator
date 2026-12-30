import { Application, Container, Sprite } from "pixi.js"
import MapGeneratorTile from "../Workers/MapGeneratorTile"

const PIXI = window.PIXI

export default class EditorGraphics {
    application: Application
    tileColors: ColorDict
    world:Container
    mapSprite: Sprite | null
    filter: "map"|"altitude"|"temperature"|"moisture"
    constructor(){
        this.application = new PIXI.Application()
        this.tileColors = {
            plains: "#9DA37A",
            dirt: "#9A8067",
            forest: "#4F6748",
            swamp: "#657866",
            beach: "#C9BFA3",
            desert: "#C7B58B",
            lowMountain: "#88897D",
            midMountain: "#747773",
            highMountain: "#626763",
            deepWater: "#35566B",
            water: "#55778A",
            shallowWater: "#78969A",
            lake: "#4E7182",
            oasis: "#78927A",
            snow: "#D9DDD8"
        }
        this.world = new PIXI.Container()
        this.world.cullable = true
        this.application.stage.addChild(this.world)
        this.mapSprite = null
        this.filter = "map"

        PIXI.extensions.add(PIXI.CullerPlugin)
    }

    async init(){
        await this.application.init({
            canvas: document.getElementById("mapCanvas") as HTMLCanvasElement,
            width: 500,
            height: 500,
        })
    }

    changeFilter(layerToFilter:"map"|"altitude"|"temperature"|"moisture"){
        this.filter = layerToFilter
    }

    setupMapControls() {
        const canvas = this.application.canvas;
        const world = this.world;

        let dragging = false;
        let lastX = 0;
        let lastY = 0;

        const minZoom = 0.25;
        const maxZoom = 8;
        const zoomSpeed = 0.001;

        // Prevent browser gestures on the canvas
        canvas.style.touchAction = "none";

        // DRAG
        canvas.addEventListener("pointerdown", (e) => {
            if (e.button !== 0) return;

            dragging = true;
            lastX = e.clientX;
            lastY = e.clientY;

            canvas.setPointerCapture(e.pointerId);
            canvas.style.cursor = "grabbing";
        });

        canvas.addEventListener("pointermove", (e) => {
            if (!dragging) return;

            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;

            // Convert CSS pixels to PixiJS screen coordinates
            const rect = canvas.getBoundingClientRect();

            world.x += dx * (this.application.screen.width / rect.width);
            world.y += dy * (this.application.screen.height / rect.height);

            lastX = e.clientX;
            lastY = e.clientY;
        });

        const stopDragging = () => {
            dragging = false;
            canvas.style.cursor = "grab";
        };

        canvas.addEventListener("pointerup", stopDragging);
        canvas.addEventListener("pointercancel", stopDragging);
        canvas.addEventListener("lostpointercapture", stopDragging);

        // ZOOM
        canvas.addEventListener("wheel", (e) => {
            e.preventDefault();

            const rect = canvas.getBoundingClientRect();

            // Mouse position in PixiJS screen coordinates
            const mouseX =
                (e.clientX - rect.left) *
                (this.application.screen.width / rect.width);

            const mouseY =
                (e.clientY - rect.top) *
                (this.application.screen.height / rect.height);

            // Position in world coordinates before zooming
            const localX = (mouseX - world.x) / world.scale.x;
            const localY = (mouseY - world.y) / world.scale.y;

            // Calculate zoom
            const zoomFactor = Math.exp(-e.deltaY * zoomSpeed);

            const newZoom = Math.max(
                minZoom,
                Math.min(maxZoom, world.scale.x * zoomFactor)
            );

            // Apply zoom
            world.scale.set(newZoom);

            // Reposition world to keep cursor over same tile
            world.x = mouseX - localX * newZoom;
            world.y = mouseY - localY * newZoom;

        }, { passive: false });

        canvas.style.cursor = "grab";
    }

    drawMap(map: MapGeneratorTile[][]) {
        const width = map.length;
        const height = map[0].length;

        // Create an offscreen canvas
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        // Create pixel buffer
        const imageData = ctx.createImageData(width, height);
        const pixels = imageData.data;

        const colors = Object.fromEntries( Object.entries(this.tileColors).map(([key, value]) => [
                key,
                parseInt(value.slice(1), 16)
            ])
        ) as Record<keyof typeof this.tileColors, number>;

        // Convert each tile into a pixel
        for (let x = 0; x < width; x++) {
            for (let y = 0; y < height; y++) {
                const index = (y * width + x) * 4;
                const tile = map[x][y];
                let r: number;
                let g: number;
                let b: number;

                if (this.filter === "map") {
                    const hex = colors[tile.tileType];
                    r = (hex >> 16) & 255;
                    g = (hex >> 8) & 255;
                    b = hex & 255;
                } else {
                    const value =
                        this.filter === "altitude" ? tile.alt :
                        this.filter === "temperature" ? tile.temp :
                        tile.moist;
                    const grayscale = Math.round(Math.max(0, Math.min(1, value)) * 255);
                    r = grayscale;
                    g = grayscale;
                    b = grayscale;
                }

                pixels[index] = r;
                pixels[index + 1] = g;
                pixels[index + 2] = b;
                pixels[index + 3] = 255;
            }
        }

        // Write pixels into canvas
        ctx.putImageData(imageData, 0, 0);

        // Remove previous map and release its texture
        if (this.mapSprite) {
            this.mapSprite.destroy({
                texture: true,
                textureSource: true
            });
        }

        // Create PixiJS texture
        const texture = PIXI.Texture.from(canvas);

        // Keep pixelated appearance
        texture.source.scaleMode = "nearest";

        // Create sprite
        this.mapSprite = new PIXI.Sprite(texture);

        // Scale to original map dimensions
        const tileSize = 1

        this.mapSprite.width = width * tileSize;
        this.mapSprite.height = height * tileSize;

        this.world.addChild(this.mapSprite);

        this.world.position.set(
            (this.application.screen.width - this.mapSprite.width) / 2,
            (this.application.screen.height - this.mapSprite.height) / 2
        );
    }
}