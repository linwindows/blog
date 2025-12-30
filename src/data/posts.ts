export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  coverImage?: string;
  readTime: string;
}

export const posts: Post[] = [
  {
    id: '1',
    title: '探索 Next.js 14：构建现代 Web 应用的最佳选择',
    excerpt: 'Next.js 14 带来了许多令人兴奋的新特性，包括 Server Components、App Router 和性能优化。本文将深入探讨这些特性如何帮助开发者构建更快的 Web 应用。',
    content: `# 探索 Next.js 14：构建现代 Web 应用的最佳选择

Next.js 14 是 React 框架的一个重要里程碑，它为开发者提供了强大的工具来构建现代 Web 应用程序。

## 主要特性

### 1. App Router

App Router 是 Next.js 14 的核心特性，它提供了：

- **服务端组件（Server Components）**：默认情况下组件在服务端渲染，提高性能
- **嵌套布局**：轻松创建复杂的 UI 结构
- **数据获取**：内置的数据获取方法，简化 API 调用

### 2. Server Actions

Server Actions 允许你在服务端直接执行函数，无需创建 API 路由：

\`\`\`typescript
async function createTodo(formData: FormData) {
  'use server';
  const title = formData.get('title');
  await db.todos.create({ title });
}
\`\`\`

### 3. 性能优化

Next.js 14 包含多项性能改进：

- 更快的构建速度
- 优化的图片加载
- 自动字体优化

## 为什么选择 Next.js？

1. **开发体验**：热重载、TypeScript 支持、ESLint 集成
2. **性能**：服务端渲染、静态生成、增量静态再生
3. **SEO 友好**：内置 SEO 优化
4. **生态系统**：丰富的插件和集成

## 结语

Next.js 14 是构建现代 Web 应用的理想选择，无论你是构建个人博客还是企业级应用，它都能满足你的需求。

开始使用 Next.js，体验现代 Web 开发的乐趣吧！`,
    author: '张三',
    date: '2024-01-15',
    category: '技术',
    tags: ['Next.js', 'React', 'Web开发'],
    readTime: '5 分钟',
  },
  {
    id: '2',
    title: 'TypeScript 高级技巧：提升代码质量的实用指南',
    excerpt: 'TypeScript 不仅仅是 JavaScript 的类型化版本，它还提供了许多高级特性来帮助我们编写更安全、更可维护的代码。本文将分享一些实用的高级技巧。',
    content: `# TypeScript 高级技巧：提升代码质量的实用指南

TypeScript 已经成为现代 JavaScript 开发的标准选择。本文将分享一些高级技巧，帮助你充分利用 TypeScript 的强大功能。

## 高级类型技巧

### 1. 泛型约束

使用泛型约束来限制类型参数的范围：

\`\`\`typescript
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}
\`\`\`

### 2. 条件类型

根据条件选择不同的类型：

\`\`\`typescript
type Message<T> = T extends string ? string : number;

function sendMessage<T>(message: Message<T>) {
  // ...
}
\`\`\`

### 3. 映射类型

基于现有类型创建新类型：

\`\`\`typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

interface User {
  name: string;
  age: number;
}

type ReadonlyUser = Readonly<User>;
\`\`\`

## 实用工具类型

TypeScript 提供了许多内置的工具类型：

- **Partial<T>**：将所有属性设为可选
- **Required<T>**：将所有属性设为必需
- **Pick<T, K>**：选择特定属性
- **Omit<T, K>**：排除特定属性

## 类型守卫

使用类型守卫来缩小类型范围：

\`\`\`typescript
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function processValue(value: unknown) {
  if (isString(value)) {
    console.log(value.toUpperCase());
  }
}
\`\`\`

## 结语

掌握这些 TypeScript 高级技巧，将帮助你编写更安全、更可维护的代码。继续探索 TypeScript 的强大功能吧！`,
    author: '李四',
    date: '2024-01-10',
    category: '技术',
    tags: ['TypeScript', 'JavaScript', '编程'],
    readTime: '8 分钟',
  },
  {
    id: '3',
    title: '现代 CSS：Flexbox 和 Grid 布局完全指南',
    excerpt: 'CSS 布局已经发生了巨大的变化。Flexbox 和 Grid 是现代 Web 布局的两大支柱。本文将详细介绍这两种布局系统，帮助你掌握现代 CSS 布局。',
    content: `# 现代 CSS：Flexbox 和 Grid 布局完全指南

现代 CSS 提供了强大的布局工具，Flexbox 和 Grid 是其中最重要的两个。

## Flexbox 布局

Flexbox 是一维布局系统，非常适合处理行或列中的元素。

### 基本用法

\`\`\`css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\`

### 常用属性

- **justify-content**：主轴对齐
- **align-items**：交叉轴对齐
- **flex-direction**：方向（row/column）
- **flex-wrap**：换行
- **gap**：间距

## Grid 布局

Grid 是二维布局系统，可以同时处理行和列。

### 基本用法

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 20px;
}
\`\`\`

### 高级特性

- **grid-template-areas**：命名区域
- **minmax()**：最小最大尺寸
- **auto-fit/auto-fill**：自动填充

## 实战示例

### 响应式卡片布局

\`\`\`css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}
\`\`\`

### 居中布局

\`\`\`css
.center {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\`

## 结语

掌握 Flexbox 和 Grid 将使你能够创建任何复杂的布局。继续练习，探索更多可能性！`,
    author: '王五',
    date: '2024-01-05',
    category: '设计',
    tags: ['CSS', '布局', '前端'],
    readTime: '6 分钟',
  },
  {
    id: '4',
    title: 'React Hooks 深度解析：从入门到精通',
    excerpt: 'React Hooks 改变了我们编写 React 组件的方式。本文将深入探讨常用 Hooks 的工作原理和最佳实践，帮助你写出更优雅的 React 代码。',
    content: `# React Hooks 深度解析：从入门到精通

React Hooks 是 React 16.8 引入的革命性特性，它让我们能够在函数组件中使用状态和其他 React 特性。

## 基础 Hooks

### useState

\`\`\`typescript
const [count, setCount] = useState(0);

function increment() {
  setCount(prev => prev + 1);
}
\`\`\`

### useEffect

\`\`\`typescript
useEffect(() => {
  document.title = \`Count: \${count}\`;
  return () => {
    // 清理函数
  };
}, [count]);
\`\`\`

### useContext

\`\`\`typescript
const ThemeContext = createContext('light');

function useTheme() {
  const theme = useContext(ThemeContext);
  return theme;
}
\`\`\`

## 自定义 Hooks

自定义 Hooks 是复用逻辑的强大方式：

\`\`\`typescript
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}
\`\`\`

## 性能优化

### useMemo

\`\`\`typescript
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);
\`\`\`

### useCallback

\`\`\`typescript
const handleClick = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
\`\`\`

## 最佳实践

1. **遵循 Hooks 规则**：只在顶层调用 Hooks
2. **合理使用依赖数组**：避免无限循环
3. **提取自定义 Hooks**：复用逻辑
4. **使用 ESLint 插件**：自动检查 Hooks 使用

## 结语

React Hooks 让代码更简洁、更易维护。掌握这些技巧，你将能够构建更强大的 React 应用！`,
    author: '赵六',
    date: '2024-01-01',
    category: '技术',
    tags: ['React', 'Hooks', '前端开发'],
    readTime: '7 分钟',
  },
  {
    id: '5',
    title: 'Web 性能优化：让你的网站飞起来',
    excerpt: '网站性能直接影响用户体验和 SEO 排名。本文将分享实用的 Web 性能优化技巧，帮助你提升网站加载速度和运行效率。',
    content: `# Web 性能优化：让你的网站飞起来

网站性能是用户体验的关键因素。本文将介绍实用的性能优化策略。

## 图片优化

### 1. 使用现代格式

- WebP：比 JPEG 小 25-35%
- AVIF：比 WebP 还小 20%

### 2. 懒加载

\`\`\`html
<img src="image.jpg" loading="lazy" alt="描述">
\`\`\`

### 3. 响应式图片

\`\`\`html
<picture>
  <source srcset="image.webp" type="image/webp">
  <source srcset="image.jpg" type="image/jpeg">
  <img src="image.jpg" alt="描述">
</picture>
\`\`\`

## 代码优化

### 1. 代码分割

使用动态导入：

\`\`\`typescript
const LazyComponent = lazy(() => import('./Component'));
\`\`\`

### 2. Tree Shaking

移除未使用的代码，减小打包体积。

### 3. 压缩

使用工具如 Terser、CSSNano 压缩代码。

## 缓存策略

### 1. 浏览器缓存

\`\`\`http
Cache-Control: max-age=31536000, immutable
\`\`\`

### 2. CDN 缓存

使用 CDN 分发静态资源。

### 3. Service Worker

离线缓存和资源预加载。

## 性能监控

### 1. Web Vitals

- LCP（最大内容绘制）
- FID（首次输入延迟）
- CLS（累积布局偏移）

### 2. Lighthouse

使用 Lighthouse 进行性能审计。

### 3. 自定义监控

使用 Analytics 工具跟踪性能指标。

## 最佳实践

1. **减少 HTTP 请求**：合并资源
2. **使用 CDN**：加速内容分发
3. **启用压缩**：Gzip/Brotli
4. **优化关键渲染路径**：减少阻塞资源
5. **使用预加载**：提前加载关键资源

## 结语

性能优化是一个持续的过程。定期监控和优化，让你的网站始终保持最佳状态！`,
    author: '孙七',
    date: '2023-12-28',
    category: '技术',
    tags: ['性能优化', 'Web开发', '最佳实践'],
    readTime: '6 分钟',
  },
  {
    id: '6',
    title: '设计模式在前端开发中的应用',
    excerpt: '设计模式是解决常见软件设计问题的成熟方案。本文将探讨设计模式在前端开发中的实际应用，帮助你编写更优雅、更可维护的代码。',
    content: `# 设计模式在前端开发中的应用

设计模式是经过验证的解决方案，可以帮助我们编写更好的代码。

## 创建型模式

### 1. 单例模式

\`\`\`typescript
class Database {
  private static instance: Database;
  
  private constructor() {}
  
  static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }
}
\`\`\`

### 2. 工厂模式

\`\`\`typescript
class ComponentFactory {
  static create(type: string) {
    switch (type) {
      case 'button':
        return new Button();
      case 'input':
        return new Input();
      default:
        throw new Error('Unknown type');
    }
  }
}
\`\`\`

## 结构型模式

### 1. 适配器模式

\`\`\`typescript
interface OldAPI {
  getData(): string;
}

interface NewAPI {
  fetch(): Promise<string>;
}

class APIAdapter implements NewAPI {
  constructor(private oldAPI: OldAPI) {}
  
  async fetch(): Promise<string> {
    return this.oldAPI.getData();
  }
}
\`\`\`

### 2. 装饰器模式

\`\`\`typescript
function withLogging<T extends { new (...args: any[]): {} }>(
  constructor: T
) {
  return class extends constructor {
    constructor(...args: any[]) {
      super(...args);
      console.log('Instance created');
    }
  };
}

@withLogging
class Service {
  constructor() {}
}
\`\`\`

## 行为型模式

### 1. 观察者模式

\`\`\`typescript
class EventEmitter {
  private events: Map<string, Function[]> = new Map();
  
  on(event: string, callback: Function) {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event)?.push(callback);
  }
  
  emit(event: string, ...args: any[]) {
    this.events.get(event)?.forEach(cb => cb(...args));
  }
}
\`\`\`

### 2. 策略模式

\`\`\`typescript
interface SortStrategy {
  sort(arr: number[]): number[];
}

class BubbleSort implements SortStrategy {
  sort(arr: number[]): number[] {
    // 冒泡排序实现
    return arr;
  }
}

class QuickSort implements SortStrategy {
  sort(arr: number[]): number[] {
    // 快速排序实现
    return arr;
  }
}
\`\`\`

## React 中的设计模式

### 1. 高阶组件（HOC）

\`\`\`typescript
function withLoading<P extends object>(
  Component: React.ComponentType<P>
) {
  return (props: P & { loading: boolean }) => {
    if (props.loading) {
      return <div>Loading...</div>;
    }
    return <Component {...props} />;
  };
}
\`\`\`

### 2. Render Props

\`\`\`typescript
interface RenderProps {
  render: (data: any) => React.ReactNode;
}

function DataProvider({ render }: RenderProps) {
  const data = useData();
  return render(data);
}
\`\`\`

### 3. 组合模式

\`\`\`typescript
function Layout({ header, sidebar, content }: LayoutProps) {
  return (
    <div className="layout">
      {header && <header>{header}</header>}
      <div className="main">
        {sidebar && <aside>{sidebar}</aside>}
        <main>{content}</main>
      </div>
    </div>
  );
}
\`\`\`

## 最佳实践

1. **不要过度使用**：只在需要时使用设计模式
2. **保持简单**：优先选择简单的解决方案
3. **遵循约定**：使用团队约定的模式
4. **持续学习**：了解新的模式和最佳实践

## 结语

设计模式是强大的工具，但不是银弹。合理使用设计模式，编写更优雅、更可维护的代码！`,
    author: '周八',
    date: '2023-12-25',
    category: '技术',
    tags: ['设计模式', '架构', '最佳实践'],
    readTime: '9 分钟',
  },
];