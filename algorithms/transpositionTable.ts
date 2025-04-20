// Ajouter une table de transposition après la définition de la classe PriorityQueue

import { GameState,StateType } from "./sssStar";
//
// Type de nœud

export class TranspositionTable {
    private table: Map<string, { value: number; type: StateType; depth: number }> = new Map()
  
    // Générer une clé unique pour un état de jeu
    private getKey(state: GameState): string {
      // Créer une représentation du plateau
      const boardKey = state.board
        .map((cell) => {
          if (cell === null) return "n"
          return `${cell.id}`
        })
        .join("")
  
      // Ajouter l'information sur la pièce sélectionnée
      const pieceKey = state.selectedPiece ? state.selectedPiece.id.toString() : "null"
  
      // Ajouter le type de nœud et la profondeur
      return `${boardKey}|${pieceKey}|${state.nodeType}|${state.depth}`
    }
  
    // Stocker un résultat dans la table
    store(state: GameState, value: number, type: StateType): void {
      const key = this.getKey(state)
      this.table.set(key, { value, type, depth: state.depth })
      console.log(`Stocké: ${key} -> ${value}, ${type}, profondeur: ${state.depth}`)
    }
  
    // Récupérer un résultat de la table
    lookup(state: GameState): { value: number; type: StateType } | null {
      const key = this.getKey(state)
      const entry = this.table.get(key)
  
      if (entry && entry.depth >= state.depth) {
        console.log(`Trouvé: ${key} -> ${entry.value}, ${entry.type}, profondeur: ${entry.depth}`)
        return { value: entry.value, type: entry.type }
      }
  
      return null
    }
  
    // Vider la table
    clear(): void {
      console.log("Table de transposition vidée")
      this.table.clear()
    }
  
    // Obtenir la taille de la table
    size(): number {
        
      return this.table.size
    }
  }