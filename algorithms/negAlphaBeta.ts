import type { GamePiece, BoardState, Levels}  from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";
// NegAlphaBeta algorithm for Quarto game
export function negAlphaBeta( board : BoardState , depth: number , availablePieces: GamePiece[],alpha: number, beta: number ,gameLevel: Levels): number {
    if (depth < 1 ) return evaluate(board, gameLevel);
    if(!board.includes(null)) return evaluate(board, gameLevel);
    let score = -Infinity;   
    // evaluer tous les coups possibles
    for (let i = 0 ; i < board.length ; i++) {
        if (board[i] === null) {
            // essayer de placer une piece sur le plateau
            
                const piece = { id: -1, tall: false, dark: false, square: false, solid: false, selected: false }; // Simulation d'un coup
                
                board[i] = piece;
                const newAvailablePieces = availablePieces;
                
                score = Math.max(score, -negAlphaBeta(board, depth - 1, newAvailablePieces, -beta, -alpha, gameLevel));
                board[i] = null;
                // elaguer l'arbre
                alpha = Math.max(alpha, score);
                if (alpha >= beta) break;
            
        }
    }
    return score;
  
}
function evaluate(board: BoardState, gameLevel: Levels): number {
    // evalation des chances de gagner
    let score = 0;
    const result = checkWinner(board, gameLevel);
    // si il y a un gagnant, on favorise les victoires rapides
    if (result.hasWinner) {
        return 100; // Favorise les victoires rapides
    }
    if (!board.includes(null)) {
        return 0; // Match nul
    }
     // verifier si 3 pieces sont aligné puis 2 pieces sinon retourner 0
     // verifier dans bord si il y a 3 pieces alignées
        // 1. Compter les alignements de 3 pièces avec au moins un attribut commun
        const tripleAlignments = countAlignments(board, 3);
        score += tripleAlignments * 50;  // Bonus important pour 3 alignées
    
        // 2. Compter les alignements de 2 pièces avec au moins un attribut commun
        const doubleAlignments = countAlignments(board, 2);
        score += doubleAlignments * 20;  // Bonus modéré pour 2 alignées
    
    
        // 4. Bonus pour contrôle du centre (cases 5,6,9,10 dans un plateau 4x4)
        const centerPositions = [5, 6, 9, 10];
        const centerControl = board.filter((piece, index) => 
            piece !== null && centerPositions.includes(index)
        ).length;
        score += centerControl * 15;
    
        return score;
    }  
    // Helper 1: Compte les alignements de N pièces partageant au moins 1 attribut
    function countAlignments(board: BoardState, targetLength: number): number {
        const lines = getAllLines();  // Toutes les lignes/colonnes/diagonales possibles
        let count = 0;
    
        for (const line of lines) {
            const pieces = line.map(i => board[i]).filter(Boolean) as GamePiece[];
            if (pieces.length !== targetLength) continue;
    
            // Vérifier chaque attribut
            const attributes: (keyof GamePiece)[] = ['tall', 'dark', 'square', 'solid'];
            for (const attr of attributes) {
                if (pieces.every(p => p[attr]) || pieces.every(p => !p[attr])) {
                    count++;
                    break;  // Un seul attribut commun suffit
                }
            }
        }
        return count;
    }
    // Helper 3: Génère toutes les lignes gagnantes possibles (4x4)
    function getAllLines(): number[][] {
        return [
            // Lignes horizontales
            [0,1,2,3], [4,5,6,7], [8,9,10,11], [12,13,14,15],
            // Lignes verticales
            [0,4,8,12], [1,5,9,13], [2,6,10,14], [3,7,11,15],
            // Diagonales
            [0,5,10,15], [3,6,9,12]
        ];
    }  