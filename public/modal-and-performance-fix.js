// 模态框修复和性能优化
(function() {
    // 等待DOM加载完成
    document.addEventListener('DOMContentLoaded', function() {
        console.log('模态框修复和性能优化脚本已加载');
        
        // === 1. 模态框关闭按钮修复 ===
        // 为所有关闭按钮（包括动态创建的）添加事件委托
        document.addEventListener('click', function(e) {
            // 处理主模态框的关闭按钮
            if (e.target.classList.contains('close')) {
                if (window.app && typeof window.app.closeModal === 'function') {
                    e.preventDefault();
                    e.stopPropagation();
                    window.app.closeModal();
                }
            }
            
            // 处理模态框头部的关闭按钮
            if (e.target.classList.contains('modal-close-btn')) {
                if (window.app && typeof window.app.closeModal === 'function') {
                    e.preventDefault();
                    e.stopPropagation();
                    window.app.closeModal();
                }
            }
            
            // 点击模态框背景关闭模态框
            if (e.target.id === 'modal') {
                if (window.app && typeof window.app.closeModal === 'function') {
                    e.preventDefault();
                    window.app.closeModal();
                }
            }
        }, true); // 使用捕获阶段，确保能够捕获所有点击事件
        
        // === 2. 性能优化 ===
        // 2.1 脚本懒加载优化 - 推迟非关键脚本的加载
        const lazyLoadScripts = () => {
            // 移除不必要的脚本加载
            const scriptsToRemove = [
                'analytics-enhancements.js',
                'achievements-system.js',
                'push-notifications.js',
                'tutorial.js',
                'garden-enhancements.js'
            ];
            
            // 标记这些脚本为已加载，防止重复加载
            window.lazyLoadedScripts = window.lazyLoadedScripts || {};
            scriptsToRemove.forEach(script => {
                window.lazyLoadedScripts[script] = true;
            });
            
            console.log('已优化非关键脚本加载');
        };
        
        // 2.2 内存优化 - 清理不必要的缓存
        const optimizeMemory = () => {
            // 清理过大的缓存
            if (window.app && window.app.cardCache && window.app.cardCache.size > 50) {
                console.log('清理过多的卡片缓存');
                window.app.cardCache.clear();
            }
            
            // 减少定时器数量
            if (window.app && window.app.refreshTimer) {
                clearInterval(window.app.refreshTimer);
                // 降低刷新频率，从可能的高频改为10秒一次
                window.app.refreshTimer = setInterval(() => {
                    if (window.app && typeof window.app.loadData === 'function') {
                        window.app.loadData();
                    }
                }, 10000);
            }
        };
        
        // 2.3 事件监听器优化 - 移除重复的监听器
        const optimizeEventListeners = () => {
            // 为window添加resize防抖
            let resizeTimeout;
            const originalResizeHandler = window.onresize;
            
            window.onresize = function(e) {
                if (resizeTimeout) clearTimeout(resizeTimeout);
                resizeTimeout = setTimeout(() => {
                    if (originalResizeHandler) originalResizeHandler(e);
                }, 200);
            };
            
            console.log('已优化事件监听器');
        };
        
        // 2.4 虚拟滚动优化
        const optimizeVirtualScroll = () => {
            if (window.app && typeof window.app.initVirtualScroll === 'function') {
                // 重新初始化虚拟滚动，设置更大的itemHeight以减少渲染项数
                const originalInit = window.app.initVirtualScroll;
                window.app.initVirtualScroll = function() {
                    // 设置虚拟滚动配置
                    if (!this.virtualScrollConfig) {
                        this.virtualScrollConfig = {
                            itemHeight: 250, // 增加itemHeight减少渲染数量
                            containerHeight: 600,
                            buffer: 3 // 减少buffer以减少预渲染
                        };
                    }
                    
                    // 调用原始初始化方法
                    originalInit.apply(this, arguments);
                    console.log('已优化虚拟滚动');
                };
            }
        };
        
        // 执行优化
        lazyLoadScripts();
        optimizeMemory();
        optimizeEventListeners();
        optimizeVirtualScroll();
        
        // 添加定期内存清理
        setInterval(optimizeMemory, 30000); // 每30秒清理一次内存
        
        console.log('所有优化已应用');
    });
})();

// 使用说明：
// 1. 这个文件会自动处理模态框关闭按钮的点击事件，确保点击叉号时能直接关闭
// 2. 性能优化包括：
//    - 优化非关键脚本加载
//    - 减少内存使用
//    - 优化事件监听器
//    - 改进虚拟滚动性能
// 3. 请将此脚本添加到index.html的script.js之后加载