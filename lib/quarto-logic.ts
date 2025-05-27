import type { GamePiece, BoardState, Levels } from "@/components/quarto-game";

// Génère les 16 pièces uniques de Quarto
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

// Vérifie s'il y a une ligne gagnante sur le plateau
export function checkWinner(
  board: BoardState,
  level: Levels,
): {
  hasWinner: boolean;
  line: number[] | null;
  attribute?: string | null;
} {
  // Configurations niveau 1
  const lines = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [8, 9, 10, 11],
    [12, 13, 14, 15], // lignes
    [0, 4, 8, 12],
    [1, 5, 9, 13],
    [2, 6, 10, 14],
    [3, 7, 11, 15], // colonnes
    [0, 5, 10, 15],
    [3, 6, 9, 12], // diagonales
  ];

  // Configurations niveau 2
  const smallSquare = [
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

  // Configurations niveau 3
  const bigSquare = [
    [0, 2, 8, 10],
    [1, 3, 9, 11],
    [4, 6, 12, 14],
    [5, 7, 13, 15],
  ];

  // Configurations niveau 4
  const squareTournant = [
    [1, 4, 6, 9],
    [2, 5, 7, 10],
    [5, 8, 10, 13],
    [6, 9, 11, 14],
  ];

  const allConfigs: number[][] = [];
  if (level >= "level1") allConfigs.push(...lines);
  if (level >= "level2") allConfigs.push(...smallSquare);
  if (level >= "level3") allConfigs.push(...bigSquare);
  if (level >= "level4") allConfigs.push(...squareTournant);

  for (const line of allConfigs) {
    const pieces = line.map((i) => board[i]).filter(Boolean) as GamePiece[];
    // Si une config n'est pas remplie, on passe
    if (pieces.length !== 4) continue;

    // Vérifier victoire pour chaque config
    const result = checkWin(pieces, line);
    if (result.hasWinner) return result;
  }

  return { hasWinner: false, line: null, attribute: null };
}

// Vérifie si une ligne de 4 pièces partage un attribut commun
function checkWin(
  pieces: GamePiece[],
  line: number[]
): { hasWinner: boolean; line: number[] | null; attribute: string | null } {
  if (pieces.every((p) => p.tall) || pieces.every((p) => !p.tall)) {
    return { hasWinner: true, line, attribute: "hauteur" };
  }
  if (pieces.every((p) => p.dark) || pieces.every((p) => !p.dark)) {
    return { hasWinner: true, line, attribute: "couleur" };
  }
  if (pieces.every((p) => p.square) || pieces.every((p) => !p.square)) {
    return { hasWinner: true, line, attribute: "forme" };
  }
  if (pieces.every((p) => p.solid) || pieces.every((p) => !p.solid)) {
    return { hasWinner: true, line, attribute: "remplissage" };
  }
  return { hasWinner: false, line: null, attribute: null };
}