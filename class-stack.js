/**
 * 使用ES6类(class)实现堆栈
 * 使用现代JavaScript的类语法，提供更清晰的面向对象编程体验
 */
class Stack {
    constructor() {
        // 私有字段（使用#符号，需要较新的JavaScript环境支持）
        // 这里使用普通属性，但约定以_开头表示私有
        this._items = [];
    }
    
    // 入栈操作
    push(element) {
        this._items.push(element);
        return this; // 支持链式调用
    }
    
    // 出栈操作
    pop() {
        if (this._items.length === 0) {
            throw new Error('Stack is empty');
        }
        return this._items.pop();
    }
    
    // 查看栈顶元素
    peek() {
        if (this._items.length === 0) {
            throw new Error('Stack is empty');
        }
        return this._items[this._items.length - 1];
    }
    
    // 检查堆栈是否为空
    isEmpty() {
        return this._items.length === 0;
    }
    
    // 获取堆栈大小
    size() {
        return this._items.length;
    }
    
    // 清空堆栈
    clear() {
        this._items = [];
        return this;
    }
    
    // 转换为数组（用于调试）
    toArray() {
        return [...this._items]; // 返回副本，防止外部修改
    }
    
    // 转换为字符串
    toString() {
        return `Stack[${this._items.join(', ')}]`;
    }
    
    // 迭代器支持（使堆栈可以使用for...of循环）
    *[Symbol.iterator]() {
        // 从栈顶到栈底迭代
        for (let i = this._items.length - 1; i >= 0; i--) {
            yield this._items[i];
        }
    }
    
    // 静态方法：从数组创建堆栈
    static fromArray(array) {
        const stack = new Stack();
        array.forEach(item => stack.push(item));
        return stack;
    }
    
    // 静态方法：检查对象是否为Stack实例
    static isStack(obj) {
        return obj instanceof Stack;
    }
    
    // Getter：获取栈顶元素（不移除）
    get top() {
        if (this._items.length === 0) {
            return undefined;
        }
        return this._items[this._items.length - 1];
    }
    
    // Getter：获取堆栈长度
    get length() {
        return this._items.length;
    }
}

// 使用真正的私有字段的版本（需要较新的JavaScript环境）
class ModernStack {
    // 私有字段
    #items = [];
    
    push(element) {
        this.#items.push(element);
        return this;
    }
    
    pop() {
        if (this.#items.length === 0) {
            throw new Error('Stack is empty');
        }
        return this.#items.pop();
    }
    
    peek() {
        if (this.#items.length === 0) {
            throw new Error('Stack is empty');
        }
        return this.#items[this.#items.length - 1];
    }
    
    isEmpty() {
        return this.#items.length === 0;
    }
    
    size() {
        return this.#items.length;
    }
    
    clear() {
        this.#items = [];
        return this;
    }
    
    toArray() {
        return [...this.#items];
    }
    
    toString() {
        return `ModernStack[${this.#items.join(', ')}]`;
    }
}

// 导出类（如果在Node.js环境中）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Stack, ModernStack };
}