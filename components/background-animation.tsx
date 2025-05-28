"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"


interface BackgroundAnimationProps {
  primaryColor?: string
}

export default function BackgroundAnimation({ primaryColor = "#ec4899" }: BackgroundAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let catPaws: CatPaw[] = []

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initCatPaws()
    }

    class CatPaw {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      rotation: number
      rotationSpeed: number
      opacity: number
      color: string

      constructor() {
        this.x = Math.random() * canvas!.width
        this.y = Math.random() * canvas!.height
        this.size = Math.random() * 10 + 5
        this.speedX = (Math.random() - 0.5) * 0.3
        this.speedY = (Math.random() - 0.5) * 0.3
        this.rotation = Math.random() * Math.PI * 2
        this.rotationSpeed = (Math.random() - 0.5) * 0.01
        this.opacity = Math.random() * 0.2 + 0.1
        this.color = primaryColor || (theme === "dark" ? "#f9a8d4" : "#ec4899")
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.rotation += this.rotationSpeed

        if (this.x > canvas!.width + 50) this.x = -50
        else if (this.x < -50) this.x = canvas!.width + 50

        if (this.y > canvas!.height + 50) this.y = -50
        else if (this.y < -50) this.y = canvas!.height + 50
      }

      draw() {
        if (!ctx) return;
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.globalAlpha = this.opacity

        // Draw cat paw
        ctx.fillStyle = this.color

        // Main pad
        ctx.beginPath()
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2)
        ctx.fill()

        // Toe beans
        const toePositions = [
          { x: -this.size / 3, y: -this.size / 3 },
          { x: this.size / 3, y: -this.size / 3 },
          { x: -this.size / 3, y: this.size / 3 },
          { x: this.size / 3, y: this.size / 3 },
        ]

        for (const pos of toePositions) {
          ctx.beginPath()
          ctx.arc(pos.x, pos.y, this.size / 4, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      }
    }

    function initCatPaws() {
      catPaws = []
      const pawCount = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 50000), 30)

      for (let i = 0; i < pawCount; i++) {
        catPaws.push(new CatPaw())
      }
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const paw of catPaws) {
        paw.update()
        paw.draw()
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    window.addEventListener("resize", resizeCanvas)
    resizeCanvas()
    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [theme, primaryColor])

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 opacity-40" />
}

