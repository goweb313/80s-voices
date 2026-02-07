// 背景动态效果

// 初始化背景效果
function initBackgroundEffects() {
    // 创建背景渐变动画
    createGradientAnimation();
    
    // 创建粒子效果
    createParticles();
    
    // 创建光束效果
    createLightBeams();
}

// 创建背景渐变动画
function createGradientAnimation() {
    const body = document.body;
    let hue = 0;
    
    setInterval(() => {
        hue = (hue + 0.5) % 360;
        body.style.background = `linear-gradient(135deg, 
            hsl(${hue}, 70%, 85%), 
            hsl(${(hue + 60) % 360}, 70%, 80%), 
            hsl(${(hue + 120) % 360}, 70%, 85%)
        )`;
    }, 100);
}

// 创建粒子效果
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(particlesContainer);
    
    // 创建粒子
    for (let i = 0; i < 50; i++) {
        createParticle(particlesContainer);
    }
}

// 创建单个粒子
function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // 随机属性
    const size = Math.random() * 5 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const speed = Math.random() * 2 + 1;
    const delay = Math.random() * 10;
    const duration = Math.random() * 20 + 10;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 107, 107, 0.6);
        border-radius: 50%;
        left: ${x}%;
        top: ${y}%;
        animation: float ${duration}s ease-in-out ${delay}s infinite;
        box-shadow: 0 0 10px rgba(255, 107, 107, 0.8);
    `;
    
    container.appendChild(particle);
}

// 创建光束效果
function createLightBeams() {
    const beamsContainer = document.createElement('div');
    beamsContainer.className = 'beams-container';
    beamsContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -2;
        overflow: hidden;
    `;
    
    document.body.appendChild(beamsContainer);
    
    // 创建光束
    for (let i = 0; i < 3; i++) {
        createLightBeam(beamsContainer, i);
    }
}

// 创建单个光束
function createLightBeam(container, index) {
    const beam = document.createElement('div');
    beam.className = 'light-beam';
    
    // 随机属性
    const width = Math.random() * 100 + 50;
    const height = 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const angle = Math.random() * 360;
    const delay = Math.random() * 5;
    const duration = Math.random() * 15 + 10;
    
    beam.style.cssText = `
        position: absolute;
        width: ${width}px;
        height: ${height}px;
        background: linear-gradient(90deg, 
            transparent, 
            rgba(255, 107, 107, 0.8), 
            transparent
        );
        left: ${x}%;
        top: ${y}%;
        transform: rotate(${angle}deg);
        animation: beam ${duration}s ease-in-out ${delay}s infinite;
        box-shadow: 0 0 20px rgba(255, 107, 107, 0.6);
    `;
    
    container.appendChild(beam);
}

// 添加动画关键帧
function addAnimationKeyframes() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0.6;
            }
            25% {
                transform: translateY(-20px) translateX(10px);
                opacity: 1;
            }
            50% {
                transform: translateY(0) translateX(20px);
                opacity: 0.8;
            }
            75% {
                transform: translateY(20px) translateX(10px);
                opacity: 0.4;
            }
        }
        
        @keyframes beam {
            0%, 100% {
                transform: rotate(0deg) scale(0);
                opacity: 0;
                left: -50%;
                top: ${Math.random() * 100}%;
            }
            50% {
                transform: rotate(180deg) scale(1);
                opacity: 0.8;
                left: 150%;
                top: ${Math.random() * 100}%;
            }
        }
    `;
    document.head.appendChild(style);
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    addAnimationKeyframes();
    initBackgroundEffects();
});