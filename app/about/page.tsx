"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, GraduationCap, Code, Heart, Github, Mail, Calendar } from "lucide-react"

export default function AboutPage() {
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

  const teamMembers = [
    {
      name: "Dib Lhadi",
      role: "Développeur fullstack",
      email: "lhadi-dib@outlook.com",
      github: "github.com/lhadidib07",
    },
      {
      name: "Messad Mouloud",
      role: "Développeur fullstack",
      email: "mouloud.messd@gmail.com",
      github: "https://github.com/mysthic",
    },
  
    {
      name: "EL HATHOUT ABDERRAHMANE",
      role: "Développeur fullstack",
      email: "elhathout75@gmail.com",
      github: "https://github.com/MrReese2342",
    },
    {
      name: "Yanis Sadoun",
      role: "Développeur fullstack",
      email: "sadounyanis5@gmail.com",
      github: "https://github.com/sadyanis",
    },
  
  ]

  const technologies = [
    "Next.js 15",
    "React 18",
    "TypeScript",
    "Tailwind CSS",
    "Algorithmes (MiniMax, Negamax, Alpha-Beta, SSS*)",
  ]

  return (
    <main className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-16 text-center"
        >
          <h1 className="text-4xl font-bold mb-6">À Propos du Projet</h1>
          <p className="text-xl text-muted-foreground">
            Développement d'un jeu Quarto qui offres la possibilités de jouer contre des algorithmes comme le MiniMax, Negamax, Alpha-Beta et SSS*.
            <br />
            ou en mode local avec un ami.
        
          </p>
        </motion.div>

        

        {/* Team Section */}
        <motion.section
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Users className="h-8 w-8 text-primary" />
            <h2 className="text-2xl font-bold">Équipe de Développement</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-card rounded-lg p-6 shadow-md border border-border hover:shadow-lg transition-shadow"
              >
                <div className="text-center mb-4">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground text-center">{member.speciality}</p>

                  <div className="flex flex-col gap-2">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      {member.email}
                    </a>

                    <a
                      href={`https://${member.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      {member.github}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Project Description */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 bg-card rounded-xl p-8 shadow-lg"
        >
          <div className="flex items-center gap-3 mb-6">
            <Code className="h-8 w-8 text-primary" />
            <h2 className="text-2xl font-bold">Description du Projet</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-4">Objectifs</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Développer une application web moderne pour le jeu Quarto
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Implémenter plusieurs algorithmes d'intelligence artificielle
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Créer une interface utilisateur intuitive et responsive
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Proposer différents niveaux de difficulté
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Optimiser les performances et l'expérience utilisateur
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Fonctionnalités</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  Mode de jeu local (2 joueurs)
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  Mode contre l'IA avec plusieurs algorithmes
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />4 niveaux de difficulté
                  différents
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  Animations et effets visuels
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  Thème sombre/clair et personnalisation
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Technologies 
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <h2 className="text-2xl font-bold mb-6">Technologies Utilisées</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 ">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-lg p-4 text-center shadow-md border border-border hover:shadow-lg transition-shadow"
              >
                <p className="font-medium text-sm">{tech}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
        {/* Technologies */}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center bg-card rounded-xl p-8 shadow-lg"
        >
      

          <Button asChild size="lg" className="text-lg group">
            <Link href="/play">
              Découvrir le Jeu
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </main>
  )
}
