import { Application } from "pixi.js";
import SceneManager from "./core/SceneManager";

const queryString = window.location.search;
export const urlParams = new URLSearchParams(queryString);

export const run = async (app: Application) => {
  const sceneManager = new SceneManager(app);

  await sceneManager.switchScene("Loading");
  await sceneManager.switchScene("Game");
};
