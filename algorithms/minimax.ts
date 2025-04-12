import type { BoardState, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";

export function minimax(
  board: BoardState,
  depth: number,
  isMaximizing: boolean,
  gameLevel: Levels,
  maxDepth: number
): number {
  if (depth > maxDepth) return 0;

  // index de cellules jouees
  let i = 0;
  board.forEach((cell) => {
    if (cell !== null) i++;
  });

  // sert a rien de verifier victoire si moins de 3 pieces ont ete deposee
  if (i > 3) {
    const result = checkWinner(board, gameLevel);

    if (result.hasWinner) {
      // gagner tot
      return isMaximizing ? -10 + depth : 10 - depth; // Favorise les victoires rapides
    }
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
        const evalScore = minimax(board, depth + 1, false, gameLevel, maxDepth);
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
        const evalScore = minimax(board, depth + 1, true, gameLevel, maxDepth);
        board[i] = null; // Annulation du coup
        minEval = Math.min(minEval, evalScore);
      }
    }
    return minEval;
  }
}

// Approfondissement iteratif Minimax
export function approfIteratifMinimax(
  board: BoardState,
  isMaximizing: boolean,
  maxDepth: number,
  gameLevel: Levels,
  timeLimit: number // Limite de temps en millisecondes
): { bpiece: number | null; score: number } {
  let bpiece: number | null = null;
  let score = -Infinity;
  const startTime = Date.now();

  for (let depth = 1; depth <= maxDepth; depth++) {
    if (Date.now() - startTime > timeLimit) break;

    let currentbpiece: number | null = null;
    let currentMaxEval = -Infinity;
    let moves = [];
    console.log("Board: ", board);
    for (let i = 0; i < board.length; i++) {
      if (board.every((cell: any) => cell === null)) {
        maxDepth = 3;
      }

      if (Date.now() - startTime > timeLimit) break;

      if (board[i] === null) {
        board[i] = {
          id: -1,
          tall: false,
          dark: false,
          square: false,
          solid: false,
          selected: false,
        }; // Simulation d'un coup
        const evalScore = minimax(
          board,
          depth + 1,
          !isMaximizing,
          gameLevel,
          maxDepth
        );
        moves.push({ index: i, valeur: evalScore });
        board[i] = null; // Annulation du coup

        if (evalScore > currentMaxEval) {
          currentMaxEval = evalScore;
          currentbpiece = i; // Mise à jour du meilleur coup pour cette profondeur
        }
      }
    }

    moves.sort((a, b) => b.valeur - a.valeur); // trie les coups selon leurs valeur de max en min

    //Utiliser le tableaux des meilleures coups
    if (moves.length > 0) {
      currentMaxEval = moves[0].valeur;
      currentbpiece = moves[0].index;
    }
    // Mettre à jour le meilleur coup et le meilleur score
    if (currentMaxEval > score) {
      score = currentMaxEval;
      bpiece = currentbpiece;
    }
  }
  return { bpiece, score };
}
