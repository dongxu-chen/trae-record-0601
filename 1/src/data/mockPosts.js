const posts = [
  {
    id: 1,
    title: '深入理解 React Hooks：useState 与 useEffect 完全指南',
    summary: 'React Hooks 彻底改变了我们编写组件的方式。本文将深入探讨 useState 和 useEffect 的工作原理，帮助你更好地理解和使用这两个最常用的 Hook。',
    content: `
# 深入理解 React Hooks：useState 与 useEffect 完全指南

React Hooks 是 React 16.8 引入的新特性，它让我们可以在不编写 class 的情况下使用 state 以及其他的 React 特性。

## useState 的工作原理

\`useState\` 是最基础的 Hook，它返回一个状态值和一个更新该状态的函数。

\`\`\`jsx
const [count, setCount] = useState(0);
\`\`\`

### 为什么需要 useState？

在函数组件中，我们之前无法拥有自己的状态。每次组件重新渲染时，函数内部的变量都会被重置。useState 通过闭包机制在 React 内部保存了状态值，确保每次渲染时都能获取到最新的值。

### 多状态管理

你可以在一个组件中多次调用 useState：

\`\`\`jsx
const [name, setName] = useState('Alice');
const [age, setAge] = useState(25);
const [hobbies, setHobbies] = useState(['reading', 'coding']);
\`\`\`

React 按照调用顺序来追踪每个 state，所以必须保证每次渲染时 Hook 的调用顺序一致。

## useEffect 的工作原理

\`useEffect\` 用于处理副作用，如数据获取、订阅或手动修改 DOM。

\`\`\`jsx
useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]);
\`\`\`

### 依赖数组的重要性

第二个参数是依赖数组，它决定了 effect 何时执行：

- **空数组 []**：只在组件挂载和卸载时执行
- **无依赖数组**：每次渲染后都执行
- **有依赖 [a, b]**：当 a 或 b 变化时执行

### 清理函数

如果 effect 返回一个函数，React 会在组件卸载前和下一次 effect 执行前调用它：

\`\`\`jsx
useEffect(() => {
  const subscription = props.source.subscribe();
  return () => {
    subscription.unsubscribe();
  };
}, [props.source]);
\`\`\`

## 实战技巧

1. **状态更新函数**：当新状态依赖于旧状态时，使用函数式更新
2. **拆分 effect**：按关注点分离不同的 effect
3. **自定义 Hook**：将复杂的逻辑抽取为可复用的自定义 Hook

## 总结

Hooks 提供了一种更直接的 API 来使用 React 的现有概念，让代码更简洁、更易于理解。掌握 useState 和 useEffect 是学习 React Hooks 的第一步，也是最重要的一步。
    `.trim(),
    publishDate: '2026-06-01',
    author: '张三',
    tags: ['React', 'Hooks', '前端'],
    readTime: 8
  },
  {
    id: 2,
    title: 'Tailwind CSS 实战：从入门到精通',
    summary: 'Tailwind CSS 是一个原子化的 CSS 框架，它通过提供一组预定义的工具类，让你能够快速构建现代化的用户界面。本文将带你从零开始掌握 Tailwind CSS。',
    content: `
# Tailwind CSS 实战：从入门到精通

Tailwind CSS 与传统的 CSS 框架（如 Bootstrap）不同，它不提供预设的组件样式，而是提供底层的工具类。

## 为什么选择 Tailwind CSS？

### 1. 高度可定制
Tailwind 的配置文件允许你自定义颜色、间距、字体等所有设计 token。

### 2. 无需命名类
传统 CSS 需要不断思考类名，而 Tailwind 使用语义化的工具类，直接在 HTML 中编写样式。

### 3. 更小的打包体积
配合 PurgeCSS，Tailwind 只会包含你实际使用的工具类，生产环境体积通常很小。

## 核心概念

### 工具类基础

\`\`\`html
<button class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
  按钮
</button>
\`\`\`

### 响应式设计

Tailwind 使用前缀来处理响应式：

- \`sm:\` - 640px 及以上
- \`md:\` - 768px 及以上
- \`lg:\` - 1024px 及以上
- \`xl:\` - 1280px 及以上
- \`2xl:\` - 1536px 及以上

### 状态变体

\`hover:\`、\`focus:\`、\`active:\`、\`disabled:\` 等前缀让你轻松处理交互状态。

## 自定义配置

在 \`tailwind.config.js\` 中扩展主题：

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui'],
      },
    },
  },
}
\`\`\`

## 最佳实践

1. **使用 @apply 提取重复样式**：当某些组合频繁出现时
2. **组件化思维**：将 UI 拆分为 React 组件，而不是 CSS 类
3. **保持一致性**：始终使用配置中的值，避免任意数字

## 总结

Tailwind CSS 改变了我们编写 CSS 的方式。虽然最初可能感到不适应，但一旦习惯了这种工作流，你会发现开发效率大幅提升。
    `.trim(),
    publishDate: '2026-05-28',
    author: '李四',
    tags: ['CSS', 'Tailwind', '设计'],
    readTime: 6
  },
  {
    id: 3,
    title: 'JavaScript 异步编程：Promise、async/await 深度解析',
    summary: '异步编程是现代 JavaScript 开发的核心技能。本文将从回调地狱讲起，逐步深入 Promise 和 async/await 的原理与实践。',
    content: `
# JavaScript 异步编程：Promise、async/await 深度解析

JavaScript 是单线程语言，但它通过事件循环机制实现了强大的异步编程能力。

## 从回调地狱开始

早期异步编程依赖回调函数，但嵌套过深会导致"回调地狱"：

\`\`\`javascript
getData(function(a) {
  getMoreData(a, function(b) {
    getMoreData(b, function(c) {
      console.log(c);
    });
  });
});
\`\`\`

## Promise 的出现

Promise 提供了更优雅的异步处理方式。

### 三种状态

- **Pending**：初始状态
- **Fulfilled**：操作成功完成
- **Rejected**：操作失败

### 基本用法

\`\`\`javascript
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('成功！');
  }, 1000);
});

promise
  .then(result => console.log(result))
  .catch(error => console.error(error));
\`\`\`

### Promise 组合

- \`Promise.all\`：等待所有 Promise 完成
- \`Promise.race\`：等待第一个 Promise 完成
- \`Promise.allSettled\`：等待所有 Promise 完成，无论成功失败
- \`Promise.any\`：等待第一个成功的 Promise

## async/await 语法糖

async/await 让异步代码看起来像同步代码：

\`\`\`javascript
async function fetchUserData() {
  try {
    const response = await fetch('/api/user');
    const user = await response.json();
    return user;
  } catch (error) {
    console.error('获取用户数据失败:', error);
  }
}
\`\`\`

### 并行执行

需要并行执行时，不要逐个 await：

\`\`\`javascript
async function parallelFetch() {
  const promise1 = fetch('/api/a');
  const promise2 = fetch('/api/b');
  
  const [a, b] = await Promise.all([promise1, promise2]);
  return { a, b };
}
\`\`\`

## 错误处理最佳实践

1. **总是处理 catch**：未处理的 Promise rejection 会导致程序崩溃
2. **使用 try/catch 包裹 await**：在 async 函数中捕获错误
3. **分层处理错误**：底层抛错，上层决定如何处理

## 总结

从回调到 Promise，再到 async/await，JavaScript 的异步编程变得越来越优雅。理解这些概念背后的原理，能帮助你写出更健壮的异步代码。
    `.trim(),
    publishDate: '2026-05-20',
    author: '王五',
    tags: ['JavaScript', '异步', '编程'],
    readTime: 10
  },
  {
    id: 4,
    title: '构建高性能前端应用的 10 个实用技巧',
    summary: '性能是用户体验的关键因素。本文总结了 10 个经过验证的前端性能优化技巧，涵盖加载、渲染、运行时等多个维度。',
    content: `
# 构建高性能前端应用的 10 个实用技巧

性能优化不是一次性工作，而是持续的过程。以下是 10 个实用的优化技巧。

## 1. 代码分割与懒加载

使用动态 import() 按需加载：

\`\`\`jsx
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <HeavyComponent />
    </Suspense>
  );
}
\`\`\`

## 2. 图片优化

- 使用 WebP/AVIF 格式
- 响应式图片（srcset）
- 懒加载（loading="lazy"）
- 图片 CDN 自动裁剪压缩

## 3. 减少重排重绘

- 使用 transform 和 opacity 做动画（GPU 加速）
- 批量修改 DOM
- 使用 DocumentFragment
- 避免频繁读取 offsetWidth 等属性

## 4. 虚拟列表

长列表只渲染可视区域：

\`\`\`jsx
import { FixedSizeList } from 'react-window';

const Row = ({ index, style }) => (
  <div style={style}>Row {index}</div>
);

const List = () => (
  <FixedSizeList height={400} itemCount={1000} itemSize={50} width={300}>
    {Row}
  </FixedSizeList>
);
\`\`\`

## 5. 状态优化

- 状态下放：将状态放在真正需要它的最低公共祖先
- 拆分状态：将不相关的 state 拆分到不同组件
- 避免不必要的重渲染：使用 memo、useMemo、useCallback

## 6. 使用 Web Workers

将 CPU 密集型任务移出主线程：

\`\`\`javascript
const worker = new Worker('heavy-task.js');
worker.postMessage(data);
worker.onmessage = e => console.log(e.data);
\`\`\`

## 7. 缓存策略

- HTTP 缓存：合理设置 Cache-Control
- Service Worker：离线缓存
- 内存缓存：LRU 策略
- 数据预取：预判用户下一步操作

## 8. Tree Shaking

确保打包工具能移除未使用的代码：

- 使用 ES Module
- 避免引入整个库
- 检查 sideEffects 配置

## 9. 字体优化

- 使用 font-display: swap
- 预加载关键字体
- 子集化字体（unicode-range）
- 系统字体栈作为回退

## 10. 监控与度量

使用性能监控工具：
- Lighthouse：综合性能评分
- Web Vitals：核心指标
- Performance 面板：性能分析
- 自定义埋点：业务指标

## 总结

性能优化需要根据具体场景选择合适的策略。先度量，再优化，最后验证效果，形成闭环。
    `.trim(),
    publishDate: '2026-05-15',
    author: '张三',
    tags: ['性能优化', '前端', '最佳实践'],
    readTime: 12
  },
  {
    id: 5,
    title: 'TypeScript 高级类型：从入门到精通',
    summary: 'TypeScript 的类型系统是其最强大的特性。本文将深入探讨条件类型、映射类型、模板字面量类型等高级特性，助你写出更类型安全的代码。',
    content: `
# TypeScript 高级类型：从入门到精通

TypeScript 的类型系统非常强大，掌握高级类型能大幅提升代码质量。

## 条件类型

条件类型允许我们根据条件选择不同的类型：

\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<string>;  // true
type B = IsString<number>;  // false
\`\`\`

### 分布式条件类型

当传入联合类型时，条件类型会自动分发：

\`\`\`typescript
type NonNullable<T> = T extends null | undefined ? never : T;

type C = NonNullable<string | number | null>;  // string | number
\`\`\`

## 映射类型

基于已有类型创建新类型：

\`\`\`typescript
type Partial<T> = {
  [P in keyof T]?: T[P];
};

type Readonly<T> = {
  [P in keyof T]: readonly T[P];
};
\`\`\`

### 键重映射

使用 as 子句重映射键：

\`\`\`typescript
type Getters<T> = {
  [P in keyof T as \`get\${Capitalize<string & P>}\`]: () => T[P]
};

interface User {
  name: string;
  age: number;
}

type UserGetters = Getters<User>;
// { getName: () => string; getAge: () => number; }
\`\`\`

## 模板字面量类型

操作字符串类型：

\`\`\`typescript
type Greeting = \`Hello, \${string}!\`;

type ValidGreeting = 'Hello, World!' extends Greeting ? true : false;  // true
\`\`\`

## infer 关键字

在条件类型中推断类型：

\`\`\`typescript
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;

type Fn = (a: number, b: string) => boolean;
type R = ReturnType<Fn>;  // boolean
\`\`\`

### 实用模式：Flatten

\`\`\`typescript
type Flatten<T> = T extends Array<infer U> ? U : T;

type D = Flatten<string[]>;      // string
type E = Flatten<number>;        // number
\`\`\`

## 递归类型

支持递归定义的类型：

\`\`\`typescript
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};
\`\`\`

## 实战：类型体操

### 实现 Pick

\`\`\`typescript
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};
\`\`\`

### 实现 Omit

\`\`\`typescript
type MyOmit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
\`\`\`

## 总结

TypeScript 的高级类型初看复杂，但每一个特性都有其解决的实际问题。通过大量练习和 type-challenges，你会逐渐熟练掌握这些强大的工具。
    `.trim(),
    publishDate: '2026-05-10',
    author: '李四',
    tags: ['TypeScript', '类型系统', '编程'],
    readTime: 15
  },
  {
    id: 6,
    title: 'Vite 5.0 新特性完全指南',
    summary: 'Vite 5.0 带来了许多令人兴奋的新特性，包括更快的冷启动、改进的 HMR、原生 Rollup 4 支持等。让我们一起来看看这些变化。',
    content: `
# Vite 5.0 新特性完全指南

Vite 已经成为现代前端开发的首选构建工具，5.0 版本带来了更多强大的功能。

## 性能提升

### 更快的冷启动

Vite 5.0 优化了依赖预构建流程：

- 使用 esbuild 0.19 带来更快的转换速度
- 智能缓存策略，减少重复工作
- 冷启动时间平均缩短 20%-30%

### HMR 改进

热模块更新更精准：

- 边界情况处理更完善
- CSS 模块更新更快
- 复杂依赖场景下更稳定

## 原生 Rollup 4 支持

Vite 5.0 升级到 Rollup 4：

### 重要改进

1. **更好的 Tree Shaking**：基于改进的作用域分析
2. **更快的构建**：增量构建优化
3. **更精准的 Source Maps**：调试体验更佳

## 新特性

### 环境变量改进

新的 \`defineConfig\` 支持异步配置：

\`\`\`javascript
export default defineConfig(async () => {
  const data = await loadConfigData();
  return {
    plugins: [...data.plugins]
  };
});
\`\`\`

### 服务器选项

\`\`\`javascript
export default defineConfig({
  server: {
    warmup: {
      clientFiles: ['./src/**/*.js', './src/**/*.css']
    }
  }
});
\`\`\`

### 实验性特性

- **Lightning CSS 集成**：更快的 CSS 处理
- **SWC 转换支持**：可选的 JS/TS 转换后端

## 破坏性变更

### Node.js 版本要求

Vite 5.0 要求 Node.js 18+ 或 20+。

### API 移除

以下 API 已移除：
- \`defineConfig\` 的 CJS 形式
- 旧的插件 API（Vite 2 时代）
- 部分已废弃的配置项

### 配置文件扩展名

现在推荐使用 \`.mjs\` 或明确的 \`.cjs\` 扩展名。

## 迁移指南

### 1. 更新 package.json

\`\`\`json
{
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
\`\`\`

### 2. 检查配置

运行 \`npx vite build\` 查看警告信息。

### 3. 测试插件

如果使用社区插件，确保有 Vite 5 兼容版本。

## 总结

Vite 5.0 在保持向后兼容的同时，进一步提升了性能和开发体验。建议尽快升级，享受新特性带来的开发效率提升。
    `.trim(),
    publishDate: '2026-05-05',
    author: '王五',
    tags: ['Vite', '构建工具', '前端'],
    readTime: 7
  }
];

export default posts;
