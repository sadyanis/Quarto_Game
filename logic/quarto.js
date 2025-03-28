import { Pion } from "./pion.js";
import {
  checkBigSquares,
  checkLine,
  checkRotatedSquares,
  checkSmallSquares,
} from "./levels.js";
export class Quarto {
  constructor(level) {
    this.board = Array(4)
      .fill(null)
      .map(() => Array(4).fill(null));
    this.pieces = this.generatePieces();
    this.selectedPiece = null;
    this.initBoard();
    this.initPieces();
    this.level = level; //choisir le niveau de difficulte
  }

  generatePieces() {
    let pieces = [];
    for (let i = 0; i < 16; i++) {
      pieces.push(new Pion(i));
    }
    return pieces;
  }

  initBoard() {
    const boardDiv = document.getElementById("board");
    boardDiv.innerHTML = "";
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.row = row;
        cell.dataset.col = col;
        cell.addEventListener("click", () => this.placePiece(row, col));
        boardDiv.appendChild(cell);
      }
    }
  }

  initPieces() {
    const piecesDiv = document.getElementById("pieces");
    piecesDiv.innerHTML = "";
    this.pieces.forEach((piece, index) => {
      if (piece !== null) {
        let div = document.createElement("div");
        div.classList.add("piece");
        div.textContent = piece.value;
        div.dataset.index = index;
        div.addEventListener("click", () => this.selectPiece(index));
        piecesDiv.appendChild(div);
      }
    });
  }

  selectPiece(pieceIndex) {
    if (this.pieces[pieceIndex]) {
      this.selectedPiece = this.pieces[pieceIndex];
      this.pieces[pieceIndex] = null;
      document.getElementById(
        "status"
      ).textContent = `Placez la pièce ${this.selectedPiece} sur le plateau.`;
      this.initPieces();
    }
  }

  //placer la piece sur la grille
  placePiece(row, col) {
    if (this.selectedPiece && this.board[row][col] === null) {
      this.board[row][col] = this.selectedPiece;
      document.querySelector(
        `.cell[data-row="${row}"][data-col="${col}"]`
      ).textContent = this.selectedPiece.value;

      if (this.checkVictory()) {
        alert("Victoire !");
        return;
      }

      this.selectedPiece = null;
      document.getElementById("status").textContent =
        "Sélectionnez une nouvelle pièce pour l'adversaire.";
    }
  }

  checkVictory() {
    console.log("OK je check victoire: ", this.level);

    if (this.level >= 4 && checkRotatedSquares(this.board)) return true;
    if (this.level >= 3 && checkBigSquares(this.board)) return true;

    if (this.level >= 2 && checkSmallSquares(this.board)) {
      console.log("HEYY");
      return true;
    }

    if (this.level >= 1) {
      for (let i = 0; i < 4; i++) {
        if (
          checkLine(this.board[i]) || //check lignes
          checkLine(this.board.map((row) => row[i])) // check colonne
        ) {
          return true;
        }
      }
      //check les deux diagonales
      return (
        checkLine([
          this.board[0][0],
          this.board[1][1],
          this.board[2][2],
          this.board[3][3],
        ]) ||
        checkLine([
          this.board[0][3],
          this.board[1][2],
          this.board[2][1],
          this.board[3][0],
        ])
      );
    }
  }
}
