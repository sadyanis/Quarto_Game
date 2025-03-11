import type React from "react"
import "@/app/globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import BackgroundAnimation from "@/components/background-animation"
import CatWhiskers from "@/components/cat-whiskers"
import { ColorProvider } from "@/components/color-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Quarto - Le Jeu de Plateau Classique",
  description: "Jouez au jeu de plateau classique Quarto en ligne avec des amis ou contre l'IA",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <ColorProvider>
            <BackgroundAnimation />
            <CatWhiskers />
            <Header />
            <div className="pt-16">{children}</div>
          </ColorProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

