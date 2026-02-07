// 贪吃蛇游戏逻辑

let canvas, ctx;
let snake = [];
let food;
let grid = 20;
let score = 0;
let dx = grid;
let dy = 0;
let gameLoop;
let isGameOver = false;
let isPaused = false;

// 初始化游戏
function initGame() {
    canvas = document.getElementById('snakeCanvas');
    ctx = canvas.getContext('2d');
    
    // 初始化蛇
    snake = [
        { x: 10 * grid, y: 10 * grid },
        { x: 9 * grid, y: 10 * grid },
        { x: 8 * grid, y: 10 * grid }
    ];
    
    // 生成食物
    generateFood();
    
    // 重置分数
    score = 0;
    document.getElementById('score').textContent = score;
    
    // 重置游戏状态
    isGameOver = false;
    isPaused = false;
    
    // 绘制初始状态
    draw();
    
    // 监听键盘事件
document.addEventListener('keydown', changeDirection);

// 监听触摸事件（移动端）
let touchStartX = 0;
let touchStartY = 0;
let touchEndX = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, false);

document.addEventListener('touchend', function(e) {
    if (isPaused) return;
    
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, false);

function handleSwipe() {
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    
    // 确定滑动方向
    if (Math.abs(diffX) > Math.abs(diffY)) {
        // 水平滑动
        if (diffX > 0 && dx !== -grid) {
            // 向右滑动
            dx = grid;
            dy = 0;
        } else if (diffX < 0 && dx !== grid) {
            // 向左滑动
            dx = -grid;
            dy = 0;
        }
    } else {
        // 垂直滑动
        if (diffY > 0 && dy !== -grid) {
            // 向下滑动
            dx = 0;
            dy = grid;
        } else if (diffY < 0 && dy !== grid) {
            // 向上滑动
            dx = 0;
            dy = -grid;
        }
    }
}, false);
}

// 生成食物
function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / grid)) * grid,
        y: Math.floor(Math.random() * (canvas.height / grid)) * grid
    };
    
    // 确保食物不会生成在蛇身上
    for (let i = 0; i < snake.length; i++) {
        if (food.x === snake[i].x && food.y === snake[i].y) {
            generateFood();
            return;
        }
    }
}

// 改变蛇的移动方向
function changeDirection(e) {
    if (isPaused) return;
    
    const LEFT_KEY = 37;
    const RIGHT_KEY = 39;
    const UP_KEY = 38;
    const DOWN_KEY = 40;
    
    const keyPressed = e.keyCode;
    const goingUp = dy === -grid;
    const goingDown = dy === grid;
    const goingRight = dx === grid;
    const goingLeft = dx === -grid;
    
    if (keyPressed === LEFT_KEY && !goingRight) {
        dx = -grid;
        dy = 0;
    }
    if (keyPressed === UP_KEY && !goingDown) {
        dx = 0;
        dy = -grid;
    }
    if (keyPressed === RIGHT_KEY && !goingLeft) {
        dx = grid;
        dy = 0;
    }
    if (keyPressed === DOWN_KEY && !goingUp) {
        dx = 0;
        dy = grid;
    }
}

// 移动蛇
function moveSnake() {
    if (isPaused || isGameOver) return;
    
    // 创建新的蛇头
    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };
    
    // 将新蛇头添加到蛇的开始
    snake.unshift(head);
    
    // 检查是否吃到食物
    if (head.x === food.x && head.y === food.y) {
        // 增加分数
        score += 10;
        document.getElementById('score').textContent = score;
        
        // 生成新的食物
        generateFood();
    } else {
        // 移除蛇尾
        snake.pop();
    }
    
    // 检查游戏是否结束
    checkGameOver();
}

// 检查游戏是否结束
function checkGameOver() {
    const head = snake[0];
    
    // 检查是否撞到墙壁
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
        isGameOver = true;
        clearInterval(gameLoop);
        alert('游戏结束！你的分数是：' + score);
        return;
    }
    
    // 检查是否撞到自己
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            isGameOver = true;
            clearInterval(gameLoop);
            alert('游戏结束！你的分数是：' + score);
            return;
        }
    }
}

// 绘制游戏
function draw() {
    // 清除画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制背景网格
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < canvas.width; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
    
    // 绘制食物
    ctx.fillStyle = '#ff4444';
    ctx.fillRect(food.x, food.y, grid, grid);
    
    // 绘制蛇
    snake.forEach((segment, index) => {
        if (index === 0) {
            // 蛇头
            ctx.fillStyle = '#4CAF50';
        } else {
            // 蛇身
            ctx.fillStyle = '#81C784';
        }
        ctx.fillRect(segment.x, segment.y, grid, grid);
        ctx.strokeStyle = '#2E7D32';
        ctx.lineWidth = 1;
        ctx.strokeRect(segment.x, segment.y, grid, grid);
    });
}

// 游戏主循环
function main() {
    moveSnake();
    draw();
}

// 开始游戏
function startGame() {
    if (isGameOver) {
        initGame();
    }
    
    if (!isPaused && !gameLoop) {
        gameLoop = setInterval(main, 100);
    }
    
    isPaused = false;
}

// 暂停游戏
function pauseGame() {
    isPaused = !isPaused;
    if (isPaused) {
        clearInterval(gameLoop);
        gameLoop = null;
    } else {
        gameLoop = setInterval(main, 100);
    }
}

// 重新开始游戏
function resetGame() {
    if (gameLoop) {
        clearInterval(gameLoop);
        gameLoop = null;
    }
    initGame();
}

// 页面加载完成后初始化游戏
window.addEventListener('load', initGame);