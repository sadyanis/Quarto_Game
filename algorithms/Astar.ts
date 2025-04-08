import type { GamePiece, BoardState, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";

export function aStar(
  board: BoardState,
  availablePieces: GamePiece[],
  selectedPiece: GamePiece | null,
  gameLevel: Levels
): { piece?: GamePiece; position?: number } {
  // si une pièce est déjà sélectionnée, on cherche seulement le meilleur placement
  if (selectedPiece) {
    return findBestPosition(board, selectedPiece, gameLevel);
  }
  // sinon, on cherche la meilleure pièce à donner
  else {
    return findBestPiece(board, availablePieces, gameLevel);
  }
}

function findBestPiece(
  board: BoardState,
  availablePieces: GamePiece[],
  gameLevel: Levels
): { piece: GamePiece } {
  let bestPiece = availablePieces[0];
  let bestScore = -Infinity;

  for (const piece of availablePieces) {
    let worstScore = Infinity;

    // évaluer tous les placements possibles de cette pièce
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        const newBoard = [...board];
        newBoard[i] = piece;
        const score = evaluateBoard(newBoard, gameLevel);
        
        if (score < worstScore) {
          worstScore = score;
        }
      }
    }

    if (worstScore > bestScore) {
      bestScore = worstScore;
      bestPiece = piece;
    }
  }

  return { piece: bestPiece };
}

function findBestPosition(
  board: BoardState,
  piece: GamePiece,
  gameLevel: Levels
): { position: number } {
  let bestPosition = 0;
  let bestScore = -Infinity;

  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      const newBoard = [...board];
      newBoard[i] = piece;
      const score = evaluateBoard(newBoard, gameLevel);

      if (score > bestScore) {
        bestScore = score;
        bestPosition = i;
      }
    }
  }

  return { position: bestPosition };
}

function evaluateBoard(board: BoardState, gameLevel: Levels): number {
  const result = checkWinner(board, gameLevel);
  if (result.hasWinner) {
    return result.winner === 1 ? 100 : -100;
  }

  // Évalue les positions stratégiques
  let score = 0;
  const centerPositions = [5, 6, 9, 10];
  const cornerPositions = [0, 3, 12, 15];

  for (let i = 0; i < board.length; i++) {
    if (board[i]) {
      if (centerPositions.includes(i)) score += 2;
      else if (cornerPositions.includes(i)) score += 1;
    }
  }

  return score;
}