"use client"

import type React from "react"
import { createContext, useState, useContext, useEffect } from "react"

type ColorContextType = {
  primaryColor: string
  setPrimaryColor: (color: string) => void
}

const ColorContext = createContext<ColorContextType>({
  primaryColor: "#ec4899",
  setPrimaryColor: () => {},
})

export const useColor = () => useContext(ColorContext)

export const ColorProvider = ({ children }: { children: React.ReactNode }) => {
  const [primaryColor, setPrimaryColor] = useState("#ec4899")

  useEffect(() => {
    // Convertir la couleur hex en valeurs HSL pour les variables CSS
    const applyColorToTheme = (hexColor: string) => {
      // Fonction pour convertir hex en hsl
      const hexToHSL = (hex: string) => {
        // Convertir hex en rgb
        const r = Number.parseInt(hex.slice(1, 3), 16) / 255
        const g = Number.parseInt(hex.slice(3, 5), 16) / 255
        const b = Number.parseInt(hex.slice(5, 7), 16) / 255

        const max = Math.max(r, g, b)
        const min = Math.min(r, g, b)
        let h = 0,
          s = 0,
          l = (max + min) / 2

        if (max !== min) {
          const d = max - min
          s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

          switch (max) {
            case r:
              h = (g - b) / d + (g < b ? 6 : 0)
              break
            case g:
              h = (b - r) / d + 2
              break
            case b:
              h = (r - g) / d + 4
              break
          }

          h = Math.round(h * 60)
        }

        s = Math.round(s * 100)
        l = Math.round(l * 100)

        return { h, s, l }
      }

      const hsl = hexToHSL(hexColor)

      // Calculer la rotation de teinte pour les pattes de chat
      const baseHue = 330 // Teinte de base du rose
      const hueRotation = hsl.h - baseHue

      // Mettre à jour les variables CSS pour le thème
      document.documentElement.style.setProperty("--primary-color", hexColor)
      document.documentElement.style.setProperty("--primary", `${hsl.h} ${hsl.s}% ${hsl.l}%`)
      document.documentElement.style.setProperty("--ring", `${hsl.h} ${hsl.s}% ${hsl.l}%`)
      document.documentElement.style.setProperty("--cat-paw-hue", `${hueRotation}deg`)

      // Créer une version plus claire/foncée pour les accents
      const lightL = Math.min(hsl.l + 35, 95)
      const darkL = Math.max(hsl.l - 10, 30)

      document.documentElement.style.setProperty(
        "--primary-light",
        `${hsl.h} ${hsl.s}% ${document.documentElement.classList.contains("dark") ? darkL : lightL}%`,
      )
    }

    applyColorToTheme(primaryColor)
  }, [primaryColor])

  return <ColorContext.Provider value={{ primaryColor, setPrimaryColor }}>{children}</ColorContext.Provider>
}

