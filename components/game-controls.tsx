"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { a } from "framer-motion/client"

interface GameControlsProps {
  onReset: () => void
  gameStatus: "playing" | "won" | "draw"
  primaryColor?: string
  winningAttribute: string | null
}

export default function GameControls({ onReset, gameStatus, primaryColor = "#ec4899", winningAttribute }: GameControlsProps) {
  return (
    console.log("GameControls rendered"+ gameStatus +" " + winningAttribute),
    <motion.div
      className="bg-card rounded-lg shadow-md p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ borderTop: gameStatus !== "playing" ? `4px solid ${primaryColor}` : undefined }}
    >
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          onClick={onReset}
          className="w-full"
          variant={gameStatus !== "playing" ? "default" : "outline"}
          style={{
            backgroundColor: gameStatus !== "playing" ? primaryColor : undefined,
            borderColor: gameStatus === "playing" ? primaryColor : undefined,
          }}
        >
          <motion.div
            animate={{ rotate: gameStatus !== "playing" ? 0 : [0, 360] }}
            transition={{
              duration: 3,
              repeat: gameStatus !== "playing" ? 0 : Number.POSITIVE_INFINITY,
              repeatType: "loop",
              ease: "linear",
            }}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
          </motion.div>
          {gameStatus !== "playing" ? "Rejouer" : "Réinitialiser"}
        </Button>
      </motion.div>

      <AnimatePresence>
        {gameStatus !== "playing" && (
          <motion.div
            className="mt-4 p-3 rounded-md text-center"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              backgroundColor: `${primaryColor}15`,
              border: `1px solid ${primaryColor}30`,
            }}
          >
           <motion.p
            className="text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {gameStatus === "won"
              ? (
                  <>Félicitations ! Quatre pièces avec un attribut commun a été formée
                  {winningAttribute && <> : <b>{winningAttribute}</b></>}.</>
                )
              : "La partie s'est terminée par un match nul. Toutes les pièces ont été placées sans ligne gagnante."}
          </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

