const cells = [...document.querySelectorAll(".cell")];
const statusText = document.getElementById("status");
const newGameButton = document.getElementById("new-game");
const resetScoreButton = document.getElementById("reset-score");
const scoreXText = document.getElementById("score-x-value");
const scoreOText = document.getElementById("score-o-value");
const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = { X: 0, O: 0 };

function getWinner() {
  for (const line of winningLines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { mark: board[a], line };
    }
  }
  return null;
}

function updateTurn() {
  const playerNumber = currentPlayer === "X" ? "1" : "2";
  statusText.textContent = `Player ${playerNumber}'s turn`;
  scoreX.classList.toggle("active", currentPlayer === "X");
  scoreO.classList.toggle("active", currentPlayer === "O");
}

function finishRound(winner) {
  gameActive = false;
  if (winner) {
    scores[winner.mark] += 1;
    scoreXText.textContent = scores.X;
    scoreOText.textContent = scores.O;
    statusText.textContent = `Player ${winner.mark === "X" ? "1" : "2"} wins!`;
    winner.line.forEach((index) => cells[index].classList.add("winner"));
  } else {
    statusText.textContent = "It's a draw!";
  }
  scoreX.classList.remove("active");
  scoreO.classList.remove("active");
}

function play(index) {
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  const cell = cells[index];
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.setAttribute("aria-label", `${cell.getAttribute("aria-label")}, ${currentPlayer}`);

  const winner = getWinner();
  if (winner) {
    finishRound(winner);
  } else if (board.every(Boolean)) {
    finishRound(null);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurn();
  }
}

function startRound() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.className = "cell";
  });
  updateTurn();
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => play(Number(cell.dataset.index)));
});

newGameButton.addEventListener("click", startRound);
resetScoreButton.addEventListener("click", () => {
  scores = { X: 0, O: 0 };
  scoreXText.textContent = "0";
  scoreOText.textContent = "0";
  startRound();
});
