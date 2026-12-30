import Controls from "./Classes/Controls.js";
import EditorGraphics from "./Classes/EditorGraphics.js";
import MapGenerator from "./Classes/MapGenerator.js";
const editorGraphics = new EditorGraphics();
await editorGraphics.init();
editorGraphics.setupMapControls();
const generator = new MapGenerator();
const controls = new Controls();
controls.setupListeners(generator, editorGraphics, generator.currentSettings);
generator.start(async (data) => {
    await handleGeneratorResponse(data);
});
async function handleGeneratorResponse(data) {
    if (data.txt === "finished terrain") {
        editorGraphics.drawMap(data.map);
        controls.enableAll();
    }
}
//# sourceMappingURL=index.js.map