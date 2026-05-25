# P.A.N.D.A. 联盟网站页面实施计划

## 概述
创建5个新的 Next.js App Router 页面，采用与现有网站一致的设计风格和技术栈。

## 技术栈
- Next.js 14 App Router
- TypeScript
- Tailwind CSS（深色主题，#00d9ff 青色主色，#ff00aa 品红色次色）
- Framer Motion 动画
- Lucide React 图标
- 数据从 @/data 导入

## 页面结构

### 1. `/about` - 关于联盟页面
- 页面标题和引入动画
- 使命愿景部分
- 联盟介绍内容
- 治理结构展示
- 使用 ParticleBackground 组件

### 2. `/ecosystem` - 生态业务页面
- 9大核心命题展示（时间革命、空间重塑、本体延伸）
- 合作模式展示（cooperationModels 数据）
- 响应式卡片布局

### 3. `/events` - 赛事活动页面
- 赛事时间线（timelineEvents 数据）
- 全球智能体生态峰会详情
- 第二轮巡回赛介绍

### 4. `/members` - 成员单位页面
- 成员目录展示（partners 数据）
- 核心发起者展示
- 加入联盟表单
- 会员权益说明

### 5. `/news` - 新闻中心页面
- 新闻列表展示（newsItems 数据）
- 分类筛选功能
- 响应式网格布局

## 文件结构
```
src/app/
├── about/
│   └── page.tsx
├── ecosystem/
│   └── page.tsx
├── events/
│   └── page.tsx
├── members/
│   └── page.tsx
└── news/
    └── page.tsx
```

## 设计原则
- 保持与现有首页一致的视觉风格
- 使用深色主题，青色/品红色渐变
- Framer Motion 滚动动画
- 完全响应式设计（移动端、平板、桌面端）
- 专业未来感设计
