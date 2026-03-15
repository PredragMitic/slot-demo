
import { Application } from "pixi.js";
import { run } from "./game/main.ts";
// Init PIXI App
const app = new Application();
app
  .init({
    autoDensity: true,
    resizeTo: window,
    powerPreference: "high-performance",
    backgroundColor: 0x23272a,
  })
  .then(() => {
    document.getElementById("game")?.appendChild(app.canvas);
    run(app);
  });
