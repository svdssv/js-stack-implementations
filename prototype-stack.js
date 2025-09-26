/**
 * 使用原型(prototype)实现堆栈
 * 通过构造函数和原型链来实现面向对象的堆栈
 */

// 构造函数
function Stack() {
    this.items = [];
}

// 在原型上定义方法，所有实例共享这些方法
Stack.prototype.push = function(element) {
    this.items.push(element);
    return this; // 支持链式调用
};

Stack.prototype.pop = function() {
    if (this.items.length === 0) {
        throw new Error('Stack is empty');
    }
    return this.items.pop();
};

Stack.prototype.peek = function() {
    if (this.items.length === 0) {
        throw new Error('Stack is empty');
    }
    return this.items[this.items.length - 1];
};

Stack.prototype.isEmpty = function() {
    return this.items.length === 0;
};

Stack.prototype.size = function() {
    return this.items.length;
};

Stack.prototype.clear = function() {
    this.items = [];
    return this;
};

Stack.prototype.toArray = function() {
    return [...this.items]; // 返回副本，防止外部修改
};

Stack.prototype.toString = function() {
    return `Stack[${this.items.join(', ')}]`;
};

// 静态方法：从数组创建堆栈
Stack.fromArray = function(array) {
    const stack = new Stack();
    array.forEach(item => stack.push(item));
    return stack;
};

// 静态方法：检查对象是否为Stack实例
Stack.isStack = function(obj) {
    return obj instanceof Stack;
};

// 导出构造函数（如果在Node.js环境中）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Stack;
}