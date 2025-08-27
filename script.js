// Obtém os elementos de UI
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreElement = document.getElementById('finalScore');
const restartButton = document.getElementById('restartButton');

// Configurações do jogo
const gridSize = 15; // Ajuste para que o tabuleiro 300x400 se encaixe
const tileCountX = canvas.width / gridSize; // 300 / 15 = 20
const tileCountY = canvas.height / gridSize; // 400 / 15 = 26.66 (vamos arredondar para baixo)

// Variáveis do jogo (serão resetadas)
let snake;
let food;
let dx;
let dy;
let score;
let isGameOver;
let gameLoopInterval;

// Recorde de pontuação, salvo no localStorage
let highScore = localStorage.getItem('snakeHighScore') || 0;
highScoreElement.textContent = highScore;

// Função para gerar uma nova posição para a comida
function generateFood() {
    food = {
        x: Math.floor(Math.random() * tileCountX),
        y: Math.floor(Math.random() * tileCountY)
    };
}

// Função para desenhar o que está no canvas
function draw() {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < snake.length; i++) {
        if (i === 0) {
            ctx.fillStyle = 'blue';
        } else {
            ctx.fillStyle = 'green';
        }
        ctx.fillRect(snake[i].x * gridSize, snake[i].y * gridSize, gridSize - 1, gridSize - 1);
    }

    // Desenha a comida como um círculo
    ctx.fillStyle = 'red';
    ctx.beginPath();
    ctx.arc(food.x * gridSize + gridSize / 2, food.y * gridSize + gridSize / 2, gridSize / 2, 0, Math.PI * 2);
    ctx.fill();
}

// Função para mover a cobrinha
function moveSnake() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }
}

// Função para verificar colisões
function checkCollision() {
    const head = snake[0];

    // Colisão com as paredes
    if (head.x < 0 || head.x >= tileCountX || head.y < 0 || head.y >= tileCountY) {
        isGameOver = true;
    }

    // Colisão com o próprio corpo
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            isGameOver = true;
            break;
        }
    }
}

// Função principal do jogo
function gameLoop() {
    if (isGameOver) {
        clearInterval(gameLoopInterval);
        
        finalScoreElement.textContent = score;
        gameOverScreen.style.visibility = 'visible';
        gameOverScreen.style.opacity = '1';

        if (score > highScore) {
            highScore = score;
            localStorage.setItem('snakeHighScore', highScore);
            highScoreElement.textContent = highScore;
        }
        return;
    }

    moveSnake();
    checkCollision();
    draw();
}

// Inicia ou reinicia o jogo
function startGame() {
    snake = [{x: 10, y: 10}];
    dx = 0;
    dy = 0;
    score = 0;
    isGameOver = false;
    scoreElement.textContent = score;
    
    gameOverScreen.style.visibility = 'hidden';
    gameOverScreen.style.opacity = '0';

    generateFood();
    clearInterval(gameLoopInterval);
    
    // 5 quadros por segundo = 1000ms / 5 = 200ms
    const speed = 200; 
    gameLoopInterval = setInterval(gameLoop, speed);
}

// Evento para capturar as teclas pressionadas
document.addEventListener('keydown', e => {
    if (isGameOver) return;
    
    switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            if (dy !== 1) {
                dx = 0;
                dy = -1;
            }
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            if (dy !== -1) {
                dx = 0;
                dy = 1;
            }
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            if (dx !== 1) {
                dx = -1;
                dy = 0;
            }
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            if (dx !== -1) {
                dx = 1;
                dy = 0;
            }
            break;
    }
});

// Evento para o botão de reinício
restartButton.addEventListener('click', startGame);

// Inicia o jogo pela primeira vez
startGame();