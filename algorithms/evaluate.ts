import { BoardState, GamePiece } from "@/components/quarto-game";

// Define or import NodeType
type NodeType = "MAX" | "MIN";

/*
 * Convertit le tableau 1D en tableau 2D
 */
function convertTo2d(board: BoardState): (GamePiece | null)[][] {
  const board2D: (GamePiece | null)[][] = [];
  for (let i = 0; i < 4; i++) {
    board2D.push(board.slice(i * 4, (i + 1) * 4));
  }
  return board2D;
}
/**
 * Évalue une ligne potentielle
 */
function evaluatePotentialLine(line: (GamePiece | null)[]): number {
  const pieces = line.filter(Boolean) as GamePiece[];
  
  // Si ligne vide ou complète sans victoire
  if (pieces.length === 0) return 0;
  if (pieces.length === 4) return 0;
  
  // Vérifier les propriétés communes
  const commonTall = pieces.every(p => p.tall) || pieces.every(p => !p.tall);
  const commonDark = pieces.every(p => p.dark) || pieces.every(p => !p.dark);
  const commonSquare = pieces.every(p => p.square) || pieces.every(p => !p.square);
  const commonSolid = pieces.every(p => p.solid) || pieces.every(p => !p.solid);
  
  // Compter le nombre de propriétés communes
  const commonProps = [commonTall, commonDark, commonSquare, commonSolid].filter(Boolean).length;
  
  // Score progressif: plus il y a de pièces et de propriétés communes, plus le score est élevé
  return pieces.length * commonProps * pieces.length;
}

/**
 * Évalue les propriétés communes d'un ensemble de pièces
 */
function evaluateCommonProperties(pieces: GamePiece[]): number {
  if (pieces.length <= 1) return 0;
  
  const commonTall = pieces.every(p => p.tall) || pieces.every(p => !p.tall);
  const commonDark = pieces.every(p => p.dark) || pieces.every(p => !p.dark);
  const commonSquare = pieces.every(p => p.square) || pieces.every(p => !p.square);
  const commonSolid = pieces.every(p => p.solid) || pieces.every(p => !p.solid);
  
  return [commonTall, commonDark, commonSquare, commonSolid].filter(Boolean).length;
}

/**
 * Évalue les petits carrés 2x2
 */
function evaluateSmallSquares(board2D: (GamePiece | null)[][]): number {
  let score = 0;
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const square = [
        board2D[i][j],
        board2D[i][j+1],
        board2D[i+1][j],
        board2D[i+1][j+1]
      ];
      
      const pieces = square.filter(Boolean) as GamePiece[];
      
      // Si carré incomplet
      if (pieces.length < 4) {
        // Évaluer le potentiel du carré
        const commonProps = evaluateCommonProperties(pieces);
        score += pieces.length * commonProps;
      }
    }
  }
  
  return score;
}
/**
 * Évalue les grands carrés (coins)
 */
function evaluateBigSquares(board2D: (GamePiece | null)[][]): number {
  let score = 0;
  
  const bigSquares = [
    [board2D[0][0], board2D[0][2], board2D[2][0], board2D[2][2]],
    [board2D[0][1], board2D[0][3], board2D[2][1], board2D[2][3]],
    [board2D[1][0], board2D[1][2], board2D[3][0], board2D[3][2]],
    [board2D[1][1], board2D[1][3], board2D[3][1], board2D[3][3]]
  ];
  
  for (const square of bigSquares) {
    const pieces = square.filter(Boolean) as GamePiece[];
    
    // Si carré incomplet
    if (pieces.length > 0 && pieces.length < 4) {
      const commonProps = evaluateCommonProperties(pieces);
      score += pieces.length * commonProps * 0.8; // Légèrement moins important que les lignes basiques
    }
  }
  
  return score;
}

/**
 * Évalue les carrés en forme de losange/croix
 */
function evaluateRotatedSquares(board2D: (GamePiece | null)[][]): number {
  let score = 0;
  
  const rotatedSquares = [
    [board2D[0][1], board2D[1][0], board2D[2][1], board2D[1][2]],
    [board2D[0][2], board2D[1][1], board2D[2][2], board2D[1][3]],
    [board2D[1][1], board2D[2][0], board2D[3][1], board2D[2][2]],
    [board2D[1][2], board2D[2][1], board2D[3][2], board2D[2][3]]
  ];
  
  for (const square of rotatedSquares) {
    const pieces = square.filter(Boolean) as GamePiece[];
    
    // Si carré incomplet
    if (pieces.length > 0 && pieces.length < 4) {
      const commonProps = evaluateCommonProperties(pieces);
      score += pieces.length * commonProps * 0.7; // Encore moins important
    }
  }
  
  return score;
}

/**
 * Évalue les lignes, colonnes et diagonales basiques
 */
function evaluateBasicLines(board2D: (GamePiece | null)[][]): number {
  let score = 0;
  
  // Lignes
  for (let i = 0; i < 4; i++) {
    const row = board2D[i];
    score += evaluatePotentialLine(row);
  }
  
  // Colonnes
  for (let j = 0; j < 4; j++) {
    const col = [board2D[0][j], board2D[1][j], board2D[2][j], board2D[3][j]];
    score += evaluatePotentialLine(col);
  }
  
  // Diagonales
  const diag1 = [board2D[0][0], board2D[1][1], board2D[2][2], board2D[3][3]];
  const diag2 = [board2D[0][3], board2D[1][2], board2D[2][1], board2D[3][0]];
  
  score += evaluatePotentialLine(diag1);
  score += evaluatePotentialLine(diag2);
  
  return score;
}

/**
 * Vérifie si une ligne de pièces partage au moins une propriété
 */
function checkLineProperties(pieces: (GamePiece | null)[]): number {
  if (pieces.includes(null)) return 0;
  
  // Vérifier chaque propriété
  const properties = [
    pieces.every(p => p!.tall) || pieces.every(p => !p!.tall),
    pieces.every(p => p!.dark) || pieces.every(p => !p!.dark),
    pieces.every(p => p!.square) || pieces.every(p => !p!.square),
    pieces.every(p => p!.solid) || pieces.every(p => !p!.solid)
  ];
  
  // Compter le nombre de propriétés communes
  const commonProps = properties.filter(Boolean).length;
  
  // Score basé sur le nombre de propriétés communes et le nombre de pièces
  return commonProps * pieces.length;
}

/* implementation de la fonctione d'estimations  */
export function evaluateBoard(
  board: BoardState, 
  nodeType: NodeType,
  level : string
): number { 
  // convertir la board en matrice 2d 
  const board2D = convertTo2d(board);
  let score = 0;
  // TODO: implémenter la fonction d'évaluation
  // Évaluer les lignes potentielles selon le niveau
  if (level === "facile") {
    score += evaluateBasicLines(board2D);
  } else if (level === "moyen") {
    score += evaluateBasicLines(board2D);
    score += evaluateSmallSquares(board2D) * 0.8;
  } else {
    score += evaluateBasicLines(board2D);
    score += evaluateSmallSquares(board2D);
    score += evaluateBigSquares(board2D);
    score += evaluateRotatedSquares(board2D);
  }

  return nodeType === "MAX" ? score : -score;
}