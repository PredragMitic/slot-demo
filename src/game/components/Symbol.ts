import gsap from "gsap";
import { reelData, symbols } from "../config";
import Node from "../core/Node";

export interface SymbolOptions {
  id: number;
  x?: number;
  y?: number;
}

export class Symbol extends Node {
  declare label: string;
  declare onClick: () => void;

  public id: number;

  constructor(options: SymbolOptions) {
    const symbolId = reelData[options.id];

    super({
      texture: symbols[symbolId] + ".png",
      x: options.x,
      y: options.y,
    });

    this.id = options.id;
  }

  async win() {
    return gsap
      .to(this.scale, {
        x: 1.2,
        y: 1.2,
        duration: 0.3,
        yoyo: true,
        repeat: 3,
      })
      .play();
  }
}

export default Node;
