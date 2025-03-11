"use client"

import { motion } from "framer-motion"
import type { BoardState } from "./quarto-game"
import QuartoPiece from "./quarto-piece"

interface GameBoardProps {
  board: BoardState
  onPlacePiece: (index: number) => void
  winningLine: number[] | null
  primaryColor?: string
}

export default function GameBoard({ board, onPlacePiece, winningLine, primaryColor = "#ec4899" }: GameBoardProps) {
  return (
    <motion.div
      className="aspect-square w-full max-w-md mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="grid grid-cols-4 gap-2 h-full w-full">
        {board.map((piece, index) => {
          const row = Math.floor(index / 4)
          const col = index % 4
          const isWinningCell = winningLine?.includes(index)

          return (
            <motion.div
              key={index}
              className={`
                aspect-square bg-card rounded-lg shadow-md flex items-center justify-center cursor-pointer
                hover:bg-accent/30 transition-colors grid-cell
                ${isWinningCell ? "ring-4 ring-primary" : ""}
              `}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                boxShadow: isWinningCell
                  ? ["0 0 0 rgba(0,0,0,0.1)", `0 0 20px ${primaryColor}`, "0 0 0 rgba(0,0,0,0.1)"]
                  : "0 0 0 rgba(0,0,0,0.1)",
                scale: isWinningCell ? [1, 1.05, 1] : 1,
              }}
              whileHover={{
                scale: piece ? 1 : 1.02,
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onPlacePiece(index)}
              transition={{
                duration: 0.2,
                delay: row * 0.05 + col * 0.02,
                repeat: isWinningCell ? Number.POSITIVE_INFINITY : 0,
                repeatType: "reverse",
                repeatDelay: 1,
              }}
              style={{
                borderColor: isWinningCell ? primaryColor : undefined,
              }}
            >
              {piece && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                >
                  <QuartoPiece piece={piece} size="lg" primaryColor={primaryColor} />
                </motion.div>
              )}
              {isWinningCell && (
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: [0, 0.5, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                  style={{
                    background: `radial-gradient(circle, ${primaryColor}80, transparent)`,
                    zIndex: -1,
                  }}
                />
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Winning line overlay */}
      {winningLine && winningLine.length === 4 && (
        <svg
          className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"
          style={{ strokeWidth: 5, stroke: primaryColor, strokeLinecap: "round" }}
        >
          <motion.line
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            x1={`${(winningLine[0] % 4) * 25 + 12.5}%`}
            y1={`${Math.floor(winningLine[0] / 4) * 25 + 12.5}%`}
            x2={`${(winningLine[3] % 4) * 25 + 12.5}%`}
            y2={`${Math.floor(winningLine[3] / 4) * 25 + 12.5}%`}
          />
        </svg>
      )}
    </motion.div>
  )
}

