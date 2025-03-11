"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

export default function RulesPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  const steps = [
    {
      title: "Mise en place",
      description:
        "Le jeu commence avec un plateau vide de 4×4 et 16 pièces uniques, chacune avec quatre attributs : hauteur (grande/petite), couleur (claire/foncée), forme (carrée/ronde) et remplissage (pleine/creuse).",
    },
    {
      title: "Déroulement",
      description:
        "Les joueurs jouent à tour de rôle. À votre tour, vous placez la pièce que votre adversaire vous a donnée n'importe où sur le plateau, puis vous sélectionnez une pièce pour votre adversaire.",
    },
    {
      title: "Objectif",
      description:
        "Le but est de former une ligne de quatre pièces (horizontale, verticale ou diagonale) qui partagent au moins un attribut commun.",
    },
    {
      title: "Victoire",
      description:
        "Le joueur qui place la quatrième pièce dans une ligne avec un attribut commun gagne la partie. Attention à ne pas donner une pièce gagnante à votre adversaire !",
    },
  ]

  const tips = [
    "Faites attention aux quatre attributs lorsque vous sélectionnez des pièces pour votre adversaire",
    "Essayez de créer plusieurs lignes potentiellement gagnantes pour augmenter vos chances",
    "Parfois, forcer votre adversaire à vous donner une pièce spécifique est une stratégie gagnante",
    "Surveillez les lignes diagonales, elles sont souvent négligées",
  ]

  return (
    <main className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl font-bold mb-6">Comment Jouer à Quarto</h1>
          <p className="text-xl text-muted-foreground">
            Quarto est un jeu de plateau pour deux joueurs inventé par le mathématicien suisse Blaise Müller. C'est un
            jeu d'observation et de stratégie facile à apprendre mais difficile à maîtriser.
          </p>
        </motion.div>

        {/* Game Pieces Explanation */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-16 bg-card rounded-xl p-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-6">Les Pièces du Jeu</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="mb-4">Chaque pièce de Quarto possède quatre attributs différents :</p>

              <ul className="space-y-4">
                <motion.li
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 text-primary">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <span className="font-semibold">Hauteur :</span> Grande ou Petite
                  </div>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 text-primary">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <span className="font-semibold">Couleur :</span> Claire ou Foncée
                  </div>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 text-primary">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <span className="font-semibold">Forme :</span> Carrée ou Ronde
                  </div>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 text-primary">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <span className="font-semibold">Remplissage :</span> Pleine ou Creuse
                  </div>
                </motion.li>
              </ul>
            </div>

            <div className="grid grid-cols-4 gap-2 p-4 bg-muted rounded-lg">
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0.3 + i * 0.1,
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  }}
                  className="flex items-center justify-center"
                >
                  <div
                    className={`
                      ${i % 2 === 0 ? "w-12 h-12" : "w-8 h-8"}
                      ${i % 4 < 2 ? "rounded-md" : "rounded-full"}
                      ${i % 3 === 0 ? "bg-primary" : i % 3 === 1 ? "bg-secondary" : "border-4 border-primary bg-transparent"}
                      transition-all
                    `}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Game Rules */}
        <motion.section variants={container} initial="hidden" animate="show" className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Règles du Jeu</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map((step, index) => (
              <motion.div key={index} variants={item} className="bg-card rounded-lg p-6 shadow-md border border-border">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                </div>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Winning Example */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 bg-card rounded-xl p-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-6">Exemples de Victoire</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Exemple 1 : Toutes les Pièces Grandes</h3>
              <div className="grid grid-cols-4 gap-2 p-4 bg-muted rounded-lg">
                {Array.from({ length: 16 }).map((_, i) => {
                  const isWinningPiece = i === 0 || i === 5 || i === 10 || i === 15
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className={`aspect-square rounded-md grid-cell flex items-center justify-center ${
                        isWinningPiece ? "ring-2 ring-primary" : ""
                      }`}
                    >
                      {isWinningPiece && <div className="w-10 h-10 rounded-md bg-primary" />}
                    </motion.div>
                  )
                })}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Une ligne diagonale de pièces grandes (indépendamment des autres attributs)
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Exemple 2 : Toutes les Pièces Rondes</h3>
              <div className="grid grid-cols-4 gap-2 p-4 bg-muted rounded-lg">
                {Array.from({ length: 16 }).map((_, i) => {
                  const isWinningPiece = i === 4 || i === 5 || i === 6 || i === 7
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className={`aspect-square rounded-md grid-cell flex items-center justify-center ${
                        isWinningPiece ? "ring-2 ring-primary" : ""
                      }`}
                    >
                      {isWinningPiece && <div className="w-8 h-8 rounded-full bg-secondary" />}
                    </motion.div>
                  )
                })}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Une ligne horizontale de pièces rondes (deuxième rangée)
              </p>
            </div>
          </div>
        </motion.section>

        {/* Strategy Tips */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-6">Astuces Stratégiques</h2>

          <div className="bg-card rounded-xl p-8 shadow-lg">
            <ul className="space-y-4">
              {tips.map((tip, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 text-primary">
                    <CheckCircle size={18} />
                  </div>
                  <div>{tip}</div>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold mb-6">Prêt à Jouer ?</h2>
          <Button asChild size="lg" className="text-lg group">
            <Link href="/play">
              Commencer à Jouer Maintenant
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </main>
  )
}

