import gsap from "gsap";
import { Container, Text } from "pixi.js";
import Node from "../core/Node";

export interface BetMenuOptions {
  onMainButton: () => void;
}

export class BetMenu extends Container {
  private opt: BetMenuOptions;
  private mainBtn: Node;
  private betField: Node;
  private winField: Node;
  private betFieldValue: Text;
  private winFieldValue: Text;

  private prize = 0;

  constructor(options: BetMenuOptions) {
    super();
    this.opt = options;

    this.mainBtn = new Node({
      texture: "SpinButton.png",
      onClick: () => {
        this.mainButtonHandler();
      },
    });
    this.betField = new Node({ texture: "BetField.png" });
    this.winField = new Node({ texture: "WinField.png" });

    const textStyle = {
      fontFamily: "PixelifySans-Bold",
      fontSize: 100,
      fill: 0xffffff,
      stroke: { color: "#191850", width: 5 },
    };

    this.betFieldValue = new Text({
      text: "1$",
      style: textStyle,
    });
    this.betFieldValue.anchor.set(0.5, 0.2);

    this.winFieldValue = new Text({
      text: "0$",
      style: textStyle,
    });
    this.winFieldValue.anchor.set(0.5, 0.2);

    this.addChild(
      this.mainBtn,
      this.betField,
      this.winField,
      this.betFieldValue,
      this.winFieldValue,
    );
  }

  reset() {
    this.prize = 0;

    this.winFieldValue.text = this.prize + "$";
  }

  addToPrize(value: number) {
    this.prize += value;
    this.winFieldValue.text = this.prize + "$";
  }

  mainButtonHandler() {
    this.mainBtn.disableInteractive();
    gsap.to(this.mainBtn.scale, {
      duration: 0.1,
      x: 0.9,
      y: 0.9,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        this.opt.onMainButton();
      },
    });
  }

  enableMainBtn() {
    this.mainBtn.setInteractive();
  }

  onResize(ori: Orientation) {
    if (ori == "portrait") {
      this.mainBtn.position.set(0, 0);
      this.betField.position.set(450, 0);
      this.winField.position.set(-450, 0);
      this.betFieldValue.position.set(450, 0);
      this.winFieldValue.position.set(-450, 0);
    } else {
      this.mainBtn.position.set(0, 300);
      this.betField.position.set(0, 0);
      this.winField.position.set(0, -300);
      this.betFieldValue.position.set(0, 0);
      this.winFieldValue.position.set(0, -300);
    }
  }
}
