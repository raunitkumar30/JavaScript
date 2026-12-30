//ai improved js
const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const restartButton = document.querySelector(".btn-restart");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");

const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockHeight = 30;
const blockWidth = 30;
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = {};
let highScore = Number(localStorage.getItem("highScore")) || 0;
let score = 0;
let seconds = 0;
let intervalId = null;
let timerIntervalId = null;
let isGameRunning = false;

let snake = [{ x: 1, y: 3 }];
let direction = "right";
let nextDirection = "right";
let directionChangedThisTick = false;
let food = generateFood();

highScoreElement.innerText = highScore;
scoreElement.innerText = score;
timeElement.innerText = "00-00";

// Build the grid
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

// Keyboard mapping (Arrow keys + WASD)
const KEY_TO_DIR = {
  ArrowUp: "up",
  w: "up",
  ArrowDown: "down",
  s: "down",
  ArrowLeft: "left",
  a: "left",
  ArrowRight: "right",
  d: "right",
};

const OPPOSITES = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

const MOVEMENTS = {
  right: { x: 1, y: 0 },
  left: { x: -1, y: 0 },
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
};

function generateFood() {
  const emptyCells = [];

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const occupied = snake.some(
        (segment) => segment.x === x && segment.y === y
      );
      if (!occupied) {
        emptyCells.push({ x, y });
      }
    }
  }

  if (emptyCells.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[randomIndex];
}

const HEAD_CLASSES = [
  "fill",
  "head",
  "head-up",
  "head-down",
  "head-left",
  "head-right",
];

function drawBoardEntities() {
  if (food) {
    blocks[`${food.y}-${food.x}`]?.classList.add("food");
  }
  snake.forEach((segment, index) => {
    const block = blocks[`${segment.y}-${segment.x}`];
    if (!block) return;
    block.classList.add("fill");
    if (index === 0) {
      block.classList.add("head", `head-${direction}`);
    }
  });
}

function clearBoardEntities() {
  snake.forEach((segment) => {
    blocks[`${segment.y}-${segment.x}`]?.classList.remove(...HEAD_CLASSES);
  });
  if (food) {
    blocks[`${food.y}-${food.x}`]?.classList.remove("food");
  }
}

function stopLoops() {
  clearInterval(intervalId);
  clearInterval(timerIntervalId);
  intervalId = null;
  timerIntervalId = null;
  isGameRunning = false;
}

function startTimer() {
  clearInterval(timerIntervalId);
  timerIntervalId = setInterval(() => {
    seconds++;
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    timeElement.innerText = `${mins}-${secs}`;
  }, 1000);
}

function endGame() {
  stopLoops();
  startGameModal.style.display = "none";
  gameOverModal.style.display = "flex";
  modal.style.display = "flex";
}

function render() {
  // Apply buffered direction once per tick and unlock input for the next tick
  direction = nextDirection;
  directionChangedThisTick = false;

  const movement = MOVEMENTS[direction];
  const snakeHead = {
    x: snake[0].x + movement.x,
    y: snake[0].y + movement.y,
  };

  const isEating = Boolean(food) && snakeHead.x === food.x && snakeHead.y === food.y;

  const hitWall =
    snakeHead.x < 0 ||
    snakeHead.x >= cols ||
    snakeHead.y < 0 ||
    snakeHead.y >= rows;

  // Ignore the tail cell when not eating because it moves away this tick
  const bodyToCheck = isEating ? snake : snake.slice(0, -1);
  const hitSelf = bodyToCheck.some(
    (segment) => segment.x === snakeHead.x && segment.y === snakeHead.y
  );

  if (hitWall || hitSelf) {
    endGame();
    return;
  }

  snake.forEach((segment) => {
    blocks[`${segment.y}-${segment.x}`]?.classList.remove(...HEAD_CLASSES);
  });

  snake.unshift(snakeHead);

  if (isEating) {
    blocks[`${food.y}-${food.x}`]?.classList.remove("food");
    score += 10;
    scoreElement.innerText = score;

    if (score > highScore) {
      highScore = score;
      highScoreElement.innerText = highScore;
      localStorage.setItem("highScore", highScore);
    }

    food = generateFood();
    if (!food) {
      drawBoardEntities();
      endGame();
      return;
    }
  } else {
    snake.pop();
  }

  drawBoardEntities();
}

function startGame() {
  stopLoops();
  isGameRunning = true;
  modal.style.display = "none";
  drawBoardEntities();
  intervalId = setInterval(render, 200);
  startTimer();
}

function restartGame() {
  stopLoops();
  clearBoardEntities();

  score = 0;
  seconds = 0;
  scoreElement.innerText = score;
  timeElement.innerText = "00-00";

  snake = [{ x: 1, y: 3 }];
  direction = "right";
  nextDirection = "right";
  directionChangedThisTick = false;
  food = generateFood();

  startGame();
}

window.addEventListener("keydown", (event) => {
  const newDir = KEY_TO_DIR[event.key] || KEY_TO_DIR[event.key.toLowerCase()];
  if (!newDir) return;

  event.preventDefault();
  if (!isGameRunning || directionChangedThisTick) return;

  // Compare against the current ticked direction and allow only 1 change per tick
  if (newDir !== OPPOSITES[direction]) {
    nextDirection = newDir;
    directionChangedThisTick = true;
  }
});

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", restartGame);