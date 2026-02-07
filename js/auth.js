// 登录认证功能

// 手机号登录
function loginWithPhone() {
    const phone = document.getElementById('login-phone').value;
    const code = document.getElementById('login-phone-code').value;
    
    if (!phone) {
        alert('请输入手机号');
        return;
    }
    
    if (!code) {
        alert('请输入验证码');
        return;
    }
    
    // 模拟登录请求
    showLoading('登录中...');
    
    setTimeout(() => {
        hideLoading();
        setLoginStatus(true);
        setUserInfo({
            username: '用户' + phone.slice(-4),
            phone: phone,
            avatar: phone.slice(-2)
        });
        showToast('登录成功', 'success');
        window.location.href = 'index.html';
    }, 1000);
}

// 邮箱登录
function loginWithEmail() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-email-password').value;
    
    if (!email) {
        alert('请输入邮箱');
        return;
    }
    
    if (!password) {
        alert('请输入密码');
        return;
    }
    
    // 模拟登录请求
    showLoading('登录中...');
    
    setTimeout(() => {
        hideLoading();
        setLoginStatus(true);
        setUserInfo({
            username: email.split('@')[0],
            email: email,
            avatar: email.charAt(0)
        });
        showToast('登录成功', 'success');
        window.location.href = 'index.html';
    }, 1000);
}

// 手机号注册
function registerWithPhone() {
    const phone = document.getElementById('register-phone').value;
    const code = document.getElementById('register-code').value;
    const password = document.getElementById('register-password').value;
    
    if (!phone) {
        alert('请输入手机号');
        return;
    }
    
    if (!code) {
        alert('请输入验证码');
        return;
    }
    
    if (!password) {
        alert('请设置密码');
        return;
    }
    
    // 模拟注册请求
    showLoading('注册中...');
    
    setTimeout(() => {
        hideLoading();
        setLoginStatus(true);
        setUserInfo({
            username: '用户' + phone.slice(-4),
            phone: phone,
            avatar: phone.slice(-2)
        });
        showToast('注册成功', 'success');
        window.location.href = 'index.html';
    }, 1000);
}

// 微信注册
function registerWithWechat() {
    showQRCodeRegister('wechat');
}

// QQ注册
function registerWithQQ() {
    showQRCodeRegister('qq');
}

// 显示二维码注册
function showQRCodeRegister(type) {
    const qrCodeContainer = document.createElement('div');
    qrCodeContainer.className = 'qrcode-container';
    
    let title, icon, color;
    if (type === 'wechat') {
        title = '微信扫码注册';
        icon = '💬';
        color = '#07C160';
    } else if (type === 'qq') {
        title = 'QQ扫码注册';
        icon = '🐧';
        color = '#12B7F5';
    }
    
    qrCodeContainer.innerHTML = `
        <div class="qrcode-content">
            <h3>${icon} ${title}</h3>
            <div class="qrcode-image" style="background-color: #f9f9f9; padding: 20px; border-radius: 10px; text-align: center;">
                <div style="width: 200px; height: 200px; background-color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto; border: 1px solid #ddd;">
                    <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=QR%20code%20for%20${type}%20registration&image_size=square" alt="${title}二维码" style="width: 180px; height: 180px;">
                </div>
            </div>
            <p class="qrcode-tip">请使用${type === 'wechat' ? '微信' : 'QQ'}扫码注册</p>
            <div class="qrcode-actions">
                <button class="btn cancel-btn" onclick="this.parentElement.parentElement.parentElement.remove()">取消</button>
                <button class="btn confirm-btn" onclick="simulateQRCodeRegister('${type}')">已扫码</button>
            </div>
        </div>
    `;
    
    qrCodeContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const qrcodeContent = qrCodeContainer.querySelector('.qrcode-content');
    qrcodeContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 15px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        max-width: 300px;
        width: 90%;
    `;
    
    const qrcodeTip = qrCodeContainer.querySelector('.qrcode-tip');
    qrcodeTip.style.cssText = `
        margin: 15px 0;
        color: #666;
        font-size: 0.9rem;
    `;
    
    const qrcodeActions = qrCodeContainer.querySelector('.qrcode-actions');
    qrcodeActions.style.cssText = `
        display: flex;
        gap: 10px;
        margin-top: 20px;
    `;
    
    const cancelBtn = qrCodeContainer.querySelector('.cancel-btn');
    cancelBtn.style.cssText = `
        flex: 1;
        background: #f0f0f0;
        color: #333;
        border: none;
        padding: 10px;
        border-radius: 6px;
        cursor: pointer;
    `;
    
    const confirmBtn = qrCodeContainer.querySelector('.confirm-btn');
    confirmBtn.style.cssText = `
        flex: 1;
        background: ${color};
        color: white;
        border: none;
        padding: 10px;
        border-radius: 6px;
        cursor: pointer;
    `;
    
    document.body.appendChild(qrCodeContainer);
    document.body.style.overflow = 'hidden';
}

// 模拟二维码注册
function simulateQRCodeRegister(type) {
    showLoading(`${type === 'wechat' ? '微信' : 'QQ'}注册中...`);
    
    setTimeout(() => {
        hideLoading();
        setLoginStatus(true);
        setUserInfo({
            username: type === 'wechat' ? '微信用户' : 'QQ用户',
            [type]: type + '_user',
            avatar: type === 'wechat' ? '微' : 'Q'
        });
        showToast('注册成功', 'success');
        window.location.href = 'index.html';
    }, 1500);
}

// 显示二维码登录
function showQRCodeLogin(type) {
    const qrCodeContainer = document.createElement('div');
    qrCodeContainer.className = 'qrcode-container';
    
    let title, icon, color;
    if (type === 'wechat') {
        title = '微信扫码登录';
        icon = '💬';
        color = '#07C160';
    } else if (type === 'qq') {
        title = 'QQ扫码登录';
        icon = '🐧';
        color = '#12B7F5';
    }
    
    qrCodeContainer.innerHTML = `
        <div class="qrcode-content">
            <h3>${icon} ${title}</h3>
            <div class="qrcode-image" style="background-color: #f9f9f9; padding: 20px; border-radius: 10px; text-align: center;">
                <div style="width: 200px; height: 200px; background-color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto; border: 1px solid #ddd;">
                    <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=QR%20code%20for%20${type}%20login&image_size=square" alt="${title}二维码" style="width: 180px; height: 180px;">
                </div>
            </div>
            <p class="qrcode-tip">请使用${type === 'wechat' ? '微信' : 'QQ'}扫码登录</p>
            <div class="qrcode-actions">
                <button class="btn cancel-btn" onclick="this.parentElement.parentElement.parentElement.remove()">取消</button>
                <button class="btn confirm-btn" onclick="simulateQRCodeLogin('${type}')">已扫码</button>
            </div>
        </div>
    `;
    
    qrCodeContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const qrcodeContent = qrCodeContainer.querySelector('.qrcode-content');
    qrcodeContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 15px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        max-width: 300px;
        width: 90%;
    `;
    
    const qrcodeTip = qrCodeContainer.querySelector('.qrcode-tip');
    qrcodeTip.style.cssText = `
        margin: 15px 0;
        color: #666;
        font-size: 0.9rem;
    `;
    
    const qrcodeActions = qrCodeContainer.querySelector('.qrcode-actions');
    qrcodeActions.style.cssText = `
        display: flex;
        gap: 10px;
        margin-top: 20px;
    `;
    
    const cancelBtn = qrCodeContainer.querySelector('.cancel-btn');
    cancelBtn.style.cssText = `
        flex: 1;
        background: #f0f0f0;
        color: #333;
        border: none;
        padding: 10px;
        border-radius: 6px;
        cursor: pointer;
    `;
    
    const confirmBtn = qrCodeContainer.querySelector('.confirm-btn');
    confirmBtn.style.cssText = `
        flex: 1;
        background: ${color};
        color: white;
        border: none;
        padding: 10px;
        border-radius: 6px;
        cursor: pointer;
    `;
    
    document.body.appendChild(qrCodeContainer);
    document.body.style.overflow = 'hidden';
}

// 模拟二维码登录
function simulateQRCodeLogin(type) {
    showLoading(`${type === 'wechat' ? '微信' : 'QQ'}登录中...`);
    
    setTimeout(() => {
        hideLoading();
        setLoginStatus(true);
        setUserInfo({
            username: type === 'wechat' ? '微信用户' : 'QQ用户',
            [type]: type + '_user',
            avatar: type === 'wechat' ? '微' : 'Q'
        });
        showToast('登录成功', 'success');
        window.location.href = 'index.html';
    }, 1500);
}

// 微信登录
function loginWithWechat() {
    showQRCodeLogin('wechat');
}

// QQ登录
function loginWithQQ() {
    showQRCodeLogin('qq');
}

// 游客模式进入
function enterAsVisitor() {
    setLoginStatus(false);
    window.location.href = 'index.html';
}

// 显示注册表单
function showRegisterForm() {
    alert('注册功能开发中，请使用游客模式进入');
}

// 获取验证码
function getVerificationCode() {
    const phone = document.getElementById('phone').value;
    
    if (!phone) {
        alert('请输入手机号');
        return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        alert('请输入正确的手机号');
        return;
    }
    
    const codeBtn = document.querySelector('.code-btn');
    let countdown = 60;
    
    codeBtn.disabled = true;
    codeBtn.textContent = `${countdown}秒后重新获取`;
    
    const timer = setInterval(() => {
        countdown--;
        codeBtn.textContent = `${countdown}秒后重新获取`;
        
        if (countdown <= 0) {
            clearInterval(timer);
            codeBtn.disabled = false;
            codeBtn.textContent = '获取验证码';
        }
    }, 1000);
    
    // 模拟发送验证码
    alert('验证码已发送到您的手机，验证码：123456');
}

// 显示加载中
function showLoading(message) {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-content">
            <span class="loading"></span>
            <p>${message || '加载中...'}</p>
        </div>
    `;
    loading.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const loadingContent = loading.querySelector('.loading-content');
    loadingContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 10px;
        text-align: center;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(loading);
    document.body.style.overflow = 'hidden';
}

// 隐藏加载中
function hideLoading() {
    const loading = document.querySelector('.loading-overlay');
    if (loading) {
        loading.remove();
        document.body.style.overflow = '';
    }
}

// 验证邮箱格式
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// 验证手机号格式
function validatePhone(phone) {
    const re = /^1[3-9]\d{9}$/;
    return re.test(phone);
}

// 初始化登录页面
function initLoginPage() {
    // 初始化获取验证码按钮
    const codeBtns = document.querySelectorAll('.code-btn');
    codeBtns.forEach(btn => {
        btn.addEventListener('click', getVerificationCode);
    });
    
    // 初始化标签页切换
    const tabBtns = document.querySelectorAll('.form-tabs .tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.dataset.tab;
            const tabContent = document.getElementById(`${tab}-tab`);
            
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            tabContent.classList.add('active');
        });
    });
    
    // 处理URL哈希，自动切换到注册标签页
    if (window.location.hash === '#register') {
        // 切换到手机号注册标签页
        const registerPhoneTab = document.querySelector('.form-tabs .tab-btn[data-tab="register-phone"]');
        if (registerPhoneTab) {
            registerPhoneTab.click();
        }
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('login.html')) {
        initLoginPage();
    }
});