import type { GamePiece, BoardState } from "@/components/quarto-game"

// Generate all 16 unique Quarto pieces
export function generateQuartoPieces(): GamePiece[] {
  const pieces: GamePiece[] = []
  let id = 0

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
          })
        }
      }
    }
  }

  return pieces
}

// Check if there's a winning line on the board
export function checkWinner(board: BoardState): { hasWinner: boolean; line: number[] | null } {
  // All possible winning lines (rows, columns, diagonals)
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
  ]

  for (const line of lines) {
    const pieces = line.map((i) => board[i]).filter(Boolean) as GamePiece[]

    // Skip if the line doesn't have 4 pieces
    if (pieces.length !== 4) continue

    // Check each attribute for a match across all 4 pieces
    if (pieces.every((p) => p.tall) || pieces.every((p) => !p.tall)) {
      return { hasWinner: true, line }
    }
    if (pieces.every((p) => p.dark) || pieces.every((p) => !p.dark)) {
      return { hasWinner: true, line }
    }
    if (pieces.every((p) => p.square) || pieces.every((p) => !p.square)) {
      return { hasWinner: true, line }
    }
    if (pieces.every((p) => p.solid) || pieces.every((p) => !p.solid)) {
      return { hasWinner: true, line }
    }
  }

  return { hasWinner: false, line: null }
}

