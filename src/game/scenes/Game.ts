import Scene from "../core/Scene";
import gsap from "gsap";
import Node from "../core/Node";
import { BetMenu } from "../components/BetMenu";
import { Reel } from "../components/Reel";
import { Graphics } from "pixi.js";
import { reelData, symbols, symbolsPrize, winScenarios } from "../config";
import { wait } from "../utils/misc";
import { urlParams } from "../main";

export default class Game extends Scene {
  label = "Game";

  private background!: Node;
  private betMenu!: BetMenu;
  private stripes!: Node[];
  private reels!: Reel[];
  private maskFrame!: Graphics;

  load() {
    this.background = new Node({ texture: "ReelFrame.png", y: 20 });
    this.betMenu = new BetMenu({
      onMainButton: () => {
        this.startRound();
      },
    });

    this.stripes = [
      new Node({ texture: "ReelSeperator.png", x: -150 }),
      new Node({ texture: "ReelSeperator.png", x: 150 }),
    ];

    this.reels = [
      new Reel({ id: 0, x: -300 }),
      new Reel({ id: 1, x: 0 }),
      new Reel({ id: 2, x: 300 }),
    ];

    this.maskFrame = new Graphics();

    this.addChild(
      this.background,
      this.betMenu,
      this.maskFrame,
      ...this.reels,
      ...this.stripes,
    );
  }

  onResize(ori: Orientation): void {
    if (ori == "portrait") {
      this.betMenu.position.set(0, 700);
    } else {
      this.betMenu.position.set(720, 15);
    }

    this.maskFrame.rect(-450, -375, 900, 750).fill(0xffffff);

    this.reels[0].mask = this.maskFrame;
    this.reels[1].mask = this.maskFrame;
    this.reels[2].mask = this.maskFrame;

    this.betMenu.onResize(ori);
  }

  destroy() {
    super.destroy();
  }

  async startRound() {
    this.betMenu.reset();

    const force = urlParams.get("forceWin") === "true";
    const rndWin = Math.floor(Math.random() * winScenarios.length);
    const stops = force ? winScenarios[rndWin] : [];

    const reelsIds = this.reels.map(async (reel, i) => reel.spin(stops[i]));
    const matrix: number[][] = [];
    reelsIds.forEach((ids: Promise<number[]>) => {
      ids.then((data) => {
        matrix.push(data);
      });
    });

    await Promise.all(reelsIds);

    const winLines = this.checkPrize(matrix);

    winLines.forEach((line) => {
      for (let i = 0; i < 3; i++) {
        const symId = matrix[i][line];
        this.reels[i].symbols[symId].win();
      }
    });

    await wait(winLines.length ? 1 : 0);
    this.finishRound();
  }

  checkPrize(ids: number[][]) {
    const winLines = [];
    for (let row = 0; row < 3; row++) {
      const line = new Set();
      for (let i = 0; i < 3; i++) {
        const sym = reelData[ids[i][row]];
        line.add(sym);
      }
      if (line.size == 1) {
        winLines.push(row);
        const id = [...line][0] as number;
        const winSym = symbols[id];
        const prize = symbolsPrize[winSym];

        this.betMenu.addToPrize(prize);
      }
      if (line.size == 2 && line.has(0)) {
        winLines.push(row);
        line.delete(0);
        const id = [...line][0] as number;
        const winSym = symbols[id];
        const prize = symbolsPrize[winSym];

        this.betMenu.addToPrize(prize);
      }
    }

    return winLines;
  }

  async finishRound() {
    gsap
      .to(this.background.children[0], {
        alpha: 1,
        duration: 2,
        ease: "back.in",
      })
      .play();

    this.betMenu.enableMainBtn();
  }
}
