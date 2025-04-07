import type { GamePiece, BoardState, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";

export function alphaBeta(
  board: BoardState,
  depth: number,
  isMaximizing: boolean,
  alpha: number,
  beta: number,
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
        const evalScore = alphaBeta(
          board,
          depth + 1,
          false,
          alpha,
          beta,
          gameLevel
        );
        board[i] = null; // Annulation du coup
        maxEval = Math.max(maxEval, evalScore);
        alpha = Math.max(alpha, evalScore);
        if (beta <= alpha) break; // Élagage Alpha-Beta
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
        const evalScore = alphaBeta(
          board,
          depth + 1,
          true,
          alpha,
          beta,
          gameLevel
        );
        board[i] = null; // Annulation du coup
        minEval = Math.min(minEval, evalScore);
        beta = Math.min(beta, evalScore);
        if (beta <= alpha) break; // Élagage Alpha-Beta
      }
    }
    return minEval;
  }
}
