// 内容发布功能

// 处理图片上传
function handleImageUpload(event) {
    const files = event.target.files;
    const previewContainer = document.getElementById('preview-container');
    
    // 检查文件数量
    if (files.length > 3) {
        alert('最多只能上传3张图片');
        return;
    }
    
    // 检查现有预览数量
    const existingPreviews = previewContainer.querySelectorAll('.preview-item').length;
    if (existingPreviews + files.length > 3) {
        alert('最多只能上传3张图片');
        return;
    }
    
    // 处理每个文件
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // 检查文件类型
        if (!file.type.startsWith('image/')) {
            alert('请上传图片文件');
            continue;
        }
        
        // 检查文件大小
        if (file.size > 5 * 1024 * 1024) {
            alert('图片大小不能超过5MB');
            continue;
        }
        
        // 创建预览
        const previewItem = document.createElement('div');
        previewItem.className = 'preview-item';
        
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.alt = '预览图片';
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        removeBtn.innerHTML = '×';
        removeBtn.onclick = function() {
            previewItem.remove();
            URL.revokeObjectURL(img.src);
        };
        
        previewItem.appendChild(img);
        previewItem.appendChild(removeBtn);
        previewContainer.appendChild(previewItem);
    }
}

// 提交发布
function submitPost() {
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;
    const category = document.getElementById('post-category').value;
    const previewItems = document.querySelectorAll('.preview-item');
    
    if (!title) {
        alert('请输入标题');
        return;
    }
    
    if (!content) {
        alert('请输入内容');
        return;
    }
    
    if (!checkLoginStatus()) {
        showVisitorAlert();
        return;
    }
    
    // 模拟发布请求
    showLoading('发布中...');
    
    setTimeout(() => {
        hideLoading();
        showToast('发布成功', 'success');
        
        // 清空表单
        document.getElementById('post-title').value = '';
        document.getElementById('post-content').value = '';
        document.getElementById('post-category').value = 'memory';
        document.getElementById('preview-container').innerHTML = '';
        
        // 更新字符计数
        document.querySelectorAll('.char-count').forEach(count => {
            count.textContent = '0/50';
            count.style.color = '#999';
        });
        
        // 跳转到首页
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }, 1500);
}

// 初始化发布页面
function initPostPage() {
    // 初始化标题字符计数
    const titleInput = document.getElementById('post-title');
    if (titleInput) {
        titleInput.addEventListener('input', function() {
            const charCount = this.parentElement.querySelector('.char-count');
            const current = this.value.length;
            const max = this.maxLength;
            charCount.textContent = `${current}/${max}`;
            
            if (current >= max) {
                charCount.style.color = '#ff6b6b';
            } else if (current >= max * 0.8) {
                charCount.style.color = '#ffd700';
            } else {
                charCount.style.color = '#999';
            }
        });
    }
    
    // 初始化内容字符计数
    const contentInput = document.getElementById('post-content');
    if (contentInput) {
        contentInput.addEventListener('input', function() {
            const charCount = this.parentElement.querySelector('.char-count');
            const current = this.value.length;
            const max = this.maxLength;
            charCount.textContent = `${current}/${max}`;
            
            if (current >= max) {
                charCount.style.color = '#ff6b6b';
            } else if (current >= max * 0.8) {
                charCount.style.color = '#ffd700';
            } else {
                charCount.style.color = '#999';
            }
        });
    }
    
    // 初始化图片上传
    const imageUpload = document.getElementById('image-upload');
    if (imageUpload) {
        imageUpload.addEventListener('change', handleImageUpload);
    }
    
    // 初始化拖拽上传
    const uploadArea = document.querySelector('.upload-area');
    if (uploadArea) {
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#ff6b6b';
            this.style.backgroundColor = 'rgba(255,107,107,0.05)';
        });
        
        uploadArea.addEventListener('dragleave', function() {
            this.style.borderColor = '#ddd';
            this.style.backgroundColor = 'transparent';
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '#ddd';
            this.style.backgroundColor = 'transparent';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                // 创建临时input元素处理文件
                const tempInput = document.createElement('input');
                tempInput.type = 'file';
                tempInput.multiple = true;
                tempInput.accept = 'image/*';
                tempInput.files = files;
                
                // 触发文件上传处理
                const event = new Event('change');
                tempInput.dispatchEvent(event);
                handleImageUpload({ target: tempInput });
            }
        });
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('post.html')) {
        initPostPage();
    }
});