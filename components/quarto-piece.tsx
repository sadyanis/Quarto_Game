"use client"

import { motion } from "framer-motion"
import type { GamePiece } from "./quarto-game"

interface QuartoPieceProps {
  piece: GamePiece
  size?: "sm" | "md" | "lg"
  onClick?: () => void
  disabled?: boolean
  primaryColor?: string
}

export default function QuartoPiece({
  piece,
  size = "md",
  onClick,
  disabled = false,
  primaryColor = "#ec4899",
}: QuartoPieceProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }

  const innerSizeClasses = {
    sm: piece.tall ? "w-6 h-6" : "w-4 h-4",
    md: piece.tall ? "w-10 h-10" : "w-6 h-6",
    lg: piece.tall ? "w-14 h-14" : "w-8 h-8",
  }

  return (
    <motion.div
      className={`
        ${sizeClasses[size]} 
        flex items-center justify-center 
        ${disabled ? "opacity-50" : "cursor-pointer"}
        ${piece.selected ? "ring-2 ring-primary" : ""}
      `}
      whileHover={
        !disabled
          ? {
              scale: 1.05,
              transition: { duration: 0.2 },
            }
          : {}
      }
      whileTap={!disabled ? { scale: 0.95 } : {}}
      onClick={!disabled ? onClick : undefined}
    >
      <motion.div
        className={`
          ${innerSizeClasses[size]}
          ${piece.square ? "rounded-md" : "rounded-full"}
          ${piece.solid ? "" : "border-4 border-current bg-transparent"}
          flex items-center justify-center transition-all
        `}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25,
        }}
        style={{
          backgroundColor: piece.dark ? primaryColor : piece.solid ? "#f3f4f6" : "transparent",
          borderColor: piece.dark ? primaryColor : "#94a3b8",
        }}
      />
      {piece.selected && (
        <motion.div
          className="absolute inset-0 rounded-full"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.2, 0],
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
}

