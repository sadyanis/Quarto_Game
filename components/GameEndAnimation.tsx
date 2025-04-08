"use client"

import confetti from "canvas-confetti"
import { on } from "events"
import { hover } from "framer-motion"
import { useEffect } from "react"

interface GameEndAnimationProps {
  result: "won" | "draw" | "lost"
  primaryColor: string
  winner?: string
  isIaWinning?: boolean // Ajout de cette propriété pour indiquer si l'IA a gagné
}

export default function GameEndAnimation({ result, primaryColor, winner }: GameEndAnimationProps) {
  useEffect(() => {
    if (result === "won" ) {
      // Animation de confettis pour la victoire du joueur
      const launchConfetti = () => {
        for (let i = 0; i < 5; i++) {
          const x = Math.random()
          const y = Math.random() * 0.5

          confetti({
            particleCount: 50,
            spread: 70,
            origin: { x, y },
            colors: [primaryColor, "#ffffff", "#000000"],
          })
        }
      }

      launchConfetti()
    } else if (result === "lost") {
      // Animation spécifique pour la victoire de l'IA
      const launchIaAnimation = () => {
        for (let i = 0; i < 3; i++) {
          const x = Math.random()
          const y = Math.random() * 0.5

          confetti({
            particleCount: 30,
            spread: 100,
            origin: { x, y },
            colors: ["#ff0000", "#ff6347", "#ff4500"], // Couleurs rouges pour indiquer la défaite
          })
        }
      }

      launchIaAnimation()
    }
  }, [result, primaryColor])

  return (
    <>
      {result !== "playing" && (
        <div className="fixed inset-x-0 top-20 flex top-0 items-center justify-center  z-50">
          <div className="bg-white top-0 rounded-lg p-6 shadow-lg text-center">
            {result === "won" ? (
              <h2 className="text-2xl font-bold text-green-600">
                🎉 {winner || "Un joueur"} a gagné ! 🎉
              </h2>
            ) : result === "lost" ? (
              <h2 className="text-2xl font-bold text-red-600">
                😢 tas perdu
              </h2>
            ) : (
              <h2 className="text-2xl font-bold text-gray-600">🤝 Match nul ! 🤝</h2>
            )}
            <button
              className="mt-4 px-4 py-2  text-white rounded hover:bg-opacity-6" 
               style={{
                backgroundColor: primaryColor,
              }}
              onClick={() => window.location.reload()} // Recharge la page pour recommencer
            >
              Rejouer
            </button>
          </div>
        </div>
      )}
    </>
  )
}