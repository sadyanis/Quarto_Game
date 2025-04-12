import type { BoardState, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";

export function negamax(
  board: BoardState,
  depth: number,
  joueur: number,
  gameLevel: Levels,
  maxDepth: number
): number {
  if (depth > maxDepth) return 0;
  let i = 0;
  //Optimisation: si au moins quantre pieces n'ont pas ete deposee, ca sert a rien de verifier ca
  board.forEach((cell) => {
    if (cell !== null) i++;
  });
  if (i > 3) {
    const result = checkWinner(board, gameLevel);

    if (result.hasWinner) {
      // gagner tot
      return joueur * (10 - depth);
    }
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
      const evalScore = -negamax(
        board,
        depth + 1,
        -joueur,
        gameLevel,
        maxDepth
      );
      board[i] = null; // Annulation du coup
      maxEval = Math.max(maxEval, evalScore);
    }
  }
  //retorune tjrs max
  return maxEval;
}

// APPROFONDISSMENT ITERATIF:
// l'approfondissemrnt iteratif utilise le move ordering (ordonne les meilleure coups), --> Docn on gagne du temps ce qui nous permet
// d'aller plus profond dans l'arbre et donc ameiore la fiabilite par rapport aux versions avec profondeur fixe ici egale a 3(depth = 3)

export function approfIteratifNegamax(
  board: BoardState,
  joueur: number,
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
        const evalScore = negamax(board, depth, -joueur, gameLevel, maxDepth);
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
  console.log("YES PIECE TROUVEE !!", { bpiece, score });
  return { bpiece, score };
}
