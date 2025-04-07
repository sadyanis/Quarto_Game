import type { BoardState, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";

export function negamax(
  board: BoardState,
  depth: number,
  joueur: number,
  gameLevel: Levels
): number {
  if (depth > 3) return 0;

  const result = checkWinner(board, gameLevel);

  if (result.hasWinner) {
    return joueur * (10 - depth);
  }

  if (!board.includes(null)) {
    return 0; // Match nul
  }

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
      const evalScore = negamax(board, depth + 1, -joueur, gameLevel);
      board[i] = null; // Annulation du coup
      maxEval = Math.max(maxEval, evalScore);
    }
  }
  //retorune tjrs max
  return maxEval;
}
