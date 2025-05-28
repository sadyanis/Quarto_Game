import { evaluateBoard,selectLeastDangerousPiece } from "@/algorithms/evaluate";
import { BoardState, GamePiece } from "@/components/quarto-game";
import { checkWinner } from "@/lib/quarto-logic";
import { Levels } from "@/components/quarto-game";
import { TranspositionTable } from "./transpositionTable";
import { AlertTriangle } from "lucide-react";
/** */
export type NoeudType = "MAX" | "MIN"; 
export type StateType = "VIVANT" | "RESOLU";

export interface GameState { 
  board: BoardState; 
  pieces: GamePiece[];  
  selectedPiece: GamePiece | null;
  nodeType: NoeudType;
  depth: number;
}

export interface sssNode { 
  state: GameState;
  type: StateType;
  value: number;
  parent: sssNode | null;
  children: sssNode[];
  move: number | GamePiece | null;
  bestChild?: sssNode | null;
}

class PriorityQueue { 
  private nodes: sssNode[] = [];

  insert(node: sssNode) {
    this.nodes.push(node);
    this.nodes.sort((a, b) => {
      if (b.value !== a.value) return b.value - a.value;
      if (a.type !== b.type) return a.type === "RESOLU" ? -1 : 1;
      return a.state.depth - b.state.depth;  
    });
  }

  extractFirst(): sssNode | null { 
    if (this.nodes.length === 0) return null;
    return this.nodes.shift() || null;
  }

  getFirst(): sssNode | null {
    return this.nodes.length > 0 ? this.nodes[0] : null;
  }

  removeSuccessorsOf(node: sssNode): void {
    this.nodes = this.nodes.filter((n) => !this.isSuccessorOf(n, node));
  }

  private isSuccessorOf(node: sssNode, ancestor: sssNode): boolean {
    let current: sssNode | null = node;
    while (current !== null) {
      if (current === ancestor) return true;
      current = current.parent;
    }
    return false;
  }

  isEmpty(): boolean {
    return this.nodes.length === 0;
  }
}

function isTerminal(state: GameState, gameLevel: Levels): boolean {
  return checkWinner(state.board, gameLevel).hasWinner || !state.board.includes(null);
}



function generateSuccessors(node: sssNode, gameLevel: Levels): sssNode[] { 
  const { state } = node;
  const successors: sssNode[] = []; 

  if (state.selectedPiece) {
    for (let i = 0; i < state.board.length; i++) { 
      if (state.board[i] === null) {
        const newBoard = [...state.board];
        newBoard[i] = state.selectedPiece;

        const newState: GameState = {
          board: newBoard,
          pieces: state.pieces.filter(p => p.id !== state.selectedPiece!.id),
          selectedPiece: null,
          nodeType: state.nodeType === "MAX" ? "MIN" : "MAX",
          depth: state.depth + 1,
        };

        successors.push({
          state: newState,
          type: "VIVANT",
          value: node.value,
          parent: node,
          children: [],
          move: i,
        });
      }
    }
  } else {
    const worstPiece = selectLeastDangerousPiece(state.board, state.pieces, gameLevel);

    if (worstPiece) {
      successors.push({
        state: {
          board: state.board,
          pieces: state.pieces.filter(p => p.id !== worstPiece.id),
          selectedPiece: null,
          nodeType: "MAX",
          depth: state.depth + 1,
        },
        type: "VIVANT",
        value: node.value,
        parent: node,
        children: [],
        move: worstPiece,
      });
    }
  }
  return successors;
}

function getRightBrother(node: sssNode): sssNode | null {
  if (!node.parent) return null;
  const siblings = node.parent.children;
  const index = siblings.indexOf(node);
  return index < siblings.length - 1 ? siblings[index + 1] : null;
}

export function sssStarAlgorithm(
  board: BoardState,
  pieces: GamePiece[],
  selectedPiece: GamePiece | null,
  maxDepth: number,
  gameLevel: Levels,
): [number, number | GamePiece | null] {
  const transpositionTable = new TranspositionTable();

  const initialState: GameState = {
    board,
    pieces,
    selectedPiece,
    nodeType: "MAX",
    depth: 0,
  };

  const rootNode: sssNode = {
    state: initialState,
    type: "VIVANT",
    value: Number.POSITIVE_INFINITY,
    parent: null,
    children: [],
    move: null,
  };

  const queue = new PriorityQueue();
  queue.insert(rootNode);

  while (!queue.isEmpty()) {
    const node = queue.extractFirst();
    if (!node) break;

    if (node === rootNode && node.type === "RESOLU") {
      const bestChild = node.bestChild || node.children.reduce((best, current) => 
        node.state.nodeType === "MAX" 
          ? (current.value > best.value ? current : best)
          : (current.value < best.value ? current : best),
        node.children[0]
      );
      return [node.value, bestChild?.move ?? null];
    }

    if (node.type === "VIVANT") {
      const cached = transpositionTable.lookup(node.state);
      if (cached) {
        node.type = cached.type;
        node.value = cached.value;
        if (node.state.nodeType === "MIN" && node.parent && node.parent.bestChild === undefined) {
          node.parent.bestChild = node;
        }
        queue.insert(node);
        continue;
      }

      if (isTerminal(node.state, gameLevel) || node.state.depth >= maxDepth) {
        node.value = evaluateBoard(node.state.board, node.state.nodeType, gameLevel);
        node.type = "RESOLU";
        transpositionTable.store(node.state, node.value, node.type);
        queue.insert(node);
      } else {
        const successors = generateSuccessors(node, gameLevel);
        node.children = successors;
        
        if (node.state.nodeType === "MAX") {
          successors.forEach(s => queue.insert(s));
        } else {
          if (successors.length > 0) queue.insert(successors[0]);
        }
      }
    } else {
      transpositionTable.store(node.state, node.value, node.type);

      if (node.state.nodeType === "MIN") {
        if (node.parent) {
          if (!node.parent.bestChild || node.value < node.parent.bestChild.value) {
            node.parent.bestChild = node;
            node.parent.value = node.value;
          }
          node.parent.type = "RESOLU";
          queue.insert(node.parent);
          queue.removeSuccessorsOf(node.parent);
        }
      } else {
        const rightBrother = getRightBrother(node);
        if (rightBrother) {
          queue.insert(rightBrother);
        } else if (node.parent) {
          if (node.parent) {
            node.parent.value = Math.max(...node.parent.children.map(c => c.value));
            node.parent.bestChild = node.parent.children.find(c => c.value === node.parent!.value);
            node.parent.type = "RESOLU";
            queue.insert(node.parent);
          }
        }
      }
    }
  }
  return [0, null];
}

function getAdaptiveDepth(board: BoardState): number {
  const emptyCells = board.filter(cell => cell === null).length;
  if (emptyCells > 12) return 3;
  if (emptyCells > 6) return 5;
  return 7;
}

function selectRandomEmptyPosition(board: BoardState): number {
  alert("selectRandomEmptyPosition");
  const emptySpots = board.map((cell, i) => (cell === null ? i : -1)).filter(i => i !== -1);
  return emptySpots[Math.floor(Math.random() * emptySpots.length)];
}

export function getBestMoveSSStar(
  board: BoardState,
  pieces: GamePiece[],
  selectedPiece: GamePiece | null,
  gameLevel: Levels,
): number | GamePiece {
  // Cas 1: Placement de pièce
  if (selectedPiece) {
    const [_, bestPosition] = sssStarAlgorithm(
      board,
      pieces,
      selectedPiece,
      getAdaptiveDepth(board),
      gameLevel
    );
    return bestPosition ?? selectRandomEmptyPosition(board);
  } 
  // Cas 2: Donner une pièce
  else {
    const availablePieces = pieces.filter(p => !p.selected);
    return selectLeastDangerousPiece(board, availablePieces, gameLevel) ?? availablePieces[0];
  }
}



