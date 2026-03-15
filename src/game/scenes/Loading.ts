import Scene from "../core/Scene";

export default class Loading extends Scene {
  label = "Loading";

  async load() {}

  async start() {
    await this.utils.assetLoader.loadAssetsGroup("Game");
  }
}
