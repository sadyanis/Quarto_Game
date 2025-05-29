import type {
  BoardState,
  //Level,
  GamePiece,
  Levels,
} from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";
import { evaluate } from "./negAlphaBeta";

export function minimax(
  board: BoardState,
  depth: number,
  isMaximizing: boolean,
  gameLevel: Levels,
  maxDepth: number,
  currentPiece: GamePiece, // piece a poser
  availablePieces: GamePiece[]
): { score: number } {
  // Cas terminal : victoire / match nul / profondeur atteinte
  if (checkWinner(board, gameLevel))
    return { score: isMaximizing ? -1000 : 1000 };
  if (depth === 0 || availablePieces.length === 0)
    return { score: evaluate(board, gameLevel) };

  let bestScore = isMaximizing ? -Infinity : Infinity; //si on maximize on part de moins l'infinie

  for (let i = 0; i < board.length; i++) {
    // loop sur les positions possible
    if (board[i] !== null) continue;

    const newBoard = [...board];
    newBoard[i] = currentPiece;

    if (checkWinner(newBoard, gameLevel)) {
      const winScore = isMaximizing ? 1000 : -1000;
      return { score: winScore };
    } // si on peut gagner juste apres avoir joue, on retourne un scroe favorable

    // choisir
    for (const nextPiece of availablePieces) {
      // ici on looop sur les pieces possibles
      const nextRemaining = availablePieces.filter((p) => p !== nextPiece);

      // un seul appel par iteration => on
      const result = minimax(
        newBoard,
        depth - 1,
        !isMaximizing,
        gameLevel,
        maxDepth,
        nextPiece,
        nextRemaining
      );

      const score = result.score;

      if (isMaximizing) bestScore = Math.max(bestScore, score);
      else bestScore = Math.min(bestScore, score);
    }
  }

  return { score: bestScore };
}

export function approfIteratifMinimax(
  board: BoardState,
  isMaximizing: boolean,
  maxDepth: number,
  gameLevel: Levels,
  timeLimit: number,
  currentPiece: GamePiece, // La pièce à placer maintenant
  availablePieces: GamePiece[]
): {
  bestMoveIndex: number | null;
  bestGivenPiece: GamePiece | null;
  score: number;
} {
  let bestMoveIndex = -1;
  let bestGivenPiece: GamePiece | null = null;
  let bestScore = isMaximizing ? -Infinity : Infinity;

  const startTime = Date.now();

  for (let depth = 1; depth <= maxDepth; depth++) {
    if (Date.now() - startTime > timeLimit) break;

    //boucler sur toutes les cases vides
    for (let i = 0; i < board.length; i++) {
      if (board[i] !== null) continue;

      // place piece actuelle sur la case i
      const newBoard = [...board];
      newBoard[i] = currentPiece;

      // si le coup gagne immédiatement
      if (checkWinner(newBoard, gameLevel)) {
        const winScore = isMaximizing ? 1000 : -1000;
        return { bestMoveIndex: i, bestGivenPiece: null, score: winScore };
      }

      // Pour chaque piece qu’on peut donner à l'adversaire ensuite
      for (const givenPiece of availablePieces) {
        const remaining = availablePieces.filter((p) => p !== givenPiece);

        const evalResult = minimax(
          newBoard,
          depth - 1,
          !isMaximizing,
          gameLevel,
          maxDepth,
          givenPiece,
          remaining
        );

        if (Date.now() - startTime > timeLimit) break;

        const evalScore = evalResult.score;

        // Maximiser ou minimiser
        if (
          (isMaximizing && evalScore > bestScore) ||
          (!isMaximizing && evalScore < bestScore)
        ) {
          bestScore = evalScore;
          bestMoveIndex = i;
          bestGivenPiece = givenPiece;
        }
      }
    }
  }

  if (bestMoveIndex === -1) {
    bestMoveIndex = board.findIndex((cell) => cell === null);
  }

  return { bestMoveIndex, bestGivenPiece, score: bestScore };
}
