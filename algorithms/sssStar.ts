import { evaluateBoard } from "@/algorithms/evaluate";
import { BoardState, GamePiece } from "@/components/quarto-game";
import { checkWinner} from "@/lib/quarto-logic"
import { Levels } from "@/components/quarto-game";

/* 1 definition des structures de données  */
type NoeudType = "MAX" | "MIN"; 
type stateType = "VIVANT" | "RESOLU";

// Etat du jeu
interface GameState { 
  board: BoardState; 
  pieces: GamePiece[];  
  selectedPiece: GamePiece | null;
  nodeType: NoeudType; // MAX ou MIN
  depth: number; // profondeur de l'arbre
}

// noud dans l'arbre 
interface sssNode{ 
  state: GameState; // état du jeu 
  type: stateType; // vivant ou résolu
  value: number; // valeur de l'état du jeu
  parent: sssNode | null; // parent de l'état du jeu 
  children: sssNode[]; // enfants de l'état du jeu
  move: number | GamePiece | null // coup joué pour atteindre cet état
}

/* implementation de la file de priorité  */
class priorityQueue { 
  private nodes: sssNode[] = []; // tableau de noeuds

  constructor() {
    this.nodes = [];
  }

  // ajout d'un noeud dans la file de priorité
  insert(node: sssNode) {
    this.nodes.push(node);
    // trier 
    this.nodes.sort((a, b) => {
      if(b.value !== a.value) return b.value - a.value; // tri décroissant
      // si égalité, préféré les nouds résolut 
      if (a.type !== b.type) return a.type === "RESOLU" ? -1 : 1
      // en cas d'egalité de type, on trie par profondeur
      return a.state.depth - b.state.depth;  
     })
  }

  // extraction du premier noud de la file 
  extractFirts(): sssNode | null { 
    if (this.nodes.length === 0) return null
    return this.nodes.shift() || null
  }

  isEmpty(): boolean {
    return this.nodes.length === 0;
  }

}

// Vérifier si un état est terminal

// Vérifier si un état est terminal
function isTerminal(state: GameState, gameLevel: Levels): boolean {

  return checkWinner(state.board, gameLevel ).hasWinner || !state.board.includes(null);
}

/* implementation de la focntion générate successors  */

function generateSuccessors(node: sssNode): sssNode[] { 
  const {state} = node;
  const successors: sssNode[] = []; 

  if(state.selectedPiece) {
    // généré tous les placement possibles 
    for(let i=0; i < state.board.length; i++){ 
      // pour chaque case du plateau
      // si la case est vide 
      if (state.board[i] === null) {
        // Créer un nouveau plateau avec la pièce placée
        const newBoard = [...state.board]
        newBoard[i] = state.selectedPiece

        // Créer un nouvel état de jeu
        const newState: GameState = {
          board: newBoard,
          pieces: state.pieces.filter(piece => piece !== state.selectedPiece),
          selectedPiece: null, // La pièce est maintenant placée
          nodeType: state.nodeType === "MAX" ? "MIN" : "MAX", // Changer le type de nœud
          depth: state.depth + 1, // Augmenter la profondeur
        }
        // Créer un nouvel nœud
        const successor: sssNode = {
          state: newState,
          type: "VIVANT",
          value: node.value, // Hériter de la valeur du parent
          parent: node,
          children: [],
          move: i, // Le coup joué est la pièce placée
        }
        successors.push(successor)

      }
    }

  }else{ 
  // généré tous les coups possibles
    for (const piece of state.pieces) {
      // créer un nouvel état et un nouveau nœud pour chaque piece
      const newState: GameState = {
        board: state.board,
        pieces: state.pieces,
        selectedPiece: piece,
        nodeType: state.nodeType === "MAX" ? "MIN" : "MAX", // Changer de joueur
        depth: state.depth + 1,
      }

      // Créer un nouveau nœud
      const successor: sssNode = {
        state: newState,
        type: "VIVANT",
        value: node.value, // Hériter de la valeur du parent
        parent: node,
        children: [],
        move: piece, // Le coup est la pièce sélectionnée
      }

      successors.push(successor)
    }
  }
  return successors
}

// Obtenir le frère droit non encore découvert
function getRightBrother(node: sssNode): sssNode | null {
  if (!node.parent) return null

  const siblings = node.parent.children
  const index = siblings.indexOf(node)
  if (index < siblings.length - 1) {
    return siblings[index + 1]
  }
  return null
}

export function sssStarAlgorithm(
  board: BoardState,
  pieces: GamePiece[],
  selectedPiece: GamePiece | null,
  maxDepth: number,
  gameLevel: Levels,

):[number, number | GamePiece | null] {
  // creation de l'etat initial
  const initialState: GameState = {
    board,
    pieces,
    selectedPiece,
    nodeType: "MAX", // Le joueur MAX commence
    depth: 0,
  }

  const rootNode: sssNode = {
    state: initialState,
    type: "VIVANT",
    value: Number.POSITIVE_INFINITY, // Valeur initiale infinie
    parent: null,
    children: [],
    move: null,
  }

  // initialiser la file de priorité
  const queue = new priorityQueue();
  queue.insert(rootNode);


  // boucle du SSS* 
  while(!queue.isEmpty()) {
    const node = queue.extractFirts(); 
    if(!node) break; 
    // si le noud est resolu ont doit trouver le meilleur coup 
    if(node == rootNode && node.type === "RESOLU") {
      // trouver le meilleur coup parimis les enfants 
      if (node.children.length === 0) { 
        return [node.value, null]
      }

      // Trouver l'enfant avec la meilleure valeur
      let bestChild = node.children[0]
      for (const child of node.children) {
        if (child.value > bestChild.value) {
          bestChild = child
        }
      }
      // Retourner la valeur et le coup associé
      return [node.value, node.move]
    }

    if(node.type === "VIVANT") {
      if(isTerminal(node.state,gameLevel) || node.state.depth >= maxDepth) {
        // evaluer le noud 
        const value = evaluateBoard(node.state.board, node.state.nodeType, "basic");
        node.value = Math.min(node.value, value);
        node.type = "RESOLU"; // Marquer le nœud comme résolu
        // inserer le noud dans la file de priorité
        queue.insert(node);
        
      }
      else if(node.state.nodeType === "MAX") {
        // générer les successeurs
        const successors = generateSuccessors(node);
        if(successors.length > 0) {
          node.children = successors;
          queue.insert(successors[0]);
        }else{
           // Si pas de successeur, le nœud est résolu
           node.type = "RESOLU"
           node.value = 0 // Match nul
           queue.insert(node)
        }
      }
    }// si le noud est résolu
    else{ 
      // si le noud de type min
      if(node.state.nodeType === "MIN"){
        // propagé la valeur au parent 
        if(node.parent) {
          node.parent.value = Math.min(node.parent.value, node.value);
          node.parent.type = "RESOLU"; // Marquer le parent comme résolu
          // Insérer le parent dans la file de priorité
          queue.insert(node.parent);
          // suprimmer les succeurs du parent
          node.parent.children = node.parent.children.filter(child => child !== node);
        }
      }else{
        // Vérifier s'il a un frère droit
        const rightBrother = getRightBrother(node)
        if (rightBrother) {
          queue.insert(rightBrother)
        }
        // Sinon, propager la valeur au parent
        else if (node.parent) {
          node.parent.value = node.value
          node.parent.type = "RESOLU"
          queue.insert(node.parent)
        }
      }

    }
  }

  return [0, null]

}


// Fonction utilitaire pour obtenir le meilleur mouvement
export function getBestMoveSSStar(
  board: BoardState,
  pieces: GamePiece[],
  selectedPiece: GamePiece | null,
  gameLevel: Levels,
): number | GamePiece {
  // Définir la profondeur en fonction de la difficulté
  const depth = 3; // Profondeur maximale pour l'algorithme SSS*

  const [_, move] = sssStarAlgorithm(board, pieces, selectedPiece, depth, gameLevel)

  // Si aucun mouvement n'est trouvé, faire un mouvement aléatoire
  if (move === null) {
    if (selectedPiece) {
      // Trouver une case vide aléatoire
      console.log("sélection aléatoire d'une case vide")
      const emptySpots = board.map((cell, index) => (cell === null ? index : -1)).filter((idx) => idx !== -1)
      return emptySpots[Math.floor(Math.random() * emptySpots.length)]
    } else {
      // Sélectionner une pièce aléatoire
      console.log("sélection aléatoire d'une pièce")
      const availablePieces = pieces.filter((p) => !p.selected)
      return availablePieces[Math.floor(Math.random() * availablePieces.length)]
    }
  }

  return move as number | GamePiece
}

