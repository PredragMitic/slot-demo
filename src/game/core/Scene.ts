import { Container } from "pixi.js";
import type { SceneUtils } from "./SceneManager";

export interface Scene {
  load?(): void | Promise<void>;
  unload?(): void | Promise<void>;
  start?(): void | Promise<void>;
  onResize?(orientation: Orientation): void;
  update?(delta: number): void;
}

export abstract class Scene extends Container {
  abstract label: string;

  constructor(protected utils: SceneUtils) {
    super();
  }
}

export default Scene;
