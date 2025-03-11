"use client"

import { motion, AnimatePresence } from "framer-motion"
import type { GamePiece } from "./quarto-game"
import QuartoPiece from "./quarto-piece"

interface PieceSelectorProps {
  pieces: GamePiece[]
  selectedPiece: GamePiece | null
  onSelectPiece: (piece: GamePiece) => void
  disabled: boolean
  primaryColor?: string
}

export default function PieceSelector({
  pieces,
  selectedPiece,
  onSelectPiece,
  disabled,
  primaryColor = "#ec4899",
}: PieceSelectorProps) {
  return (
    <motion.div
      className="bg-card rounded-lg shadow-md p-4 mb-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="text-lg font-medium mb-3 text-card-foreground">Pièces Disponibles</h3>
      <div className="grid grid-cols-4 gap-2">
        <AnimatePresence>
          {pieces.map((piece) => (
            <motion.div
              key={piece.id}
              className="flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 0.8,
                transition: { duration: 0.2 },
              }}
              transition={{ duration: 0.2 }}
            >
              <QuartoPiece
                piece={piece}
                onClick={() => onSelectPiece(piece)}
                disabled={disabled || selectedPiece !== null}
                primaryColor={primaryColor}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {pieces.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-center text-muted-foreground py-4"
        >
          Plus de pièces disponibles
        </motion.p>
      )}
    </motion.div>
  )
}

