import gsap from "gsap";
import { Container } from "pixi.js";
import { Symbol } from "./Symbol";
import { mod } from "../utils/misc";
import { reelData } from "../config";

export interface ReelOptions {
  id: number;
  x?: number;
  y?: number;
}

export class Reel extends Container {
  public id!: number;
  public symbols: Symbol[] = [];

  symbolsSize = 250;
  state = {
    move: 0,
  };

  constructor(options: ReelOptions) {
    super({
      x: options.x,
      y: options.y,
    });

    this.id = options.id;

    const rs = reelData.length;

    for (let i = 0; i < rs; i++) {
      const pos = ((i + 5) % rs) - 5;
      this.symbols.push(new Symbol({ id: i, y: -pos * this.symbolsSize }));
    }

    this.addChild(...this.symbols);
  }

  stopMovement() {
    gsap.to(this.state, {
      duration: 5,
      time: 0,
      ease: "power1.in",
    });
  }

  async spin(stop?: number) {
    await gsap.to(this.state, {
      delay: this.id * 0.2,
      duration: 0.5,
      move: this.state.move + 10,
      ease: "back.in(2)",
      onUpdate: () => this.onReelMove(),
    });

    const rs = reelData.length;

    const rndStop = stop ?? Math.floor(Math.random() * rs);

    await gsap.to(this.state, {
      duration: 2,
      move: 60 + rndStop,
      onUpdate: () => this.onReelMove(),
    });

    this.state.move = this.state.move % rs;

    // Returns visibles reel ids
    return [mod(rndStop + 1, rs), rndStop, mod(rndStop - 1, rs)];
  }

  onReelMove() {
    const rs = reelData.length;
    const move = this.state.move;

    this.symbols.forEach((symbol, i) => {
      const pos = mod(i + 5 - move, rs) - 5;
      symbol.position.set(0, -pos * this.symbolsSize);
    });
  }
}
