import type { BoardState, GamePiece, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";
import { evaluate } from "./negAlphaBeta";

export function negamax(
  board: BoardState,
  depth: number,
  gameLevel: Levels,
  currentPiece: GamePiece,
  availablePieces: GamePiece[],
  color: number
): { score: number } {
  if (checkWinner(board, gameLevel)) return { score: -1000 * color };
  if (depth === 0 || availablePieces.length === 0)
    return { score: color * evaluate(board, gameLevel) };

  let bestScore = -Infinity;

  for (let i = 0; i < board.length; i++) {
    if (board[i] !== null) continue;

    const newBoard = [...board];
    newBoard[i] = currentPiece;

    if (checkWinner(newBoard, gameLevel)) return { score: 1000 * color };

    for (const nextPiece of availablePieces) {
      const nextRemaining = availablePieces.filter((p) => p !== nextPiece);

      const result = negamax(
        newBoard,
        depth - 1,
        gameLevel,
        nextPiece,
        nextRemaining,
        -color
      );

      const score = -result.score;
      bestScore = Math.max(bestScore, score);
    }
  }

  return { score: bestScore };
}

// APPROFONDISSMENT ITERATIF:
// l'approfondissemrnt iteratif utilise le move ordering (ordonne les meilleure coups), --> Docn on gagne du temps ce qui nous permet
// d'aller plus profond dans l'arbre et donc ameiore la fiabilite par rapport aux versions avec profondeur fixe ici egale a 3(depth = 3)

export function approfIteratifNegamax(
  board: BoardState,
  maxDepth: number,
  gameLevel: Levels,
  timeLimit: number,
  currentPiece: GamePiece, // pièce reçue à placer
  availablePieces: GamePiece[]
): {
  bestMoveIndex: number | null;
  bestGivenPiece: GamePiece | null;
  score: number;
} {
  let bestMoveIndex: number | null = null;
  let bestGivenPiece: GamePiece | null = null;
  let bestScore = -Infinity;

  const startTime = Date.now();

  for (let depth = 1; depth <= maxDepth; depth++) {
    if (Date.now() - startTime > timeLimit) break;

    for (let i = 0; i < board.length; i++) {
      if (board[i] !== null) continue;

      const newBoard = [...board];
      newBoard[i] = currentPiece;

      if (checkWinner(newBoard, gameLevel)) {
        return { bestMoveIndex: i, bestGivenPiece: null, score: 1000 };
      }

      for (const givenPiece of availablePieces) {
        const remaining = availablePieces.filter((p) => p !== givenPiece);

        if (Date.now() - startTime > timeLimit) break;

        const result = negamax(
          newBoard,
          depth - 1,
          gameLevel,
          givenPiece,
          remaining,
          -1 // on passe au joueur adverse
        );

        const evalScore = -result.score; // inversion du point de vue

        if (evalScore > bestScore) {
          bestScore = evalScore;
          bestMoveIndex = i;
          bestGivenPiece = givenPiece;
        }
      }
    }
  }

  return { bestMoveIndex, bestGivenPiece, score: bestScore };
}
