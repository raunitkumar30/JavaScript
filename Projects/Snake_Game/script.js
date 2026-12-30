//written js
const board = document.querySelector('.board');
const startButton = document.querySelector(".btn-start");
const restartButton = document.querySelector(".btn-restart");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");

const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

let highScore = Number(localStorage.getItem("highScore")) || 0;
let score = 0;
let time = "00-00";
let timerIntervalId = null;
let seconds = 0;

highScoreElement.innerText = highScore;
scoreElement.innerText = score;
timeElement.innerText = time;

const blockHeight = 30;
const blockWidth = 30;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervalId = null;
const blocks = {};
let food = {
    x: Math.floor(Math.random() * cols),
    y: Math.floor(Math.random() * rows),
};
let snake = [
    { x: 1, y: 3 },
];
let direction = 'right';

// for (let i = 0; i < rows * cols; i++) {
//     const block = document.createElement('div');
//     block.classList.add("block")
//     board.appendChild(block);
// }


for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add("block")
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    blocks[`${food.y}-${food.x}`]?.classList.add("food");
    let snakeHead = null;

    if (direction === "right") {
        snakeHead = { x: snake[0].x + 1, y: snake[0].y };
    } else if (direction === "left") {
        snakeHead = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === "down") {
        snakeHead = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "up") {
        snakeHead = { x: snake[0].x, y: snake[0].y - 1 };
    }

    //stop snake collision
    const hitWall =
        snakeHead.x < 0 ||
        snakeHead.x >= cols ||
        snakeHead.y < 0 ||
        snakeHead.y >= rows;

    const hitSelf = snake.some(
        (segment) => segment.x === snakeHead.x && segment.y === snakeHead.y
    );

    if (hitWall || hitSelf) {
        clearInterval(intervalId);
        clearInterval(timerIntervalId); // stop timer too
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        modal.style.display = "flex";
        return;
    }

    snake.forEach((segment) => {
        blocks[`${segment.y}-${segment.x}`]?.classList.remove("fill");
    });

    snake.unshift(snakeHead);

    if (snakeHead.x === food.x && snakeHead.y === food.y) {
        blocks[`${food.y}-${food.x}`]?.classList.remove("food");
        food = {
            x: Math.floor(Math.random() * cols),
            y: Math.floor(Math.random() * rows),
        };
        blocks[`${food.y}-${food.x}`]?.classList.add("food");
        score += 10;
        scoreElement.innerText = score;

        if (score > highScore) {
            highScore = score;
            highScoreElement.innerText = highScore;
            localStorage.setItem("highScore", highScore);
        }

    } else {
        snake.pop(); // Only remove tail if we didn't eat
    }

    // Draw updated snake
    snake.forEach((segment) => {
        blocks[`${segment.y}-${segment.x}`]?.classList.add("fill");
    });
}


// ArrowUp
// ArrowDown
// ArrowLeft
// ArrowRight
addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && direction !== "down") {
        direction = "up";
    } else if (event.key === "ArrowDown" && direction !== "up") {
        direction = "down";
    } else if (event.key === "ArrowLeft" && direction !== "right") {
        direction = "left";
    } else if (event.key === "ArrowRight" && direction !== "left") {
        direction = "right";
    }
});



startButton.addEventListener("click", startGame);

function startGame() {
    modal.style.display = "none";
    clearInterval(intervalId);
    intervalId = setInterval(render, 200);
    startTimer();
}

restartButton.addEventListener("click", restartGame);

function restartGame() {
    score = 0;
    scoreElement.innerText = score;
    seconds = 0;
    timeElement.innerText = "00-00";
    startTimer();
    snake.forEach((segment) => {
        blocks[`${segment.y}-${segment.x}`]?.classList.remove("fill");
    });
    blocks[`${food.y}-${food.x}`]?.classList.remove("food");

    snake = [{ x: 1, y: 3 }];
    direction = "right";
    food = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };

    modal.style.display = "none";
    clearInterval(intervalId);
    intervalId = setInterval(render, 200);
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