// 修改后的deleteClass方法，添加了详细的错误处理和日志记录
async deleteClass(classId, className) {
    if (!confirm(`确定要删除班级"${className}"吗？这将同时删除该班级下的所有花朵和花田！`)) return;
    
    try {
        const response = await fetch(`/api/classes/${classId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${this.token}`
            }
        });
        
        // 获取响应的JSON数据，无论成功失败都尝试解析
        let data;
        try {
            data = await response.json();
        } catch (jsonError) {
            console.error('解析响应失败:', jsonError);
            data = { message: '服务器返回格式错误' };
        }
        
        if (response.ok) {
            this.showNotification(`已删除班级"${className}"`);
            this.loadClasses();
            this.loadClassSelects();
            
            // 如果删除的是当前班级，清空选择
            if (this.currentClass == classId) {
                this.currentClass = null;
                this.currentRankingClass = null;
                document.getElementById('rankingsContent').style.display = 'none';
                document.getElementById('noClassSelected').style.display = 'block';
            }
        } else {
            // 显示具体错误信息
            const errorMessage = data.message || `删除班级失败: 状态码 ${response.status}`;
            console.error('删除班级失败:', errorMessage, data);
            alert(errorMessage);
        }
    } catch (error) {
        console.error('删除班级网络错误:', error);
        alert('删除班级失败，请检查网络连接: ' + error.message);
    }
}

// 使用说明：
// 1. 打开浏览器开发者工具 (F12)
// 2. 切换到控制台(Console)标签
// 3. 复制上面的整个函数代码
// 4. 在控制台粘贴并按回车
// 5. 然后尝试删除班级，现在应该能够看到具体的错误信息
