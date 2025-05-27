import type { GamePiece, BoardState, Levels } from "@/components/quarto-game";

// Generate all 16 unique Quarto pieces
export function generateQuartoPieces(): GamePiece[] {
  const pieces: GamePiece[] = [];
  let id = 0;

  for (let tall = 0; tall <= 1; tall++) {
    for (let dark = 0; dark <= 1; dark++) {
      for (let square = 0; square <= 1; square++) {
        for (let solid = 0; solid <= 1; solid++) {
          pieces.push({
            id: id++,
            tall: Boolean(tall),
            dark: Boolean(dark),
            square: Boolean(square),
            solid: Boolean(solid),
            selected: false,
          });
        }
      }
    }
  }

  return pieces;
}

// Check if there's a winning line on the board
export function checkWinner(
  board: BoardState,
  level: Levels,
): {
  hasWinner: boolean;
  line: number[] | null;
  attribute?: string | null;
} {
  // config niveau 1
  const lines = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [8, 9, 10, 11],
    [12, 13, 14, 15], // rows
    [0, 4, 8, 12],
    [1, 5, 9, 13],
    [2, 6, 10, 14],
    [3, 7, 11, 15], // columns
    [0, 5, 10, 15],
    [3, 6, 9, 12], // diagonals
  ];

  // config nivaeu 2
  let smallSquare = [
    [0, 1, 4, 5],
    [1, 2, 5, 6],
    [2, 3, 6, 7],
    [4, 5, 8, 9],
    [5, 6, 9, 10],
    [6, 7, 10, 11],
    [8, 9, 12, 13],
    [9, 10, 13, 14],
    [10, 11, 14, 15],
  ];

  //config niveau 3
  let bigSquare = [
    [0, 2, 8, 10],
    [1, 3, 9, 11],
    [4, 6, 12, 14],
    [5, 7, 13, 15],
  ];

  //config niveau 4
  let squareTournant = [
    [1, 4, 6, 9],
    [2, 5, 7, 10],
    [5, 8, 10, 13],
    [6, 9, 11, 14],
  ];

  let allConfigs = []; // tableau qui conteintdra toutes les config selon le niveau choisie
  if (level >= "level1") allConfigs.push(...lines); // niveau 1 --> config niveu seulemnet
  if (level >= "level2") allConfigs.push(...smallSquare); // niveau 2 --> config niveau 1 ET niveau 2
  if (level >= "level3") allConfigs.push(...bigSquare); // niveau 3 --> config niveau 1 ET niveau 2 ET inveau 3
  if (level >= "level4") allConfigs.push(...squareTournant); // niveau 4 --> config niveau 1 ET niveau 2 ET niveau 3 ET niveau 4

  for (const line of allConfigs) {
    const pieces = line.map((i) => board[i]).filter(Boolean) as GamePiece[];
    //si une config n'est pas remplit on skip
    if (pieces.length !== 4) continue;

    //verifier victoire pour allConfig
    let result = checkWin(pieces, line);
    if (result.hasWinner) return result;
  }

  return { hasWinner: false, line: null , attribute: null };
}

function checkWin(pieces: GamePiece[], line: any) {
  // Check each attribute for a match across all 4 pieces
  if (pieces.every((p) => p.tall) || pieces.every((p) => !p.tall)) {
    return { hasWinner: true, line, attribute: "hauteur" };
  }
  if (pieces.every((p) => p.dark) || pieces.every((p) => !p.dark)) {
    return { hasWinner: true, line, attribute: "couleur" };
  }
  if (pieces.every((p) => p.square) || pieces.every((p) => !p.square)) {
    return { hasWinner: true, line };
  }
  if (pieces.every((p) => p.solid) || pieces.every((p) => !p.solid)) {
    return { hasWinner: true, line, attribute: "bordure" };
  }
  return { hasWinner: false, line: null };
}

