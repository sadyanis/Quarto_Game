import { BoardState, GamePiece, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";
import { Console } from "console";
import { CodeSquare } from "lucide-react";

type NodeType = "MAX" | "MIN";

// Configuration des poids pour différents motifs
const EVALUATION_WEIGHTS = {
  basicLine: 1.0,
  smallSquare: 0.8,
  bigSquare: 0.6,
  rotatedSquare: 0.5,
  winningMove: 1000,
  blockingMove: 800,
  twoWayThreat: 500,
  centerControl: 0.2
};

function convertTo2d(board: BoardState): (GamePiece | null)[][] {
  return Array.from({ length: 4 }, (_, i) => board.slice(i * 4, (i + 1) * 4));
}

function getCommonProperties(pieces: GamePiece[]): {
  count: number;
  types: string[];
} {
  if (pieces.length <= 1) return { count: 0, types: [] };

  const properties = [
    { name: "tall", value: pieces[0].tall },
    { name: "dark", value: pieces[0].dark },
    { name: "square", value: pieces[0].square },
    { name: "solid", value: pieces[0].solid }
  ];

  const commonProps = properties.filter(prop =>
    pieces.every(p => p[prop.name as keyof GamePiece] === prop.value)
  );

  return {
    count: commonProps.length,
    types: commonProps.map(p => p.name)
  };
}

function evaluateLinePotential(line: (GamePiece | null)[]): number {
  const pieces = line.filter(Boolean) as GamePiece[];
  if (pieces.length < 2) return 0;

  const { count: commonProps } = getCommonProperties(pieces);
  return Math.pow(2, commonProps) * pieces.length;
}

function evaluateSmallSquares(board2D: (GamePiece | null)[][]): number {
  let score = 0;
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const square = [
        board2D[i][j], board2D[i][j+1],
        board2D[i+1][j], board2D[i+1][j+1]
      ];
      
      const pieces = square.filter(Boolean) as GamePiece[];
      if (pieces.length >= 2) {
        const { count: commonProps } = getCommonProperties(pieces);
        score += commonProps * pieces.length;
      }
    }
  }
  
  return score * EVALUATION_WEIGHTS.smallSquare;
}

function evaluateAdvancedPatterns(board2D: (GamePiece | null)[][]): {
  bigSquares: number;
  rotatedSquares: number;
  centerControl: number;
} {
  let bigSquares = 0;
  let rotatedSquares = 0;
  let centerControl = 0;

  // Big squares (coins)
  const bigSquarePatterns = [
    [board2D[0][0], board2D[0][2], board2D[2][0], board2D[2][2]],
    [board2D[0][1], board2D[0][3], board2D[2][1], board2D[2][3]],
    [board2D[1][0], board2D[1][2], board2D[3][0], board2D[3][2]],
    [board2D[1][1], board2D[1][3], board2D[3][1], board2D[3][3]]
  ];

  // Rotated squares (diamonds)
  const rotatedSquarePatterns = [
    [board2D[0][1], board2D[1][0], board2D[2][1], board2D[1][2]],
    [board2D[0][2], board2D[1][1], board2D[2][2], board2D[1][3]],
    [board2D[1][1], board2D[2][0], board2D[3][1], board2D[2][2]],
    [board2D[1][2], board2D[2][1], board2D[3][2], board2D[2][3]]
  ];

  // Center control
  const centerPieces = [
    board2D[1][1], board2D[1][2],
    board2D[2][1], board2D[2][2]
  ].filter(Boolean).length;

  bigSquarePatterns.forEach(pattern => {
    const pieces = pattern.filter(Boolean) as GamePiece[];
    if (pieces.length >= 2) {
      const { count: commonProps } = getCommonProperties(pieces);
      bigSquares += commonProps * pieces.length;
    }
  });

  rotatedSquarePatterns.forEach(pattern => {
    const pieces = pattern.filter(Boolean) as GamePiece[];
    if (pieces.length >= 2) {
      const { count: commonProps } = getCommonProperties(pieces);
      rotatedSquares += commonProps * pieces.length;
    }
  });

  centerControl = centerPieces * EVALUATION_WEIGHTS.centerControl;

  return {
    bigSquares: bigSquares * EVALUATION_WEIGHTS.bigSquare,
    rotatedSquares: rotatedSquares * EVALUATION_WEIGHTS.rotatedSquare,
    centerControl
  };
}

function detectImmediateThreats(board2D: (GamePiece | null)[][], nodeType: NodeType): number {
  let threatScore = 0;
  const lines = [
    // Rows
    ...board2D,
    // Columns
    ...Array.from({ length: 4 }, (_, i) => board2D.map(row => row[i])),
    // Diagonals
    [board2D[0][0], board2D[1][1], board2D[2][2], board2D[3][3]],
    [board2D[0][3], board2D[1][2], board2D[2][1], board2D[3][0]]
  ];

  for (const line of lines) {
    const pieces = line.filter(Boolean) as GamePiece[];
    if (pieces.length === 3) {
      const { count: commonProps } = getCommonProperties(pieces);
      if (commonProps > 0) {
        threatScore += (nodeType === "MAX" ? 1 : -1) * 
          EVALUATION_WEIGHTS.blockingMove * (commonProps + 1);
      }
    }
  }

  return threatScore;
}

export function evaluateBoard(
  board: BoardState, 
  nodeType: NodeType,
  level: Levels
): number {
  const board2D = convertTo2d(board);
  let score = 0;
  // check if the player can win directly

  // Évaluation des lignes de base
  const basicLinesScore = evaluateBasicLines(board2D);
  score += basicLinesScore * EVALUATION_WEIGHTS.basicLine;

  // Détection des menaces immédiates
  score += detectImmediateThreats(board2D, nodeType);

  // Évaluations supplémentaires selon le niveau
  if (level === "level2" || level === "level3") {
    const smallSquaresScore = evaluateSmallSquares(board2D);
    score += smallSquaresScore;
    
    if (level === "level3") {
      const { bigSquares, rotatedSquares, centerControl } = evaluateAdvancedPatterns(board2D);
      score += bigSquares + rotatedSquares + centerControl;
    }
  }

  // Bonus pour le contrôle du centre
  const centerPieces = [
    board2D[1][1], board2D[1][2],
    board2D[2][1], board2D[2][2]
  ].filter(Boolean).length;
  score += centerPieces * EVALUATION_WEIGHTS.centerControl;

  // Normalisation du score
  const normalizedScore = Math.tanh(score / 100);

  return nodeType === "MAX" ? normalizedScore : -normalizedScore;
}

function evaluateBasicLines(board2D: (GamePiece | null)[][]): number {
  let score = 0;
  
  // Lignes et colonnes
  for (let i = 0; i < 4; i++) {
    // Lignes horizontales
    score += evaluateLinePotential(board2D[i]);
    
    // Lignes verticales
    const column = board2D.map(row => row[i]);
    score += evaluateLinePotential(column);
  }
  
  // Diagonales
  const diag1 = [board2D[0][0], board2D[1][1], board2D[2][2], board2D[3][3]];
  const diag2 = [board2D[0][3], board2D[1][2], board2D[2][1], board2D[3][0]];
  
  score += evaluateLinePotential(diag1);
  score += evaluateLinePotential(diag2);
  
  return score;
}

// Vérifier si une pièce peut gagner directement
function checkImediateWinner(
  board: BoardState,
  piece: GamePiece,
  gameLevel: Levels,
): Boolean {
  // Trouver toutes les positions vides sur le plateau
  const emptyPositions = board
    .map((cell, index) => (cell === null ? index : -1))
    .filter((i) => i !== -1);

  // Parcourir toutes les positions vides
  for (const position of emptyPositions) {
    // Simuler le placement de la pièce
    const testBoard = [...board];
    testBoard[position] = piece;

    // Vérifier si ce placement mène à une victoire
    if (checkWinner(testBoard, gameLevel).hasWinner) {
      // Retourner un score élevé ou faible selon le joueur
      return true;
    }
  }
  return false;
}

  
function evaluatePieceDanger(piece: GamePiece, board: BoardState, gameLevel: Levels): number {
  let maxDanger = -Infinity;
  const emptyPositions = board.map((cell, index) => cell === null ? index : -1).filter(i => i !== -1);

  for (const position of emptyPositions) {
    const newBoard = [...board];
    newBoard[position] = piece;
    
    const danger = evaluateBoard(newBoard, "MIN", gameLevel);
    if (danger > maxDanger) {
      maxDanger = danger;
    }
  }

  return maxDanger;
}

export function selectLeastDangerousPiece(
  board: BoardState,
  pieces: GamePiece[],
  gameLevel: Levels
): GamePiece | null {
  let leastDangerousPiece: GamePiece | null = null;
  let lowestDangerScore = Infinity;

  for (const piece of pieces) {
    // Vérifier si la pièce permet de gagner immédiatement
    const immediateWinScore = checkImediateWinner(board, piece, gameLevel);

    if (!immediateWinScore) {
      // Si la pièce ne permet pas de gagner immédiatement, évaluer son danger
      const dangerScore = evaluatePieceDanger(piece, board, gameLevel);

      // Mettre à jour la pièce la moins dangereuse
      if (dangerScore < lowestDangerScore) {
        lowestDangerScore = dangerScore;
        leastDangerousPiece = piece;
      }
    } else {
      // Si la pièce permet de gagner immédiatement, on l'ignore
      console.log(`La pièce ${piece.id} permet de gagner immédiatement, elle est ignorée.`);
    }
  }

  // Retourner la pièce la moins dangereuse trouvée, ou null si aucune n'est valide
  return leastDangerousPiece;
}