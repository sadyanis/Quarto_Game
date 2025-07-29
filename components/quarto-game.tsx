"use client";

import { useState, useEffect, useCallback } from "react";
import { useTheme } from "next-themes";
import GameBoard from "./game-board";
import PieceSelector from "./piece-selector";
import GameControls from "./game-controls";
import ModeSelector from "./mode-selector";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateQuartoPieces, checkWinner } from "@/lib/quarto-logic";
import { motion, AnimatePresence } from "framer-motion";
import { useColor } from "./color-context";
import { alphaBeta, approfIteratifAlphaBeta } from "@/algorithms/alphaBeta";
import { minimax, approfIteratifMinimax } from "@/algorithms/minimax";
import { negamax, approfIteratifNegamax } from "@/algorithms/negamax";
import { getBestMoveSSStar } from "@/algorithms/sssStar";
import { negAlphaBeta } from "@/algorithms/negAlphaBeta";
import GameEndAnimation from "./GameEndAnimation"


export type GameMode = "ai" | "local" | "online";
export type Levels = "level1" | "level2" | "level3" | "level4";
export type GamePiece = {
  id: number;
  tall: boolean;
  dark: boolean;
  square: boolean;
  solid: boolean;
  selected: boolean;
};
export type BoardState = (GamePiece | null)[];

export default function QuartoGame() {
  const [pieces, setPieces] = useState<GamePiece[]>(generateQuartoPieces());
  const [board, setBoard] = useState<BoardState>(Array(16).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<1 | 2>(1);
  const [selectedPiece, setSelectedPiece] = useState<GamePiece | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>("local");
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "draw">(
    "playing"
  );

  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [aiDifficulty, setAiDifficulty] = useState<string>("minimax");
  const { theme, setTheme } = useTheme();
  const { primaryColor, setPrimaryColor } = useColor();
  const [gameLevel, setGameLevel] = useState<Levels>("level1");
  const [winningAttribute, setWinningAttribute] = useState<string | null>(null);

  // Reset game
  const resetGame = () => {
    setPieces(generateQuartoPieces());
    setBoard(Array(16).fill(null));
    setCurrentPlayer(1);
    setSelectedPiece(null);
    setGameStatus("playing");
    setWinningAttribute(null);
  };

  // Handle piece selection
  const handleSelectPiece = useCallback(
    (piece: GamePiece) => {
      if (gameStatus !== "playing") return;

      // Update pieces to mark the selected one
      const updatedPieces = pieces.map((p) =>
        p.id === piece.id ? { ...p, selected: true } : { ...p, selected: false }
      );

      setPieces(updatedPieces);
      setSelectedPiece(piece);
      // switch player
      setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
      // si le gameMode est ai et que le joueur courant est 2
    },
    [gameStatus, pieces, currentPlayer]
  );

  const handlePlacePiece = useCallback(
    (index: number) => {
      setBoard((prevBoard) => {
        if (
          !selectedPiece ||
          prevBoard[index] !== null ||
          gameStatus !== "playing"
        )
          return prevBoard;

        const newBoard = [...prevBoard];
        newBoard[index] = selectedPiece;

        const result = checkWinner(newBoard, gameLevel);
        if (result.hasWinner) {
          setGameStatus("won");
          setWinningAttribute(
            result.attribute ? result.attribute : "Aucun attribut commun"
          );
          setWinningLine(result.line);
        } else if (!newBoard.includes(null)) {
          setGameStatus("draw");
        }

        // Remove the placed piece from available pieces
        setPieces((prevPieces) =>
          prevPieces.filter((p) => p.id !== selectedPiece.id)
        );
        setSelectedPiece(null);

        return newBoard;
      });
    },
    [selectedPiece, gameStatus, gameLevel]
  );

  // AI strategies based on difficulty
  const getAiMove = useCallback(() => {
    let selectedbpiece;
    // If no piece is selected, select one
    if (!selectedPiece) {
      const availablePieces = pieces.filter((p) => !p.selected);
      if (availablePieces.length === 0) return;

      if (aiDifficulty === "facile") {
        // Easy: Random selection
        return availablePieces[
          Math.floor(Math.random() * availablePieces.length)
        ];
      } else if (aiDifficulty === "moyen") {
        // Medium: Try to avoid giving winning pieces
        for (const piece of availablePieces) {
          let willLose = false;

          // Check if this piece would allow player to win in next move
          for (let i = 0; i < board.length; i++) {
            if (board[i] !== null) continue;

            const testBoard = [...board];
            testBoard[i] = piece;

            if (checkWinner(testBoard, gameLevel).hasWinner) {
              willLose = true;
              break;
            }
          }

          if (!willLose) {
            return piece;
          }
        }

        // If all pieces could lead to loss, pick random
        return availablePieces[
          Math.floor(Math.random() * availablePieces.length)
        ];
      } else if (aiDifficulty == "alphaBeta") {
        let bestPiece = availablePieces[0];
        let bestScore = -Infinity;

        for (const piece of availablePieces) {
          let worstScore = Infinity;

          for (let i = 0; i < board.length; i++) {
            if (board[i] === null) {
              const testBoard = [...board];
              testBoard[i] = piece;
              const score = alphaBeta(
                testBoard,
                0,
                true,
                -Infinity,
                Infinity,
                gameLevel
              );
              if (score < worstScore) worstScore = score;
            }
          }

          if (worstScore > bestScore) {
            bestScore = worstScore;
            bestPiece = piece;
          }
        }

        return bestPiece;
      } else if (aiDifficulty == "minimax") {
        let bestPiece = availablePieces[0];
        let bestScore = -Infinity;

        for (const piece of availablePieces) {
          let worstScore = Infinity;

          for (let i = 0; i < board.length; i++) {
            if (board[i] === null) {
              const testBoard = [...board];
              testBoard[i] = piece;
              const score = minimax(
                testBoard,
                0,
                true,
                gameLevel,
                3,
                piece,
                availablePieces
              ).score;
              if (score < worstScore) worstScore = score;
            }
          }

          if (worstScore > bestScore) {
            bestScore = worstScore;
            bestPiece = piece;
          }
        }

        return bestPiece;
      } else if (aiDifficulty == "negamax") {
        let bestPiece = availablePieces[0];
        let bestScore = -Infinity;

        for (const piece of availablePieces) {
          let worstScore = Infinity;

          for (let i = 0; i < board.length; i++) {
            if (board[i] === null) {
              const testBoard = [...board];
              testBoard[i] = piece;
              const score = negamax(
                testBoard,
                0,
                gameLevel,
                piece,
                availablePieces,
                1
              ); //appeller negamax pour joueur min
              if (score.score < worstScore) worstScore = score.score;
            }
          }

          if (worstScore > bestScore) {
            bestScore = worstScore;
            bestPiece = piece;
          }
        }

        return bestPiece;
      }
      // Approfondissement iteratif AlphaBeta
      // else if (aiDifficulty == "appr_itera_alphaBeta") {
      //   //Optimisation: definir la profondeur en fonction du nombre de coups jouer
      //   let maxDepth = 5;

      //   if (board.filter((cell) => cell !== null).length < 3) maxDepth = 3; // ici on passe a profondeur 5
      //   let bestPiece = availablePieces[0];
      //   let bestScore = -Infinity;
      //   console.log("Max Depth: ", maxDepth);
      //   for (const piece of availablePieces) {
      //     let worstScore = Infinity;

      //     for (let i = 0; i < board.length; i++) {
      //       if (board[i] === null) {
      //         const testBoard = [...board];
      //         testBoard[i] = piece;
      //         var approAlphaBeta = approfIteratifAlphaBeta(
      //           testBoard,
      //           1,
      //           true,
      //           -Infinity,
      //           Infinity,
      //           maxDepth, // par defaut 5, mais au debut 3 suffisent
      //           gameLevel,
      //           3000 //pour 3 secondes
      //         ); //appeller negamax pour joueur min
      //         let { score } = approAlphaBeta;
      //         var { bpiece } = approAlphaBeta;
      //         //mettre a jour le pire score
      //         if (score < worstScore) {
      //           worstScore = score;
      //           selectedbpiece = bpiece;
      //         }
      //       }
      //     }

      //     if (worstScore > bestScore) {
      //       bestScore = worstScore;
      //       bestPiece =
      //         selectedbpiece !== undefined && selectedbpiece !== null
      //           ? availablePieces[selectedbpiece]
      //           : piece;
      //     }
      //   }

      //   return bestPiece;
      // }
      // Approfondissement iteratif Negamax
      else if (aiDifficulty == "appr_itera_negamax") {
        let maxDepth = 5;
        if (board.filter((cell) => cell !== null).length < 3) maxDepth = 3;

        let bestPiece = availablePieces[0];
        let bestScore = -Infinity;

        for (const pieceToGive of availablePieces) {
          let worstScore = Infinity;

          for (let i = 0; i < board.length; i++) {
            if (board[i] === null) {
              const testBoard = [...board];
              testBoard[i] = pieceToGive; // pièce reçue actuellement

              const remainingPieces = availablePieces.filter(
                (p) => p.id !== pieceToGive.id
              );
              const result = approfIteratifNegamax(
                testBoard,
                maxDepth,
                gameLevel,
                3000, // timeLimit (en ms)
                pieceToGive, // pièce à placer au prochain tour
                remainingPieces // les pièces restantes après celle qu'on donne
              );

              if (result.score < worstScore) {
                worstScore = result.score;
                selectedbpiece = result.bestMoveIndex;
              }
            }
          }

          if (worstScore > bestScore) {
            bestScore = worstScore;
            bestPiece = pieceToGive;
          }
        }

        return bestPiece;
      } else if (aiDifficulty == "appr_itera_minimax") {
        let maxDepth = 5;
        if (board.filter((cell) => cell !== null).length < 3) maxDepth = 3;

        let bestPiece = availablePieces[0];
        let bestScore = -Infinity;

        for (const pieceToGive of availablePieces) {
          // boucle sur les pieces restantes
          let worstScore = Infinity;

          for (let i = 0; i < board.length; i++) {
            if (board[i] === null) {
              // boucles sur les positions jouables
              const testBoard = [...board];
              testBoard[i] = pieceToGive;

              // trouver toutes les autres pieces sauf celle simulee actuellment (pieceToGive)
              const remainingPieces = availablePieces.filter(
                (p) => p.id !== pieceToGive.id
              );

              const result = approfIteratifMinimax(
                testBoard,
                true, // isMaximizing
                maxDepth,
                gameLevel,
                3000, // timeLimit (en ms)
                pieceToGive, // piece à placer au prochain tour
                remainingPieces // les pieces restantes après celle qu'on donne
              );

              if (result.score < worstScore) {
                worstScore = result.score;
                selectedbpiece = result.bestMoveIndex;
              }
            }
          }

          if (worstScore > bestScore) {
            bestScore = worstScore;
            bestPiece = pieceToGive;
          }
        }

        return bestPiece;
      }

      if (aiDifficulty === "sssStar") {
        return getBestMoveSSStar(board, availablePieces, null, gameLevel);
      } else if (aiDifficulty === "negAlphaBeta") {
        let bestPiece = availablePieces[0];
        let bestScore = -Infinity;

        for (const piece of availablePieces) {
          let worstScore = Infinity;

          for (let i = 0; i < board.length; i++) {
            if (board[i] === null) {
              const testBoard = [...board];
              testBoard[i] = piece;
              const score = negAlphaBeta(
                testBoard,
                3,
                availablePieces,
                -Infinity,
                Infinity,
                gameLevel
              );
              if (score < worstScore) worstScore = score;
            }
          }

          if (worstScore > bestScore) {
            bestScore = worstScore;
            bestPiece = piece;
          }
        }

        return bestPiece;
      }
    }
    // If piece is selected, place it
    else {
      const emptySpots = board
        .map((cell, index) => (cell === null ? index : -1))
        .filter((idx) => idx !== -1);
      if (emptySpots.length === 0) return -1;

      if (aiDifficulty === "facile") {
        // Easy: Random placement
        return emptySpots[Math.floor(Math.random() * emptySpots.length)];
      } else if (aiDifficulty === "moyen") {
        // Medium: Try to win if possible, otherwise random
        for (const spot of emptySpots) {
          const testBoard = [...board];
          testBoard[spot] = selectedPiece;

          if (checkWinner(testBoard, gameLevel).hasWinner) {
            return spot;
          }
        }

        return emptySpots[Math.floor(Math.random() * emptySpots.length)];
      } else if (aiDifficulty === "alphaBeta") {
        // Hard: Try to win, block opponent, or set up future wins

        // First, check for winning move
        for (const spot of emptySpots) {
          const testBoard = [...board];
          testBoard[spot] = selectedPiece;

          if (checkWinner(testBoard, gameLevel).hasWinner) {
            return spot;
          }
        }

        // Next, look for strategic positions (center and corners first)
        const strategicSpots = [5, 6, 9, 10]; // Center spots
        const cornerSpots = [0, 3, 12, 15]; // Corner spots

        // Try center spots first
        for (const spot of strategicSpots) {
          if (emptySpots.includes(spot)) {
            return spot;
          }
        }

        // Then try corners
        for (const spot of cornerSpots) {
          if (emptySpots.includes(spot)) {
            return spot;
          }
        }

        // Otherwise, pick random
        return emptySpots[Math.floor(Math.random() * emptySpots.length)];
        // Logique de placement
      } else if (aiDifficulty === "minimax" || aiDifficulty === "negamax") {
        // Hard: Try to win, block opponent, or set up future wins

        // First, check for winning move
        for (const spot of emptySpots) {
          const testBoard = [...board];
          testBoard[spot] = selectedPiece;

          if (checkWinner(testBoard, gameLevel).hasWinner) {
            return spot;
          }
        }
        // utiliser la valeure retournee

        // Next, look for strategic positions (center and corners first)
        const strategicSpots = [5, 6, 9, 10]; // Center spots
        const cornerSpots = [0, 3, 12, 15]; // Corner spots

        // Try center spots first
        for (const spot of strategicSpots) {
          if (emptySpots.includes(spot)) {
            return spot;
          }
        }

        // Then try corners
        for (const spot of cornerSpots) {
          if (emptySpots.includes(spot)) {
            return spot;
          }
        }

        // Otherwise, pick random
        return emptySpots[Math.floor(Math.random() * emptySpots.length)];
      }
      // **********************NEGAMAX -- MINIMAX -- ALPHABETA APPROFONDISSEMENT ITERATIF
      else if (
        aiDifficulty === "appr_itera_negamax" ||
        aiDifficulty === "appr_itera_minimax" ||
        aiDifficulty === "appr_itera_alphaBeta"
      ) {
        // Hard: Try to win, block opponent, or set up future wins

        // First, check for winning move
        for (const spot of emptySpots) {
          const testBoard = [...board];
          testBoard[spot] = selectedPiece;

          if (checkWinner(testBoard, gameLevel).hasWinner) {
            return spot;
          }
        }

        // utiliser la valeure retournee
        console.log("selected pions: ", selectedbpiece);

        if (selectedbpiece !== undefined) return selectedbpiece;
        console.log("DOIT PAS ETRE EXECUTEEEEEEEEE");
        //Next, look for strategic positions (center and corners first)
        const strategicSpots = [5, 6, 9, 10]; // Center spots
        const cornerSpots = [0, 3, 12, 15]; // Corner spots

        // Try center spots first
        for (const spot of strategicSpots) {
          if (emptySpots.includes(spot)) {
            return spot;
          }
        }

        // Then try corners
        for (const spot of cornerSpots) {
          if (emptySpots.includes(spot)) {
            return spot;
          }
        }

        // Otherwise, pick random
        return emptySpots[Math.floor(Math.random() * emptySpots.length)];
      }
      if (aiDifficulty === "sssStar") {
        // faire le meilleur placement de la piece
        return getBestMoveSSStar(board, pieces, selectedPiece, gameLevel);
      } else if (aiDifficulty === "negAlphaBeta") {
        const availablePieces = pieces.filter((p) => !p.selected);
        let bestMove = emptySpots[0];
        let bestScore = -Infinity;

        for (const spot of emptySpots) {
          const testBoard = [...board];
          testBoard[spot] = selectedPiece;
          const score = negAlphaBeta(
            testBoard,
            4,
            availablePieces,
            -Infinity,
            Infinity,
            gameLevel
          );
          if (score > bestScore) {
            bestScore = score;
            bestMove = spot;
          }
        }

        return bestMove;
      } // Dans getAiMove
    }
  }, [aiDifficulty, board, pieces, selectedPiece, gameLevel]);

  // AI move
  useEffect(() => {
    if (gameMode === "ai" && currentPlayer === 2 && gameStatus === "playing") {
      // Simple timeout to simulate AI "thinking"
      const aiTimer = setTimeout(
        () => {
          if (!selectedPiece) {
            const aiPiece = getAiMove();
            if (aiPiece && typeof aiPiece !== "number") {
              handleSelectPiece(aiPiece);
            }
          } else {
            const aiSpot = getAiMove();
            if (typeof aiSpot === "number" && aiSpot >= 0) {
              handlePlacePiece(aiSpot);
            }
          }
        },
        aiDifficulty === "facile" ? 800 : aiDifficulty === "moyen" ? 1200 : 1500
      );

      return () => clearTimeout(aiTimer);
    }
  }, [
    currentPlayer,
    selectedPiece,
    gameMode,
    gameStatus,
    aiDifficulty,
    getAiMove,
    handlePlacePiece,
    handleSelectPiece,
  ]);

  return (
    <div className="w-full max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <ModeSelector
          gameLevel={gameLevel}
          setGameLevel={setGameLevel}
          gameMode={gameMode}
          setGameMode={setGameMode}
          resetGame={resetGame}
          aiDifficulty={aiDifficulty}
          setAiDifficulty={setAiDifficulty}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="rounded-full"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Changer de thème</span>
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <motion.div
          className="md:col-span-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <GameBoard
            board={board}
            onPlacePiece={handlePlacePiece}
            winningLine={winningLine}
            primaryColor={primaryColor}
            disabled={
              (gameMode === "ai" && currentPlayer === 2) || !selectedPiece
            } // Nouvelle ligne
          />
        </motion.div>
        <div className="flex flex-col">
          <motion.div
            className="mb-4 p-4 bg-card rounded-lg shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            style={{ borderLeft: `4px solid ${primaryColor}` }}
          >
          <AnimatePresence mode="wait">
            <motion.h2
              key={`${gameStatus}-${currentPlayer}`}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.2 }}
              className="text-xl font-semibold mb-2 text-card-foreground"
            >
              {gameStatus === "playing" ? (
                `Tour de ${
                  gameMode === "ai" && currentPlayer === 2
                    ? "l'IA"
                    : gameMode === "ai" && currentPlayer === 1
                    ? "Joueur"
                    : `Joueur ${currentPlayer}`
                }`
              ) : gameStatus === "won" ? (
                `${
                  gameMode === "ai" && currentPlayer === 1
                    ? "l'IA"
                    : gameMode === "ai" && currentPlayer === 2
                    ? "Joueur"
                    : `Joueur ${currentPlayer === 1 ? 1 : 2}`
                } a Gagné !`
              ) : (
                "Match Nul !"
              )}
            </motion.h2>
          </AnimatePresence>

            <AnimatePresence mode="wait">
              {selectedPiece ? (
                <motion.p
                  key="place"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-muted-foreground "
                >
                  Placez la pièce sélectionnée sur le plateau
                </motion.p>
              ) : (
                <motion.p
                  key="select"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-muted-foreground"
                >
                  Sélectionnez une pièce pour votre adversaire
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <PieceSelector
              pieces={pieces}
              selectedPiece={selectedPiece}
              onSelectPiece={handleSelectPiece}
              disabled={
                gameStatus !== "playing" ||
                (gameMode === "ai" && currentPlayer === 2)
              }
              primaryColor={primaryColor}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <GameControls
              onReset={resetGame}
              gameStatus={gameStatus}
              primaryColor={primaryColor}
              winningAttribute={winningAttribute}
            />
          </motion.div>
        </div>
      </motion.div>
      {gameStatus !== "playing" && (
        <GameEndAnimation
          result={gameStatus}
          winner={
            gameMode === "ai" && currentPlayer === 2
              ? "IA"
              : gameMode === "ai" && currentPlayer === 1
              ? "Joueur"
              : `Joueur ${currentPlayer}`
          }
          primaryColor={primaryColor}
        />
      )}
    </div>
  );
}
