// 记忆翻牌游戏逻辑

let memoryGame;
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let totalPairs = 0;
let moves = 0;
let time = 0;
let gameTimer;
let isPlaying = false;
let difficulty = 'medium'; // 默认难度
let symbols = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍓', '🍑', '🥭', '🍍', '🥝', '🍐', '🍏', '🍊', '🍋', '🥥', '🥑'];

// 初始化游戏
function initMemory() {
    memoryGame = document.getElementById('memoryGame');
    resetGameState();
    createCards();
    shuffleCards();
    renderCards();
}

// 重置游戏状态
function resetGameState() {
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    time = 0;
    isPlaying = false;
    
    if (gameTimer) {
        clearInterval(gameTimer);
        gameTimer = null;
    }
    
    document.getElementById('memoryMoves').textContent = moves;
    document.getElementById('memoryTime').textContent = time;
}

// 根据难度设置游戏
function setDifficulty() {
    switch (difficulty) {
        case 'easy':
            totalPairs = 4;
            break;
        case 'medium':
            totalPairs = 8;
            break;
        case 'hard':
            totalPairs = 12;
            break;
    }
}

// 创建卡片
function createCards() {
    setDifficulty();
    
    // 随机选择符号
    const selectedSymbols = symbols.slice(0, totalPairs);
    
    // 创建配对卡片
    selectedSymbols.forEach(symbol => {
        // 创建两张相同的卡片
        cards.push({ symbol: symbol, matched: false });
        cards.push({ symbol: symbol, matched: false });
    });
}

// 打乱卡片顺序
function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
}

// 渲染卡片
function renderCards() {
    memoryGame.innerHTML = '';
    
    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'memory-card';
        cardElement.dataset.index = index;
        cardElement.innerHTML = `
            <div class="memory-card-inner">
                <div class="memory-card-front">?</div>
                <div class="memory-card-back">${card.symbol}</div>
            </div>
        `;
        
        // 添加点击事件
        cardElement.addEventListener('click', () => flipCard(index));
        // 添加触摸事件（移动端）
        cardElement.addEventListener('touchstart', () => flipCard(index), false);
        memoryGame.appendChild(cardElement);
    });
}

// 翻转卡片
function flipCard(index) {
    if (!isPlaying) return;
    
    const cardElement = memoryGame.children[index];
    const card = cards[index];
    
    // 检查卡片是否已经翻转或匹配
    if (cardElement.classList.contains('flipped') || card.matched) {
        return;
    }
    
    // 检查是否已经翻转了两张卡片
    if (flippedCards.length >= 2) {
        return;
    }
    
    // 翻转卡片
    cardElement.classList.add('flipped');
    flippedCards.push({ index, card });
    
    // 检查是否翻转了两张卡片
    if (flippedCards.length === 2) {
        moves++;
        document.getElementById('memoryMoves').textContent = moves;
        
        // 检查是否匹配
        setTimeout(checkMatch, 1000);
    }
}

// 检查卡片是否匹配
function checkMatch() {
    const [firstCard, secondCard] = flippedCards;
    
    if (firstCard.card.symbol === secondCard.card.symbol) {
        // 匹配成功
        cards[firstCard.index].matched = true;
        cards[secondCard.index].matched = true;
        matchedPairs++;
        
        // 检查游戏是否结束
        if (matchedPairs === totalPairs) {
            gameOver();
        }
    } else {
        // 匹配失败，翻回卡片
        const firstCardElement = memoryGame.children[firstCard.index];
        const secondCardElement = memoryGame.children[secondCard.index];
        
        firstCardElement.classList.remove('flipped');
        secondCardElement.classList.remove('flipped');
    }
    
    // 清空翻转卡片数组
    flippedCards = [];
}

// 游戏结束
function gameOver() {
    isPlaying = false;
    clearInterval(gameTimer);
    
    alert(`游戏完成！\n步数：${moves}\n时间：${time}秒`);
}

// 开始游戏
function startMemory() {
    if (!isPlaying) {
        isPlaying = true;
        gameTimer = setInterval(() => {
            time++;
            document.getElementById('memoryTime').textContent = time;
        }, 1000);
    }
}

// 重新开始游戏
function resetMemory() {
    resetGameState();
    createCards();
    shuffleCards();
    renderCards();
}

// 改变难度
function changeDifficulty(newDifficulty) {
    difficulty = newDifficulty;
    resetMemory();
}

// 页面加载完成后初始化游戏
window.addEventListener('load', initMemory);