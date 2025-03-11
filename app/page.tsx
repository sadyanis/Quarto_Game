"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Users, Cpu, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

export default function Home() {
  const [catPaws, setCatPaws] = useState<{ x: number; y: number; rotation: number }[]>([])

  useEffect(() => {
    // Add random cat paws on click
    const handleClick = (e: MouseEvent) => {
      setCatPaws((prev) => [
        ...prev,
        {
          x: e.clientX,
          y: e.clientY,
          rotation: Math.random() * 360,
        },
      ])

      // Limit the number of paws to prevent performance issues
      if (catPaws.length > 20) {
        setCatPaws((prev) => prev.slice(1))
      }
    }

    window.addEventListener("click", handleClick)
    return () => window.removeEventListener("click", handleClick)
  }, [catPaws.length])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  const features = [
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: "Multijoueur Local",
      description: "Défiez vos amis sur le même appareil",
    },
    {
      icon: <Cpu className="h-6 w-6 text-primary" />,
      title: "Adversaire IA",
      description: "Entraînez-vous contre l'ordinateur",
    },
    {
      icon: <Award className="h-6 w-6 text-primary" />,
      title: "Jeu Stratégique",
      description: "Un jeu facile à apprendre mais difficile à maîtriser",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-primary" />,
      title: "Design Élégant",
      description: "Profitez d'une interface visuellement attrayante",
    },
  ]

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Cat paws that appear on click */}
      {catPaws.map((paw, index) => (
        <motion.div
          key={index}
          className="cat-paw"
          initial={{ opacity: 1, scale: 0 }}
          animate={{ opacity: 0.7, scale: 1, x: [0, Math.random() * 40 - 20], y: [0, Math.random() * 40 - 20] }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 1 }}
          style={{
            left: paw.x - 15,
            top: paw.y - 15,
            rotate: paw.rotation,
          }}
        />
      ))}

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4 px-4 py-1 rounded-full bg-primary/10 text-primary font-medium"
          >
            Le Jeu de Plateau Classique Réinventé
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70"
          >
            Jouez à Quarto en Ligne
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Un jeu de stratégie et de reconnaissance de motifs où vous choisissez les pièces de votre adversaire. Formez
            une ligne de quatre pièces partageant un attribut commun pour gagner !
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild size="lg" className="text-lg group">
              <Link href="/play">
                Jouer Maintenant
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg">
              <Link href="/rules">Apprendre les Règles</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Game Preview */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative mx-auto max-w-3xl aspect-video rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm flex items-center justify-center">
              <div className="grid grid-cols-4 gap-3 p-6 max-w-md">
                {Array.from({ length: 16 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{
                      delay: i * 0.03,
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                    }}
                    viewport={{ once: true }}
                    className={`aspect-square rounded-md grid-cell ${
                      i % 3 === 0
                        ? "bg-primary/80"
                        : i % 3 === 1
                          ? "border-4 border-primary/80 bg-transparent"
                          : "bg-secondary/80"
                    } ${i % 2 === 0 ? "rounded-md" : "rounded-full"}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
          >
            Caractéristiques du Jeu
          </motion.h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-card rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à Jouer ?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Mettez au défi votre réflexion stratégique avec ce jeu classique de reconnaissance de motifs
            </p>
            <Button asChild size="lg" className="text-lg">
              <Link href="/play">Commencer à Jouer</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

