import { LANDSCAPE_SIZE, PORTRAIT_SIZE } from "../config";
import { Application } from "pixi.js";
import Scene from "./Scene";
import AssetLoader from "./AssetLoader";

declare global {
  interface Window {
    __PIXI_DEVTOOLS__: any;
  }
}
export interface SceneUtils {
  assetLoader: AssetLoader;
}

export default class SceneManager {
  private sceneConstructors = this.importScenes();

  app: Application;
  sceneInstances = new Map<string, Scene>();
  currentScene?: Scene;

  private resizeHandler = () => {
    const parent = this.app.canvas.parentNode as HTMLElement;

    this.app.renderer.resize(parent.clientWidth, parent.clientHeight);

    this._onResize(window.innerWidth, window.innerHeight);
  };

  constructor(app: Application) {
    this.app = app;

    window.__PIXI_DEVTOOLS__ = {
      app: this.app,
    };

    window.addEventListener("resize", this.resizeHandler);

    this.app.ticker.add(() => {
      this.currentScene?.update?.(this.app.ticker.elapsedMS);
    });
  }

  importScenes() {
    const sceneModules = import.meta.glob("/src/game/scenes/*.ts", {
      eager: true,
    }) as Record<string, { default: ConstructorType<typeof Scene> }>;

    return Object.entries(sceneModules).reduce(
      (acc, [path, module]) => {
        const fileName = path.split("/").pop()?.split(".")[0];

        if (!fileName) throw new Error("Error while parsing filename");

        acc[fileName] = module.default;

        return acc;
      },
      {} as Record<string, ConstructorType<typeof Scene>>,
    );
  }

  async switchScene(sceneName: string, deletePrevious = true): Promise<Scene> {
    await this.removeScene(deletePrevious);

    this.currentScene = this.sceneInstances.get(sceneName);

    if (!this.currentScene) this.currentScene = await this.initScene(sceneName);

    if (!this.currentScene)
      throw new Error(`Failed to initialize scene: ${sceneName}`);

    this.app.stage.addChild(this.currentScene);

    this.resizeHandler();

    if (this.currentScene.start) await this.currentScene.start();

    return this.currentScene;
  }

  private async removeScene(destroyScene: boolean) {
    if (!this.currentScene) return;

    if (destroyScene) {
      this.sceneInstances.delete(this.currentScene.label);

      this.currentScene.destroy({ children: true });
    } else {
      this.app.stage.removeChild(this.currentScene);
    }

    if (this.currentScene.unload) await this.currentScene.unload();

    this.currentScene = undefined;
  }

  private async initScene(sceneName: string) {
    const sceneUtils = {
      assetLoader: new AssetLoader(),
    };

    const scene = new this.sceneConstructors[sceneName](sceneUtils);

    this.sceneInstances.set(sceneName, scene);

    if (scene.load) await scene.load();

    return scene;
  }

  private _onResize(width: number, height: number) {
    console.log(`onResize called with width: ${width}, height: ${height}`);

    if (!this.currentScene) return;

    this.currentScene.x = width / 2;
    this.currentScene.y = height / 2;

    const isLandscape = width > height;
    const dimensions = isLandscape ? LANDSCAPE_SIZE : PORTRAIT_SIZE;

    const scale = Math.min(
      width / dimensions.width,
      height / dimensions.height,
    );
    this.currentScene.scale = scale;

    this.currentScene?.onResize?.(isLandscape ? "landscape" : "portrait");
  }
}
