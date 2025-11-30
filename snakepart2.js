const screen = [];
for (let i = 0; i < 15; i++) {
  screen.push("_".repeat(40).split(""));
}

const clearScreen = (screen) => {
  for (let i = 0; i < screen.length; i++) {
    for (let j = 0; j < screen[i].length; j++) {
      screen[i][j] = "_";
    }
  }
};

const printScreen = (screen) => {
  for (let i = 0; i < screen.length; i++) {
    console.log(screen[i].join(""));
  }
};

const snake = { text: "🟩🟩🟩🟩🟩🐍", x: 3, y: screen[0].length - 1, dx: 1 };

const putSnakeHorizental = (screen, snake, x, y) => {
  for (const emoji of snake) {
    screen[x][y--] = emoji;
  }
};
const putSnakeVertical = (screen, snake, x, y) => {
  for (const emoji of snake) {
    screen[x][y--] = emoji;
  }
};
setInterval(() => {
  console.clear();
  putSnakeHorizental(screen, snake.text, snake.x, snake.y);
  snake.y = snake.y - 1;
  if (snake.y < 0) {
    snake.y = screen[0].length - 1;
  }
  if (snake.x >= screen.length - 5) {
    snake.x = 0;
  }
  printScreen(screen);
  clearScreen(screen);
}, 100);
