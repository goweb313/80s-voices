// 网站基础功能

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 初始化标签页切换
    initTabs();
    
    // 初始化导航菜单
    initNavigation();
    
    // 初始化字符计数
    initCharCount();
    
    // 初始化按钮动画
    initButtonAnimations();
});

// 初始化标签页切换
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.dataset.tab;
            const tabContent = document.getElementById(`${tab}-tab`);
            
            // 移除所有标签页的活跃状态
            this.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.parentElement.parentElement.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // 添加当前标签页的活跃状态
            this.classList.add('active');
            tabContent.classList.add('active');
        });
    });
    
    // 初始化互动记录标签页切换
    const interactionTabBtns = document.querySelectorAll('.interaction-tab-btn');
    
    interactionTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const interaction = this.dataset.interaction;
            const interactionContent = document.getElementById(`${interaction}-content`);
            
            // 移除所有互动记录标签页的活跃状态
            this.parentElement.querySelectorAll('.interaction-tab-btn').forEach(b => b.classList.remove('active'));
            this.parentElement.parentElement.querySelectorAll('.interaction-content').forEach(c => c.classList.remove('active'));
            
            // 添加当前互动记录标签页的活跃状态
            this.classList.add('active');
            interactionContent.classList.add('active');
        });
    });
}

// 初始化导航菜单
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 移除所有导航链接的活跃状态
            navLinks.forEach(l => l.classList.remove('active'));
            
            // 添加当前导航链接的活跃状态
            this.classList.add('active');
        });
    });
}

// 初始化字符计数
function initCharCount() {
    const textInputs = document.querySelectorAll('input[maxlength], textarea[maxlength]');
    
    textInputs.forEach(input => {
        const charCount = input.parentElement.querySelector('.char-count');
        if (charCount) {
            // 初始化计数
            updateCharCount(input, charCount);
            
            // 监听输入事件
            input.addEventListener('input', function() {
                updateCharCount(this, charCount);
            });
        }
    });
}

// 更新字符计数
function updateCharCount(input, charCountElement) {
    const current = input.value.length;
    const max = input.maxLength;
    charCountElement.textContent = `${current}/${max}`;
    
    // 根据字符数变化颜色
    if (current >= max) {
        charCountElement.style.color = '#ff6b6b';
    } else if (current >= max * 0.8) {
        charCountElement.style.color = '#ffd700';
    } else {
        charCountElement.style.color = '#999';
    }
}

// 初始化按钮动画
function initButtonAnimations() {
    const buttons = document.querySelectorAll('.btn, .action-btn, .category-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// 显示设置面板
function showSettings() {
    alert('设置功能开发中...');
}

// 游客模式提示
function showVisitorAlert() {
    alert('请先登录以使用此功能');
    window.location.href = 'login.html';
}

// 跳转到登录页面
function goToLogin() {
    window.location.href = 'login.html';
}

// 跳转到注册页面
function goToRegister() {
    window.location.href = 'login.html#register';
}

// 检查登录状态
function checkLoginStatus() {
    // 模拟登录状态检查
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    return isLoggedIn;
}

// 设置登录状态
function setLoginStatus(status) {
    localStorage.setItem('isLoggedIn', status.toString());
}

// 登出
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userInfo');
    window.location.href = 'login.html';
}

// 获取用户信息
function getUserInfo() {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
}

// 设置用户信息
function setUserInfo(userInfo) {
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
}

// 加载用户信息到页面
function loadUserInfo() {
    const userInfo = getUserInfo();
    if (userInfo) {
        // 更新导航栏用户信息
        const userAvatar = document.getElementById('user-avatar');
        const userName = document.getElementById('user-name');
        const userProfile = document.getElementById('user-profile');
        
        if (userAvatar) {
            userAvatar.textContent = userInfo.username.charAt(0);
        }
        
        if (userName) {
            userName.textContent = userInfo.username;
        }
        
        if (userProfile) {
            userProfile.href = 'profile.html';
        }
        
        // 更新其他头像
        const avatars = document.querySelectorAll('.avatar');
        avatars.forEach(avatar => {
            if (avatar.textContent === '游客') {
                avatar.textContent = userInfo.username.charAt(0);
            }
        });
        
        // 更新用户信息
        const userDetails = document.querySelectorAll('.user-details h2, .user-details h4');
        userDetails.forEach(element => {
            if (element.textContent === '游客用户') {
                element.textContent = userInfo.username;
            }
        });
    } else {
        // 未登录状态
        const userAvatar = document.getElementById('user-avatar');
        const userName = document.getElementById('user-name');
        const userProfile = document.getElementById('user-profile');
        
        if (userAvatar) {
            userAvatar.textContent = '登';
        }
        
        if (userName) {
            userName.textContent = '登录';
        }
        
        if (userProfile) {
            userProfile.href = 'login.html';
            userProfile.onclick = function(e) {
                e.preventDefault();
                window.location.href = 'login.html';
            };
        }
    }
}

// 初始化页面滚动动画
function initScrollAnimations() {
    const elements = document.querySelectorAll('.content-card, .leaderboard-item, .notification-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
}

// 初始化分享功能
function initShare() {
    const shareBtns = document.querySelectorAll('.share-btn');
    
    shareBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!checkLoginStatus()) {
                showVisitorAlert();
                return;
            }
            
            const postId = this.closest('.content-card') ? this.closest('.content-card').dataset.id : '1';
            showShareOptions(postId);
        });
    });
}

// 显示分享选项
function showShareOptions(postId) {
    const shareOptions = document.createElement('div');
    shareOptions.className = 'share-options';
    shareOptions.innerHTML = `
        <div class="share-option" onclick="shareToWechat(${postId})">
            <span class="icon">💬</span>
            <span>微信好友</span>
        </div>
        <div class="share-option" onclick="shareToWechatMoments(${postId})">
            <span class="icon">📱</span>
            <span>微信朋友圈</span>
        </div>
        <div class="share-option" onclick="shareToQQ(${postId})">
            <span class="icon">🐧</span>
            <span>QQ好友</span>
        </div>
        <div class="share-option" onclick="shareToQQZone(${postId})">
            <span class="icon">🌟</span>
            <span>QQ空间</span>
        </div>
    `;
    
    // 添加到页面
    document.body.appendChild(shareOptions);
    
    // 点击其他地方关闭
    setTimeout(() => {
        document.addEventListener('click', function closeShareOptions(e) {
            if (!shareOptions.contains(e.target)) {
                shareOptions.remove();
                document.removeEventListener('click', closeShareOptions);
            }
        });
    }, 100);
}

// 分享到微信
function shareToWechat(postId) {
    alert('微信分享功能开发中');
    console.log('分享到微信:', postId);
}

// 分享到微信朋友圈
function shareToWechatMoments(postId) {
    alert('微信朋友圈分享功能开发中');
    console.log('分享到微信朋友圈:', postId);
}

// 分享到QQ
function shareToQQ(postId) {
    alert('QQ分享功能开发中');
    console.log('分享到QQ:', postId);
}

// 分享到QQ空间
function shareToQQZone(postId) {
    alert('QQ空间分享功能开发中');
    console.log('分享到QQ空间:', postId);
}

// 初始化点赞功能
function initLikeButtons() {
    const likeBtns = document.querySelectorAll('.like-btn');
    
    likeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!checkLoginStatus()) {
                showVisitorAlert();
                return;
            }
            
            const isLiked = this.classList.contains('active');
            const likeCount = this.querySelector('span:last-child');
            let count = parseInt(likeCount.textContent);
            
            if (isLiked) {
                this.classList.remove('active');
                likeCount.textContent = count - 1;
            } else {
                this.classList.add('active');
                likeCount.textContent = count + 1;
            }
        });
    });
}

// 初始化评论功能
function initCommentButtons() {
    const commentBtns = document.querySelectorAll('.comment-btn');
    
    commentBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!checkLoginStatus()) {
                showVisitorAlert();
                return;
            }
            
            // 跳转到评论页面或显示评论框
            const postId = this.closest('.content-card') ? this.closest('.content-card').dataset.id : '1';
            alert('评论功能开发中');
            console.log('评论:', postId);
        });
    });
}

// 初始化加载更多按钮
function initLoadMore() {
    const loadMoreBtns = document.querySelectorAll('.load-btn');
    
    loadMoreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.innerHTML = '<span class="loading"></span> 加载中...';
            
            // 模拟加载延迟
            setTimeout(() => {
                this.innerHTML = '加载更多';
                alert('加载更多功能开发中');
            }, 1000);
        });
    });
}

// 初始化搜索功能
function initSearch() {
    const searchInput = document.querySelector('#search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value.trim();
                if (searchTerm) {
                    alert(`搜索功能开发中，搜索关键词: ${searchTerm}`);
                }
            }
        });
    }
}

// 初始化页面滚动到顶部按钮
function initScrollToTop() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
    `;
    
    document.body.appendChild(scrollTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// 初始化按钮动画
function initButtonAnimations() {
    const buttons = document.querySelectorAll('.btn, .action-btn, .category-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// 初始化页面标题动画
function initTitleAnimation() {
    const title = document.querySelector('title');
    if (title) {
        const originalTitle = title.textContent;
        let isFocused = true;
        
        window.addEventListener('blur', function() {
            if (isFocused) {
                title.textContent = '💭 八零心声 - 等你回来';
                isFocused = false;
            }
        });
        
        window.addEventListener('focus', function() {
            if (!isFocused) {
                title.textContent = originalTitle;
                isFocused = true;
            }
        });
    }
}

// 轮播图点击事件
function carouselClick() {
    // 检查用户是否登录
    const isLoggedIn = checkLoginStatus();
    if (isLoggedIn) {
        // 登录用户跳转到发布心声页面
        window.location.href = 'post.html';
    }
    // 未登录用户不做任何操作
}

// 模拟API请求
function mockAPIRequest(endpoint, data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                success: true,
                data: data,
                message: '请求成功'
            });
        }, 1000);
    });
}

// 显示提示消息
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 6px;
        color: white;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    // 设置不同类型的背景色
    switch (type) {
        case 'success':
            toast.style.background = '#4CAF50';
            break;
        case 'error':
            toast.style.background = '#ff6b6b';
            break;
        case 'warning':
            toast.style.background = '#ff9800';
            break;
        default:
            toast.style.background = '#2196F3';
    }
    
    document.body.appendChild(toast);
    
    // 显示Toast
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // 隐藏Toast
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// 初始化所有功能
function initAll() {
    initTabs();
    initNavigation();
    initCharCount();
    initButtonAnimations();
    initScrollAnimations();
    initLikeButtons();
    initCommentButtons();
    initLoadMore();
    initSearch();
    initScrollToTop();
    initTitleAnimation();
    loadUserInfo();
}

// 页面加载完成后初始化所有功能
window.addEventListener('DOMContentLoaded', initAll);