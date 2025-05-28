"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Star, Trophy, Target, Zap } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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
        "Le but est de former une ligne de quatre pièces (selon le niveau choisi) qui partagent au moins un attribut commun.",
    },
    {
      title: "Victoire",
      description:
        "Le joueur qui place la quatrième pièce dans une configuration gagnante remporte la partie. Attention à ne pas donner une pièce gagnante à votre adversaire !",
    },
  ]

  const tips = [
    "Faites attention aux quatre attributs lorsque vous sélectionnez des pièces pour votre adversaire",
    "Essayez de créer plusieurs lignes potentiellement gagnantes pour augmenter vos chances",
    "Parfois, forcer votre adversaire à vous donner une pièce spécifique est une stratégie gagnante",
    "Surveillez toutes les configurations possibles selon le niveau de difficulté choisi",
  ]

  // Fonction pour créer une grille avec des positions mises en évidence
  const createGrid = (highlightedPositions: number[], title: string, color = "primary") => (
    <div className="mb-6">
      <h4 className="font-semibold mb-3 text-center">{title}</h4>
      <div className="grid grid-cols-4 gap-1 p-4 bg-muted rounded-lg max-w-48 mx-auto">
        {Array.from({ length: 16 }).map((_, i) => {
          const isHighlighted = highlightedPositions.includes(i)
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              className={`aspect-square rounded-sm flex items-center justify-center text-xs font-bold ${
                isHighlighted ? `bg-${color} text-${color}-foreground` : "bg-background border border-border"
              }`}
            >
              {i}
            </motion.div>
          )
        })}
      </div>
    </div>
  )

  return (
    <main className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h1 className="text-4xl font-bold mb-6">Comment Jouer à Quarto</h1>
          <p className="text-xl text-muted-foreground">
            Quarto est un jeu de plateau pour deux joueurs inventé par le mathématicien suisse Blaise Müller. C&rsquo;est un
            jeu d&rsquo;observation et de stratégie facile à apprendre mais difficile à maîtriser.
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

        {/* Difficulty Levels */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 bg-card rounded-xl p-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Niveaux de Difficulté</h2>
          <p className="text-center text-muted-foreground mb-8">
            Quarto propose différents niveaux de difficulté avec des configurations de victoire variées
          </p>

          <Tabs defaultValue="level1" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="level1" className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span className="hidden sm:inline">Niveau 1</span>
              </TabsTrigger>
              <TabsTrigger value="level2" className="flex items-center gap-2">
                <Trophy className="h-4 w-4" />
                <span className="hidden sm:inline">Niveau 2</span>
              </TabsTrigger>
              <TabsTrigger value="level3" className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                <span className="hidden sm:inline">Niveau 3</span>
              </TabsTrigger>
              <TabsTrigger value="level4" className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <span className="hidden sm:inline">Niveau 4</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="level1" className="mt-6">
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Niveau 1 - Classique
                </h3>
                <p className="mb-6 text-muted-foreground">
                  Le niveau classique de Quarto avec les lignes traditionnelles : horizontales, verticales et
                  diagonales.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Lignes Horizontales</h4>
                    <div className="space-y-2">
                      {createGrid([0, 1, 2, 3], "Ligne 1", "blue")}
                      {createGrid([4, 5, 6, 7], "Ligne 2", "green")}
                      {createGrid([8, 9, 10, 11], "Ligne 3", "orange")}
                      {createGrid([12, 13, 14, 15], "Ligne 4", "purple")}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Lignes Verticales</h4>
                    <div className="space-y-2">
                      {createGrid([0, 4, 8, 12], "Colonne 1", "red")}
                      {createGrid([1, 5, 9, 13], "Colonne 2", "indigo")}
                      {createGrid([2, 6, 10, 14], "Colonne 3", "pink")}
                      {createGrid([3, 7, 11, 15], "Colonne 4", "teal")}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Diagonales</h4>
                    <div className="space-y-2">
                      {createGrid([0, 5, 10, 15], "Diagonale 1", "amber")}
                      {createGrid([3, 6, 9, 12], "Diagonale 2", "emerald")}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="level2" className="mt-6">
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-blue-500" />
                  Niveau 2 - Petits Carrés
                </h3>
                <p className="mb-6 text-muted-foreground">
                  Ajoute les petits carrés 2×2 aux configurations gagnantes du niveau 1. Plus de possibilités de
                  victoire !
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Première Ligne</h4>
                    <div className="space-y-2">
                      {createGrid([0, 1, 4, 5], "Carré 1", "blue")}
                      {createGrid([1, 2, 5, 6], "Carré 2", "green")}
                      {createGrid([2, 3, 6, 7], "Carré 3", "orange")}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Deuxième Ligne</h4>
                    <div className="space-y-2">
                      {createGrid([4, 5, 8, 9], "Carré 4", "purple")}
                      {createGrid([5, 6, 9, 10], "Carré 5", "red")}
                      {createGrid([6, 7, 10, 11], "Carré 6", "indigo")}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Troisième Ligne</h4>
                    <div className="space-y-2">
                      {createGrid([8, 9, 12, 13], "Carré 7", "pink")}
                      {createGrid([9, 10, 13, 14], "Carré 8", "teal")}
                      {createGrid([10, 11, 14, 15], "Carré 9", "amber")}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="level3" className="mt-6">
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-500" />
                  Niveau 3 - Grands Carrés
                </h3>
                <p className="mb-6 text-muted-foreground">
                  Ajoute les grands carrés (coins espacés) aux configurations précédentes. Stratégie avancée requise !
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Carrés Supérieurs</h4>
                    <div className="space-y-2">
                      {createGrid([0, 2, 8, 10], "Grand Carré 1", "blue")}
                      {createGrid([1, 3, 9, 11], "Grand Carré 2", "green")}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Carrés Inférieurs</h4>
                    <div className="space-y-2">
                      {createGrid([4, 6, 12, 14], "Grand Carré 3", "orange")}
                      {createGrid([5, 7, 13, 15], "Grand Carré 4", "purple")}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="level4" className="mt-6">
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-red-500" />
                  Niveau 4 - Carrés Tournants
                </h3>
                <p className="mb-6 text-muted-foreground">
                  Le niveau le plus difficile ! Ajoute les carrés en forme de losange/croix. Maîtrise ultime requise !
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Losanges Supérieurs</h4>
                    <div className="space-y-2">
                      {createGrid([1, 4, 6, 9], "Losange 1", "blue")}
                      {createGrid([2, 5, 7, 10], "Losange 2", "green")}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Losanges Inférieurs</h4>
                    <div className="space-y-2">
                      {createGrid([5, 8, 10, 13], "Losange 3", "orange")}
                      {createGrid([6, 9, 11, 14], "Losange 4", "purple")}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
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
          <p className="text-muted-foreground mb-6">
            Choisissez votre niveau de difficult&eacute; et testez vos comp&eacute;tences strat&eacute;giques&nbsp;!          
          </p>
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
