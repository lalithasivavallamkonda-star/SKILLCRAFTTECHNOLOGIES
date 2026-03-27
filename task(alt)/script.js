const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const modeSelect = document.getElementById("mode");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// HANDLE CLICK
cells.forEach(cell => {
  cell.addEventListener("click", () => handleClick(cell));
});

function handleClick(cell) {
  const index = cell.dataset.index;

  if (board[index] !== "" || !gameActive) return;

  makeMove(index, currentPlayer);

  if (checkWinner()) return;

  if (modeSelect.value === "cpu" && currentPlayer === "O") {
    setTimeout(cpuMove, 500);
  }
}

// MAKE MOVE
function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;

  currentPlayer = player === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// CHECK WINNER
function checkWinner() {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      statusText.textContent = `Player ${board[a]} Wins!`;
      gameActive = false;
      return true;
    }
  }

  if (!board.includes("")) {
    statusText.textContent = "Draw!";
    gameActive = false;
    return true;
  }

  return false;
}

// CPU MOVE (basic AI)
function cpuMove() {
  if (!gameActive) return;

  let emptyCells = board
    .map((val, idx) => val === "" ? idx : null)
    .filter(val => val !== null);

  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

  makeMove(randomIndex, "O");
  checkWinner();
}

// RESET
resetBtn.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  cells.forEach(cell => cell.textContent = "");
  statusText.textContent = "Player X's Turn";
});