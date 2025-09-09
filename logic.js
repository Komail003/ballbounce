const ball = document.getElementById("ball");
const scoreDisplay = document.getElementById("score");
const gameOverScreen = document.getElementById("gameOver");
const game = document.getElementById("game");

let score = 0;
let highScore = 0;
let velocity = 0;
let gravity = 0.5;
let y = 100;
let isGameOver = false;
let gameStarted = false;

function resetGame() {
  score = 0;
  velocity = 0;
  y = 100;
  isGameOver = false;
  gameStarted = false;
  scoreDisplay.textContent = "Score: 0";
  gameOverScreen.style.display = "none";

  // ✅ Same correction on reset
  const renderY = game.clientHeight - 80 - y;
  ball.style.transform = `translate(-50%, ${renderY}px)`;
}
// Ball click handler
ball.addEventListener("click", () => {
  if (!isGameOver) {
    if (!gameStarted) {
      gameStarted = true;
      requestAnimationFrame(update);
    }
    velocity += 16; // boost
    if (velocity > 20) velocity = 20;
    score++;
    scoreDisplay.textContent = "Score: " + score;
  }
});

// Restart on click inside game
game.addEventListener("click", (e) => {
  if (isGameOver && e.target !== ball) {
    resetGame();
  }
});

function update() {
  if (isGameOver || !gameStarted) return;

  y += velocity;
  velocity -= gravity;

  // Floor
  if (y <= 0) {
    y = 0;
    if (velocity <= 0) {
      endGame();
      return;
    }
  }

  // Ceiling
  if (y > game.clientHeight - 80) {
    y = game.clientHeight - 80;
    velocity = 0;
  }

  // ✅ Flip coordinate system: render from bottom
  const renderY = game.clientHeight - 80 - y;
  ball.style.transform = `translate(-50%, ${renderY}px)`;

  requestAnimationFrame(update);
}

function endGame() {
  isGameOver = true;
  if (score > highScore) highScore = score;
  gameOverScreen.innerHTML = `
  <div>🌸 Game Over 🌸</div>
  <div>Score: ${score}</div>
  <div>High Score: ${highScore}</div>
  <div class="restart">Click to Restart</div>
`;
  gameOverScreen.style.display = "block";
}

resetGame();
