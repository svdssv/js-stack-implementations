/**
 * 使用函数闭包实现堆栈
 * 闭包可以创建私有变量，保护内部数据不被外部直接访问
 */
function createStack() {
    // 私有变量，存储堆栈数据
    let items = [];
    
    // 返回包含堆栈操作方法的对象
    return {
        // 入栈操作
        push: function(element) {
            items.push(element);
            return this; // 支持链式调用
        },
        
        // 出栈操作
        pop: function() {
            if (items.length === 0) {
                throw new Error('Stack is empty');
            }
            return items.pop();
        },
        
        // 查看栈顶元素
        peek: function() {
            if (items.length === 0) {
                throw new Error('Stack is empty');
            }
            return items[items.length - 1];
        },
        
        // 检查堆栈是否为空
        isEmpty: function() {
            return items.length === 0;
        },
        
        // 获取堆栈大小
        size: function() {
            return items.length;
        },
        
        // 清空堆栈
        clear: function() {
            items = [];
            return this;
        },
        
        // 转换为数组（用于调试）
        toArray: function() {
            return [...items]; // 返回副本，防止外部修改
        },
        
        // 转换为字符串
        toString: function() {
            return `Stack[${items.join(', ')}]`;
        }
    };
}

// 导出函数（如果在Node.js环境中）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = createStack;
}