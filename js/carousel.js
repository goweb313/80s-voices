// 轮播图功能

// 初始化轮播图
function initCarousel() {
    const carousel = document.querySelector('.hero-carousel');
    if (!carousel) return;
    
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-control.prev');
    const nextBtn = carousel.querySelector('.carousel-control.next');
    const indicators = carousel.querySelectorAll('.indicator');
    let currentIndex = 0;
    let intervalId;
    
    // 显示当前幻灯片
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
        
        // 更新指示器状态
        if (indicators.length > 0) {
            indicators.forEach((indicator, i) => {
                indicator.classList.remove('active');
                if (i === index) {
                    indicator.classList.add('active');
                }
            });
        }
        
        currentIndex = index;
    }
    
    // 下一张幻灯片
    window.nextSlide = function() {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) {
            nextIndex = 0;
        }
        showSlide(nextIndex);
        stopAutoPlay();
        startAutoPlay();
    };
    
    // 上一张幻灯片
    window.prevSlide = function() {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) {
            prevIndex = slides.length - 1;
        }
        showSlide(prevIndex);
        stopAutoPlay();
        startAutoPlay();
    };
    
    // 开始自动播放
    function startAutoPlay() {
        intervalId = setInterval(() => {
            let nextIndex = currentIndex + 1;
            if (nextIndex >= slides.length) {
                nextIndex = 0;
            }
            showSlide(nextIndex);
        }, 5000);
    }
    
    // 停止自动播放
    function stopAutoPlay() {
        clearInterval(intervalId);
    }
    
    // 绑定事件
    if (nextBtn) {
        nextBtn.addEventListener('click', window.nextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', window.prevSlide);
    }
    
    // 绑定指示器点击事件
    if (indicators.length > 0) {
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function() {
                showSlide(index);
                stopAutoPlay();
                startAutoPlay();
            });
        });
    }
    
    // 鼠标悬停时停止自动播放
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
    
    // 初始化显示第一张幻灯片
    showSlide(0);
    
    // 开始自动播放
    startAutoPlay();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    initCarousel();
});