import { Assets } from "pixi.js";

type Asset = {
  name: string;
  url: string;
  ext: string;
  category: string;
  group: string;
};

export default class AssetLoader {
  private assetFileUrls = this.importAssetFiles();

  manifest: Asset[];

  constructor() {
    this.manifest = this.generateManifest();
  }

  importAssetFiles() {
    const assetFiles = import.meta.glob("/public/Game/*/*.*");

    return Object.keys(assetFiles);
  }

  async loadAssetsGroup(group: string) {
    const sceneAssets = this.manifest.filter((asset) => asset.group === group);

    for (const asset of sceneAssets) {
      Assets.add({ alias: asset.name, src: asset.url });
    }

    const loadingScreen = window.document.getElementById('preloder');
    const loader = window.document.getElementById('loader');


    const assetsList = sceneAssets.map((asset) => asset.name);
    const resources = await Assets.load(assetsList, (percent: number) => {
      if (loader) loader.style.backgroundSize = `${percent * 100}%`;
      if (percent == 1) {
        loadingScreen?.remove();
      }
    });

    return resources;
  }

  generateManifest() {
    const assetsManifest: Asset[] = [];
    const assetPathRegexp =
      /public\/(?<group>[\w.-]+)\/(?<category>[\w.-]+)\/(?<name>[\w.-]+)\.(?<ext>\w+)$/;

    this.assetFileUrls.forEach((assetPath) => {
      const match = assetPathRegexp.exec(assetPath);

      if (!match || !match.groups) {
        return console.error(
          `Invalid asset path: ${assetPath}, should match ${assetPathRegexp}`
        );
      }

      const { group, category, name, ext } = match.groups;

      // Skip image files in the spine or spritesheets category
      if (category === "spritesheets" && ext !== "json") {
        return;
      }

      if (category === "atlases" && ext !== "json") {
        return;
      }

      assetsManifest.push({
        group,
        category,
        name,
        ext,
        url: assetPath.replace(/.*public/, ""),
      });
    });

    return assetsManifest;
  }
}
