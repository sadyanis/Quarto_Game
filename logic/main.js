import { Quarto } from "./quarto.js";

let game;
let level;
window.startGame = function () {
  level = document.getElementById("level").value;
  console.log("LEVEL: ", level);
  game = new Quarto(level);
  console.log("Game started!");
};

window.resetGame = function () {
  game = new Quarto();
  console.log("Game reset!");
};
