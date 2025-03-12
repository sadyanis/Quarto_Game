//Level1 : verifie 1 seule prop (chaque bit est une prop 1000, 0101)
export function checkLine(line) {
  console.log("LINE: ", line);
  if (line.includes(null)) return false;
  for (let i = 0; i < 4; i++) {
    let mask = 1 << i;
    if (
      line.every((piece) => (parseInt(piece, 2) & mask) === mask) ||
      line.every((piece) => (parseInt(piece, 2) & mask) === 0)
    ) {
      return true;
    }
  }
  return false;
}

// level2
export function checkSmallSquares(board) {
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      //construction du petit carre ect..
      let square = [
        board[i][j],
        board[i][j + 1],
        board[i + 1][j],
        board[i + 1][j + 1],
      ];
      if (checkLine(square)) return true;
    }
  }
  return false;
}

// level3
export function checkBigSquares(board) {
  //construction des differentes possibilites
  let bigSquares = [
    [
      [0, 0],
      [0, 2],
      [2, 0],
      [2, 2],
    ],
    [
      [0, 1],
      [0, 3],
      [2, 1],
      [2, 3],
    ],
    [
      [1, 0],
      [1, 2],
      [3, 0],
      [3, 2],
    ],
    [
      [1, 1],
      [1, 3],
      [3, 1],
      [3, 3],
    ],
  ];

  for (let square of bigSquares) {
    let pieces = square.map(([x, y]) => board[x][y]);
    if (checkLine(pieces)) return true;
  }
  return false;
}

// level4
export function checkRotatedSquares(board) {
  let rotatedSquares = [
    [
      [0, 1],
      [1, 0],
      [2, 1],
      [1, 2],
    ],
    [
      [0, 2],
      [1, 1],
      [2, 2],
      [1, 3],
    ],
    [
      [1, 1],
      [2, 0],
      [3, 1],
      [2, 2],
    ],
    [
      [1, 2],
      [2, 1],
      [3, 2],
      [2, 3],
    ],
    [
      [0, 2],
      [2, 0],
      [3, 3],
      [1, 1],
    ],
    [
      [0, 1],
      [2, 3],
      [3, 0],
      [1, 2],
    ],
  ];

  for (let square of rotatedSquares) {
    let pieces = square.map(([x, y]) => board[x][y]);
    if (checkLine(pieces)) return true;
  }
  return false;
}
