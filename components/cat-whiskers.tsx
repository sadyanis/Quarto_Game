"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function CatWhiskers() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Calculate angle based on mouse position relative to center of screen
  const calculateAngle = () => {
    if (typeof window === "undefined") {
      // Retourne une valeur par défaut si window n'est pas défini
      return { x: 0, y: 0 }
    }
  
    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
  
    const dx = mousePosition.x - centerX
    const dy = mousePosition.y - centerY
  
    // Limit the rotation to a reasonable range
    const maxRotation = 15
    const xPercent = Math.min(Math.max(dx / centerX, -1), 1)
    const yPercent = Math.min(Math.max(dy / centerY, -1), 1)
  
    return {
      x: xPercent * maxRotation,
      y: yPercent * maxRotation,
    }
  }

  const angle = calculateAngle()

  const whiskers = [
    { top: "30%", left: "10px", rotate: -20 + angle.x },
    { top: "50%", left: "5px", rotate: 0 + angle.x },
    { top: "70%", left: "10px", rotate: 20 + angle.x },
    { top: "30%", right: "10px", rotate: 200 - angle.x },
    { top: "50%", right: "5px", rotate: 180 - angle.x },
    { top: "70%", right: "10px", rotate: 160 - angle.x },
  ]

  return (
    <div className="fixed z-50 pointer-events-none">
      {whiskers.map((whisker, index) => (
        <motion.div
          key={index}
          className="cat-whisker"
          style={{
            top: whisker.top,
            left: whisker.left,
            right: whisker.right,
            transformOrigin: whisker.right ? "right center" : "left center",
          }}
          animate={{
            rotate: whisker.rotate,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
        />
      ))}
    </div>
  )
}

