/**
 * 测试三种堆栈实现方式
 * 验证功能的正确性和一致性
 */

// 导入三种实现方式（在浏览器环境中需要通过script标签引入）
// 这里假设在Node.js环境中运行
let createStack, PrototypeStack, ClassStack;

try {
    createStack = require('./closure-stack.js');
    PrototypeStack = require('./prototype-stack.js');
    const { Stack } = require('./class-stack.js');
    ClassStack = Stack;
} catch (e) {
    console.log('在浏览器环境中运行，请确保已引入相关文件');
}

// 测试函数
function testStack(stackImpl, name) {
    console.log(`\n=== 测试 ${name} ===`);
    
    try {
        // 创建堆栈实例
        let stack;
        if (name === '函数闭包') {
            stack = stackImpl();
        } else {
            stack = new stackImpl();
        }
        
        console.log('1. 测试初始状态:');
        console.log(`   isEmpty(): ${stack.isEmpty()}`);
        console.log(`   size(): ${stack.size()}`);
        
        console.log('\n2. 测试入栈操作:');
        stack.push(1).push(2).push(3);
        console.log(`   push(1,2,3) -> ${stack.toString()}`);
        console.log(`   size(): ${stack.size()}`);
        
        console.log('\n3. 测试查看栈顶:');
        console.log(`   peek(): ${stack.peek()}`);
        console.log(`   size(): ${stack.size()}`); // 确认peek不改变大小
        
        console.log('\n4. 测试出栈操作:');
        console.log(`   pop(): ${stack.pop()}`);
        console.log(`   当前状态: ${stack.toString()}`);
        console.log(`   size(): ${stack.size()}`);
        
        console.log('\n5. 测试toArray():');
        console.log(`   toArray(): [${stack.toArray().join(', ')}]`);
        
        console.log('\n6. 测试链式调用:');
        stack.push(4).push(5);
        console.log(`   push(4).push(5) -> ${stack.toString()}`);
        
        console.log('\n7. 测试清空操作:');
        stack.clear();
        console.log(`   clear() -> ${stack.toString()}`);
        console.log(`   isEmpty(): ${stack.isEmpty()}`);
        
        console.log('\n8. 测试异常情况:');
        try {
            stack.pop();
        } catch (error) {
            console.log(`   空栈pop()抛出异常: ${error.message}`);
        }
        
        try {
            stack.peek();
        } catch (error) {
            console.log(`   空栈peek()抛出异常: ${error.message}`);
        }
        
        console.log(`\n✅ ${name} 测试通过!`);
        
    } catch (error) {
        console.log(`\n❌ ${name} 测试失败: ${error.message}`);
    }
}

// 性能测试函数
function performanceTest() {
    console.log('\n=== 性能测试 ===');
    
    const testSize = 100000;
    const implementations = [
        { name: '函数闭包', create: () => createStack() },
        { name: '原型方式', create: () => new PrototypeStack() },
        { name: 'ES6类', create: () => new ClassStack() }
    ];
    
    implementations.forEach(impl => {
        const stack = impl.create();
        
        // 测试入栈性能
        const startPush = performance.now();
        for (let i = 0; i < testSize; i++) {
            stack.push(i);
        }
        const pushTime = performance.now() - startPush;
        
        // 测试出栈性能
        const startPop = performance.now();
        for (let i = 0; i < testSize; i++) {
            stack.pop();
        }
        const popTime = performance.now() - startPop;
        
        console.log(`${impl.name}:`);
        console.log(`  入栈 ${testSize} 次: ${pushTime.toFixed(2)}ms`);
        console.log(`  出栈 ${testSize} 次: ${popTime.toFixed(2)}ms`);
        console.log(`  总计: ${(pushTime + popTime).toFixed(2)}ms`);
    });
}

// 运行测试
function runAllTests() {
    console.log('开始测试三种堆栈实现方式...\n');
    
    if (typeof createStack !== 'undefined') {
        testStack(createStack, '函数闭包');
    }
    
    if (typeof PrototypeStack !== 'undefined') {
        testStack(PrototypeStack, '原型方式');
    }
    
    if (typeof ClassStack !== 'undefined') {
        testStack(ClassStack, 'ES6类');
    }
    
    // 性能测试（仅在支持performance.now()的环境中运行）
    if (typeof performance !== 'undefined' && performance.now) {
        performanceTest();
    }
    
    console.log('\n所有测试完成!');
}

// 浏览器环境测试函数
function browserTest() {
    console.log('=== 浏览器环境测试 ===');
    
    // 测试函数闭包实现
    if (typeof createStack === 'function') {
        testStack(createStack, '函数闭包');
    }
    
    // 测试原型实现
    if (typeof Stack === 'function') {
        testStack(Stack, '原型方式');
    }
    
    // 测试类实现
    if (typeof window !== 'undefined' && window.Stack) {
        testStack(window.Stack, 'ES6类');
    }
}

// 根据环境运行测试
if (typeof module !== 'undefined' && module.exports) {
    // Node.js环境
    runAllTests();
} else {
    // 浏览器环境
    window.runTests = browserTest;
    console.log('在浏览器控制台中运行 runTests() 来开始测试');
}