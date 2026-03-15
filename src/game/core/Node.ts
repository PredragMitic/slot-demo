import { Assets, Sprite } from "pixi.js";

export interface NodeOptions {
  texture: string;
  x?: number;
  y?: number;
  scale?: number;
  onClick?: () => void;
}

export class Node extends Sprite {
  declare label: string;
  declare onClick: () => void;

  constructor(options: NodeOptions) {
    const texture = Assets.get("game").textures[options.texture];
    super({
      texture,
      x: options.x,
      y: options.y,
      scale: options.scale,
      anchor: 0.5,
    });

    if (options.onClick) {
      this.onClick = options.onClick;
      this.setInteractive();
    }
  }

  setInteractive(callback?: () => void) {
    // Opt-in to interactivity
    this.eventMode = "static";

    // Shows hand cursor
    this.cursor = "pointer";

    // Pointers normalize touch and mouse (good for mobile and desktop)
    this.on("pointerdown", () => callback?.() || this.onClick());
    this.alpha = 1;
  }

  disableInteractive() {
    this.cursor = "default";
    this.removeAllListeners();
    this.alpha = 0.5;
  }
}

export default Node;
