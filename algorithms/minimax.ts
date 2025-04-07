import type { BoardState, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";

export function minimax(
  board: BoardState,
  depth: number,
  isMaximizing: boolean,
  gameLevel: Levels
): number {
  if (depth > 3) return 0;

  const result = checkWinner(board, gameLevel);

  if (result.hasWinner) {
    return isMaximizing ? -10 + depth : 10 - depth; // Favorise les victoires rapides
  }

  if (!board.includes(null)) {
    return 0; // Match nul
  }

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = {
          id: -1,
          tall: false,
          dark: false,
          square: false,
          solid: false,
          selected: false,
        }; // Simulation d'un coup
        const evalScore = minimax(board, depth + 1, false, gameLevel);
        board[i] = null; // Annulation du coup
        maxEval = Math.max(maxEval, evalScore);
      }
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = {
          id: -1,
          tall: true,
          dark: true,
          square: true,
          solid: true,
          selected: false,
        }; // Simulation d'un coup
        const evalScore = minimax(board, depth + 1, true, gameLevel);
        board[i] = null; // Annulation du coup
        minEval = Math.min(minEval, evalScore);
      }
    }
    return minEval;
  }
}
