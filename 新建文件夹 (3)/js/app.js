document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('description-form');
    const loading = document.getElementById('loading');
    const resultPlaceholder = document.getElementById('result-placeholder');
    const successMessage = document.getElementById('success-message');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const productName = document.getElementById('product-name').value;
        const productKeywords = document.getElementById('product-keywords').value;
        const targetAudience = document.getElementById('target-audience').value;
        const language = document.getElementById('language').value;
        
        // 显示加载状态
        loading.style.display = 'block';
        resultPlaceholder.style.display = 'none';
        
        // 模拟API请求延迟
        setTimeout(function() {
            // 隐藏加载状态
            loading.style.display = 'none';
            
            // 显示成功消息
            successMessage.style.display = 'block';
            
            // 清空表单
            form.reset();
            
            // 这里可以添加支付跳转逻辑
            // window.location.href = "支付页面URL";
        }, 2000);
    });
});