type GameDimensions = {
  width: number;
  height: number;
};

export const LANDSCAPE_SIZE: GameDimensions = {
  width: 1920,
  height: 1080,
};

export const PORTRAIT_SIZE: GameDimensions = {
  width: 1280,
  height: 1800,
};

// Mocked reel
export const reelData = [
  0, 1, 2, 3, 7, 3, 6, 2, 5, 7, 4, 1, 0, 6, 7, 3, 2, 5, 7, 4, 6, 1, 7, 0, 3, 5,
  2, 7, 4, 6,
];

type SymbolName =
  | "Wild"
  | "Seven"
  | "Bar"
  | "Diamond"
  | "Bell"
  | "Cherry"
  | "Lemon"
  | "Plum";

export const symbols = [
  "Wild",
  "Seven",
  "Bar",
  "Diamond",
  "Bell",
  "Cherry",
  "Lemon",
  "Plum",
] as SymbolName[];

export const symbolsPrize = {
  Wild: 15,
  Seven: 100,
  Bar: 50,
  Diamond: 20,
  Bell: 10,
  Cherry: 5,
  Lemon: 2,
  Plum: 1,
};

export const winScenarios = [
  [1, 11, 1],
  [2, 12, 1],
  [4, 12, 23],
  [29, 20, 6],
  [7, 16, 26],
];
