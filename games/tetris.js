// 俄罗斯方块游戏逻辑

let tetrisCanvas, tetrisCtx;
let nextPieceCanvas, nextPieceCtx;
let grid = 30;
let cols = 10;
let rows = 20;
let board = [];
let piece = null;
let nextPiece = null;
let score = 0;
let level = 1;
let lines = 0;
let gameLoop;
let isGameOver = false;
let isPaused = false;

// 方块形状
const TETROMINOS = {
    'I': [
        [0, 0, 0, 0],
        [1, 1, 1, 1],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ],
    'J': [
        [1, 0, 0],
        [1, 1, 1],
        [0, 0, 0]
    ],
    'L': [
        [0, 0, 1],
        [1, 1, 1],
        [0, 0, 0]
    ],
    'O': [
        [1, 1],
        [1, 1]
    ],
    'S': [
        [0, 1, 1],
        [1, 1, 0],
        [0, 0, 0]
    ],
    'T': [
        [0, 1, 0],
        [1, 1, 1],
        [0, 0, 0]
    ],
    'Z': [
        [1, 1, 0],
        [0, 1, 1],
        [0, 0, 0]
    ]
};

// 方块颜色
const COLORS = {
    'I': '#00FFFF',
    'J': '#0000FF',
    'L': '#FF8C00',
    'O': '#FFFF00',
    'S': '#00FF00',
    'T': '#800080',
    'Z': '#FF0000'
};

// 初始化游戏
function initTetris() {
    tetrisCanvas = document.getElementById('tetrisCanvas');
    tetrisCtx = tetrisCanvas.getContext('2d');
    nextPieceCanvas = document.getElementById('nextPieceCanvas');
    nextPieceCtx = nextPieceCanvas.getContext('2d');
    
    // 初始化游戏板
    board = Array(rows).fill().map(() => Array(cols).fill(0));
    
    // 生成初始方块
    piece = generatePiece();
    nextPiece = generatePiece();
    
    // 重置分数和等级
    score = 0;
    level = 1;
    lines = 0;
    document.getElementById('tetrisScore').textContent = score;
    document.getElementById('tetrisLevel').textContent = level;
    
    // 重置游戏状态
    isGameOver = false;
    isPaused = false;
    
    // 绘制初始状态
    drawTetris();
    drawNextPiece();
    
    // 监听键盘事件
document.addEventListener('keydown', handleTetrisKeydown);

// 监听触摸事件（移动端）
let tetrisTouchStartX = 0;
let tetrisTouchStartY = 0;
let tetrisTouchEndX = 0;
let tetrisTouchEndY = 0;

document.addEventListener('touchstart', function(e) {
    tetrisTouchStartX = e.changedTouches[0].screenX;
    tetrisTouchStartY = e.changedTouches[0].screenY;
}, false);

document.addEventListener('touchend', function(e) {
    if (isPaused || isGameOver) return;
    
    tetrisTouchEndX = e.changedTouches[0].screenX;
    tetrisTouchEndY = e.changedTouches[0].screenY;
    handleTetrisSwipe();
}, false);

function handleTetrisSwipe() {
    const diffX = tetrisTouchEndX - tetrisTouchStartX;
    const diffY = tetrisTouchEndY - tetrisTouchStartY;
    
    // 确定滑动方向
    if (Math.abs(diffX) > Math.abs(diffY)) {
        // 水平滑动
        if (Math.abs(diffX) > 30) { // 最小滑动距离
            if (diffX > 0) {
                // 向右滑动
                movePiece(1);
            } else {
                // 向左滑动
                movePiece(-1);
            }
        }
    } else {
        // 垂直滑动
        if (Math.abs(diffY) > 30) { // 最小滑动距离
            if (diffY > 0) {
                // 向下滑动（加速）
                moveDown();
            } else {
                // 向上滑动（旋转）
                rotatePiece();
            }
        }
    }
}, false);
}

// 生成随机方块
function generatePiece() {
    const tetrominoKeys = Object.keys(TETROMINOS);
    const randomKey = tetrominoKeys[Math.floor(Math.random() * tetrominoKeys.length)];
    return {
        shape: TETROMINOS[randomKey],
        color: COLORS[randomKey],
        type: randomKey,
        x: Math.floor(cols / 2) - Math.floor(TETROMINOS[randomKey][0].length / 2),
        y: 0
    };
}

// 处理键盘事件
function handleTetrisKeydown(e) {
    if (isPaused || isGameOver) return;
    
    switch (e.keyCode) {
        case 37: // 左箭头
            movePiece(-1);
            break;
        case 39: // 右箭头
            movePiece(1);
            break;
        case 40: // 下箭头
            moveDown();
            break;
        case 32: // 空格键
            rotatePiece();
            break;
    }
}

// 移动方块
function movePiece(direction) {
    piece.x += direction;
    if (checkCollision()) {
        piece.x -= direction;
    }
    drawTetris();
}

// 向下移动方块
function moveDown() {
    piece.y += 1;
    if (checkCollision()) {
        piece.y -= 1;
        lockPiece();
        clearLines();
        spawnNewPiece();
        if (checkCollision()) {
            gameOver();
        }
    }
    drawTetris();
}

// 旋转方块
function rotatePiece() {
    const rotatedShape = rotateMatrix(piece.shape);
    const originalShape = piece.shape;
    piece.shape = rotatedShape;
    
    // 检查旋转后是否碰撞
    if (checkCollision()) {
        // 尝试墙踢
        if (piece.x < 0) {
            piece.x = 0;
        } else if (piece.x + piece.shape[0].length > cols) {
            piece.x = cols - piece.shape[0].length;
        }
        
        if (checkCollision()) {
            piece.shape = originalShape;
        }
    }
    
    drawTetris();
}

// 旋转矩阵
function rotateMatrix(matrix) {
    const N = matrix.length;
    const result = Array(N).fill().map(() => Array(N).fill(0));
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
            result[j][N - 1 - i] = matrix[i][j];
        }
    }
    return result;
}

// 检查碰撞
function checkCollision() {
    for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
            if (piece.shape[y][x]) {
                const boardX = piece.x + x;
                const boardY = piece.y + y;
                if (boardX < 0 || boardX >= cols || boardY >= rows || 
                    (boardY >= 0 && board[boardY][boardX])) {
                    return true;
                }
            }
        }
    }
    return false;
}

// 锁定方块到游戏板
function lockPiece() {
    for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
            if (piece.shape[y][x]) {
                const boardY = piece.y + y;
                const boardX = piece.x + x;
                if (boardY >= 0) {
                    board[boardY][boardX] = piece.color;
                }
            }
        }
    }
}

// 清除完整的行
function clearLines() {
    let linesCleared = 0;
    for (let y = rows - 1; y >= 0; y--) {
        if (board[y].every(cell => cell)) {
            // 移除完整的行
            board.splice(y, 1);
            // 在顶部添加新行
            board.unshift(Array(cols).fill(0));
            // 重新检查当前行
            y++;
            linesCleared++;
        }
    }
    
    if (linesCleared > 0) {
        // 计算分数
        const points = [0, 100, 300, 500, 800];
        score += points[linesCleared] * level;
        lines += linesCleared;
        
        // 更新等级
        level = Math.floor(lines / 10) + 1;
        
        // 更新显示
        document.getElementById('tetrisScore').textContent = score;
        document.getElementById('tetrisLevel').textContent = level;
    }
}

// 生成新方块
function spawnNewPiece() {
    piece = nextPiece;
    nextPiece = generatePiece();
    drawNextPiece();
}

// 游戏结束
function gameOver() {
    isGameOver = true;
    clearInterval(gameLoop);
    alert('游戏结束！你的分数是：' + score);
}

// 绘制游戏
function drawTetris() {
    // 清除画布
    tetrisCtx.clearRect(0, 0, tetrisCanvas.width, tetrisCanvas.height);
    
    // 绘制游戏板
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            if (board[y][x]) {
                tetrisCtx.fillStyle = board[y][x];
                tetrisCtx.fillRect(x * grid, y * grid, grid - 1, grid - 1);
            }
        }
    }
    
    // 绘制当前方块
    if (piece) {
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const boardX = piece.x + x;
                    const boardY = piece.y + y;
                    if (boardY >= 0) {
                        tetrisCtx.fillStyle = piece.color;
                        tetrisCtx.fillRect(boardX * grid, boardY * grid, grid - 1, grid - 1);
                    }
                }
            }
        }
    }
    
    // 绘制网格线
    tetrisCtx.strokeStyle = '#CCCCCC';
    tetrisCtx.lineWidth = 0.5;
    for (let x = 0; x <= cols; x++) {
        tetrisCtx.beginPath();
        tetrisCtx.moveTo(x * grid, 0);
        tetrisCtx.lineTo(x * grid, tetrisCanvas.height);
        tetrisCtx.stroke();
    }
    for (let y = 0; y <= rows; y++) {
        tetrisCtx.beginPath();
        tetrisCtx.moveTo(0, y * grid);
        tetrisCtx.lineTo(tetrisCanvas.width, y * grid);
        tetrisCtx.stroke();
    }
}

// 绘制下一个方块
function drawNextPiece() {
    // 清除画布
    nextPieceCtx.clearRect(0, 0, nextPieceCanvas.width, nextPieceCanvas.height);
    
    // 绘制下一个方块
    if (nextPiece) {
        const offsetX = (nextPieceCanvas.width - nextPiece.shape[0].length * 20) / 2;
        const offsetY = (nextPieceCanvas.height - nextPiece.shape.length * 20) / 2;
        for (let y = 0; y < nextPiece.shape.length; y++) {
            for (let x = 0; x < nextPiece.shape[y].length; x++) {
                if (nextPiece.shape[y][x]) {
                    nextPieceCtx.fillStyle = nextPiece.color;
                    nextPieceCtx.fillRect(offsetX + x * 20, offsetY + y * 20, 19, 19);
                }
            }
        }
    }
}

// 游戏主循环
function tetrisMain() {
    if (!isPaused && !isGameOver) {
        moveDown();
    }
}

// 开始游戏
function startTetris() {
    if (isGameOver) {
        initTetris();
    }
    
    if (!isPaused && !gameLoop) {
        const speed = 1000 - (level - 1) * 100;
        gameLoop = setInterval(tetrisMain, Math.max(100, speed));
    }
    
    isPaused = false;
}

// 暂停游戏
function pauseTetris() {
    isPaused = !isPaused;
    if (isPaused) {
        clearInterval(gameLoop);
        gameLoop = null;
    } else {
        const speed = 1000 - (level - 1) * 100;
        gameLoop = setInterval(tetrisMain, Math.max(100, speed));
    }
}

// 重新开始游戏
function resetTetris() {
    if (gameLoop) {
        clearInterval(gameLoop);
        gameLoop = null;
    }
    initTetris();
}

// 页面加载完成后初始化游戏
window.addEventListener('load', initTetris);