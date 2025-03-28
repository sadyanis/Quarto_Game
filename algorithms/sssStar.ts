import type { GamePiece, BoardState, Levels } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";

export function sssStar(
    board: BoardState,
    depth: number,
    maximizingPlayer: boolean,
    gameLevel: Levels
  ): number {
    if (depth === 0) return evaluateBoard(board, maximizingPlayer, gameLevel); // Base case
  
    let heap: { score: number; board: BoardState }[] = [];
  
    function evaluateBoard(board: BoardState, maximizing: boolean, gameLevel: Levels): number {
      const result = checkWinner(board, gameLevel);
      if (result.hasWinner) {
        return maximizing ? 1000 - depth : depth - 1000; // Stronger depth impact
      }
      return heuristicScore(board, maximizing); // New heuristic function
    }
  
    function heuristicScore(board: BoardState, maximizing: boolean): number {
      let score = 0;
      
      // Give higher priority to center positions
      const centerPositions = [5, 6, 9, 10];
      centerPositions.forEach((pos) => {
        if (board[pos] !== null) {
          score += maximizing ? 10 : -10;
        }
      });
  
      // Slightly prioritize corners
      const cornerPositions = [0, 3, 12, 15];
      cornerPositions.forEach((pos) => {
        if (board[pos] !== null) {
          score += maximizing ? 5 : -5;
        }
      });
  
      return score;
    }
  
    function generateChildren(board: BoardState, maximizing: boolean): BoardState[] {
      let children: BoardState[] = [];
      let emptyPositions = board.map((cell, index) => (cell === null ? index : -1)).filter((idx) => idx !== -1);
  
      for (let i of emptyPositions) {
        let newBoard = [...board];
        newBoard[i] = { id: i, tall: false, dark: false, square: false, solid: false, selected: true };
        children.push(newBoard);
      }
  
      return children;
    }
  
    heap.push({ score: evaluateBoard(board, maximizingPlayer, gameLevel), board });
  
    let bestScore = maximizingPlayer ? -Infinity : Infinity;
  
    while (heap.length > 0) {
      let node = heap.pop();
      if (!node) continue;
  
      if (depth === 0 || checkWinner(node.board, gameLevel).hasWinner) {
        return node.score;
      }
  
      let children = generateChildren(node.board, maximizingPlayer);
      
      for (let child of children) {
        let score = evaluateBoard(child, maximizingPlayer, gameLevel);
        
        // **Early exit if a winning move is found**
        if (score === 1000 || score === -1000) {
          return score;
        }
  
        if (maximizingPlayer) {
          bestScore = Math.max(bestScore, score);
        } else {
          bestScore = Math.min(bestScore, score);
        }
  
        heap.push({ score, board: child });
      }
    }
  
    return bestScore; // Return best found score
  }
  
  