"use client";

import type { GameMode, Levels } from "./quarto-game";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Cpu, Globe } from "lucide-react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useEffect } from "react";

interface ModeSelectorProps {
  gameLevel: Levels;
  gameMode: GameMode;
  setGameMode: (mode: GameMode) => void;
  setGameLevel: (level: Levels) => void;
  resetGame: () => void;
  aiDifficulty: string;
  setAiDifficulty: (difficulty: string) => void;
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
}

export default function ModeSelector({
  gameLevel,
  setGameLevel,
  gameMode,
  setGameMode,
  resetGame,
  aiDifficulty,
  setAiDifficulty,
  primaryColor,
  setPrimaryColor,
}: ModeSelectorProps) {
  const [showOptions, setShowOptions] = useState(false);

  const handleModeChange = (value: string) => {
    setGameMode(value as GameMode);
    resetGame();
    setShowOptions(value === "ai");
  };

  const handleLevelChange = (value: string) => {
    setGameLevel(value as Levels);
  };

  useEffect(() => {
    setShowOptions(gameMode === "ai");
  }, [gameMode]);

  const colorOptions = [
    { value: "#ec4899", label: "Rose" },
    { value: "#3b82f6", label: "Bleu" },
    { value: "#10b981", label: "Vert" },
    { value: "#f59e0b", label: "Orange" },
    { value: "#8b5cf6", label: "Violet" },
  ];

  return (
    <div className="space-y-4 d-flex">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Tabs
          value={gameMode}
          onValueChange={handleModeChange}
          className="w-auto"
        >
          <TabsList>
            <TabsTrigger value="local" className="flex items-center group">
              <motion.div
                whileHover={{ rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <User className="mr-2 h-4 w-4 group-hover:text-primary transition-colors" />
              </motion.div>
              <span className="hidden sm:inline">Local</span>
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex items-center group">
              <motion.div
                animate={{ rotate: gameMode === "ai" ? [0, 5, -5, 0] : 0 }}
                transition={{
                  repeat: gameMode === "ai" ? Number.POSITIVE_INFINITY : 0,
                  repeatDelay: 5,
                  duration: 0.5,
                }}
              >
                <Cpu className="mr-2 h-4 w-4 group-hover:text-primary transition-colors" />
              </motion.div>
              <span className="hidden sm:inline">vs IA</span>
            </TabsTrigger>
            <TabsTrigger
              value="online"
              className="flex items-center group"
              disabled
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Globe className="mr-2 h-4 w-4 group-hover:text-primary transition-colors" />
              </motion.div>
              <span className="hidden sm:inline">En ligne</span>
            </TabsTrigger>
            {/* nouveau */}
            <Select value={gameLevel} onValueChange={handleLevelChange}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Niveaux de jeu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="level1">Niveau 1</SelectItem>
                <SelectItem value="level2">Niveau 2</SelectItem>
                <SelectItem value="level3">Niveau 3</SelectItem>
                <SelectItem value="level4">Niveau 4</SelectItem>
              </SelectContent>
            </Select>
          </TabsList>
        </Tabs>
      </motion.div>

      {showOptions && (
        <motion.div
          className="flex flex-col sm:flex-row gap-2"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Select value={aiDifficulty} onValueChange={setAiDifficulty}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Difficulté" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="facile">Facile</SelectItem>
              <SelectItem value="moyen">Moyen</SelectItem>
              <SelectItem value="minimax">Minimax</SelectItem>
              <SelectItem value="negamax">NegaMax</SelectItem>
              <SelectItem value="alphaBeta">Difficile (alphaBeta)</SelectItem>
              <SelectItem value="sssStar">Difficile (SSS*)</SelectItem>
            </SelectContent>
          </Select>

          <Select value={primaryColor} onValueChange={setPrimaryColor}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Couleur" />
            </SelectTrigger>
            <SelectContent>
              {colorOptions.map((color) => (
                <SelectItem key={color.value} value={color.value}>
                  <div className="flex items-center">
                    <div
                      className="w-4 h-4 rounded-full mr-2"
                      style={{ backgroundColor: color.value }}
                    />
                    {color.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </motion.div>
      )}
    </div>
  );
}
