let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameMode = 'human';
let gameOver = false;

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');

// Splash screen logic
function startGame() {
  document.getElementById('splash-screen').style.display = 'none';
  resetGame();
}

// Game mode selection
function setMode(mode) {
  gameMode = mode;
  resetGame();
}

// Reset game
function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  statusEl.textContent = '';
  statusEl.classList.remove('win');
  renderBoard();
}

// Render board
function renderBoard() {
  boardEl.innerHTML = '';
  board.forEach((cell, i) => {
    const cellEl = document.createElement('div');
    cellEl.className = 'cell';
    cellEl.textContent = cell || '';
    cellEl.onclick = () => handleClick(i);
    boardEl.appendChild(cellEl);
  });
}

// Handle click
function handleClick(index) {
  if (board[index] || gameOver) return;

  board[index] = currentPlayer;
  renderBoard();

  if (checkWin(currentPlayer)) {
    statusEl.textContent = `${currentPlayer} wins! 🎉`;
    statusEl.classList.add('win');
    gameOver = true;
    return;
  }

  if (board.every(cell => cell)) {
    statusEl.textContent = "It's a draw!";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

  if (gameMode === 'computer' && currentPlayer === 'O') {
    setTimeout(computerMove, 500);
  }
}

// Computer move
function computerMove() {
  let emptyIndices = board.map((val, i) => val ? null : i).filter(i => i !== null);
  let move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  handleClick(move);
}

// Check win
function checkWin(player) {
  const wins = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  return wins.some(combo => combo.every(i => board[i] === player));
}

// Initialize
renderBoard();