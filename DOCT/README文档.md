# P.A.N.D.A. 官方网站

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14.2.13-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?style=flat-square&logo=tailwind-css)

**泛亚太人工智能合作与发展联盟官方网站**

[在线预览](http://localhost:3000) · [文档](./DOCT) · [报告问题](https://github.com) · [功能建议](https://github.com)

</div>

---

## 📖 项目简介

泛亚太人工智能合作与发展联盟（P.A.N.D.A.）官方网站是一个基于 Next.js 14 开发的现代化企业级网站，致力于展示联盟信息、促进国际合作、推动AI生态发展。

### ✨ 核心特性

- 🌐 **中英文双语** - 完整的国际化支持
- 📱 **响应式设计** - 完美适配所有设备
- ⚡ **高性能** - 优化的加载速度和用户体验
- 🎨 **现代化UI** - 科技感设计风格
- 🔍 **SEO友好** - 服务端渲染，搜索引擎优化
- 🚀 **一键部署** - 支持多种部署方式

### 🎯 功能模块

| 模块 | 描述 |
|------|------|
| 首页 | Hero展示、统计数据、赛事聚焦、新闻动态 |
| 联盟介绍 | 使命愿景、治理架构、核心资产 |
| 生态业务 | 九大命题、合作模式、价值主张 |
| 赛事活动 | 巡回赛介绍、峰会信息、时间线 |
| 成员单位 | 发起阵容、成员名录、加入申请 |
| 新闻中心 | 新闻列表、分类筛选、详情展示 |

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0
- Git

### 安装步骤

```bash
# 1. 克隆项目
git clone <repository-url>
cd zhiguang2

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 访问网站
# 打开浏览器访问 http://localhost:3000
```

### 一键启动

#### Windows
```powershell
.\deploy.ps1 -Dev
```

#### Linux/Mac
```bash
./deploy.sh --dev
```

---

## 📁 项目结构

```
zhiguang2/
├── src/
│   ├── app/              # 页面路由
│   │   ├── about/        # 联盟介绍
│   │   ├── ecosystem/    # 生态业务
│   │   ├── events/       # 赛事活动
│   │   ├── members/      # 成员单位
│   │   ├── news/         # 新闻中心
│   │   └── page.tsx      # 首页
│   ├── components/       # 组件
│   │   ├── animations/   # 动画组件
│   │   └── sections/     # 区块组件
│   ├── data/             # 数据文件
│   └── lib/              # 工具库
├── public/               # 静态资源
├── DOCT/                 # 项目文档
└── 配置文件...
```

详细说明请查看 [项目目录结构说明](./DOCT/项目目录结构说明.md)

---

## 🛠️ 技术栈

### 核心技术

| 技术 | 版本 | 用途 |
|------|------|------|
| [Next.js](https://nextjs.org/) | 14.2.13 | 全栈框架 |
| [React](https://react.dev/) | 18.x | UI库 |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | 类型安全 |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4.1 | 样式方案 |
| [Framer Motion](https://www.framer.com/motion/) | 11.x | 动画库 |
| [Lucide React](https://lucide.dev/) | 0.454.0 | 图标库 |

### 开发工具

- ESLint - 代码检查
- PostCSS - CSS处理
- Git - 版本控制

详细说明请查看 [技术选型说明](./DOCT/技术选型说明.md)

---

## 📝 可用脚本

### 开发命令

```bash
# 开发模式
npm run dev

# Turbo模式（更快）
npm run dev:turbo

# 生产构建
npm run build

# 启动生产服务器
npm run start

# 代码检查
npm run lint

# 类型检查
npm run type-check
```

### 部署命令

```bash
# Docker构建
npm run docker:build

# Docker运行
npm run docker:run

# Vercel部署
npm run deploy:vercel
```

---

## 🌐 部署方式

### 1. Vercel（推荐）

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

### 2. Docker

```bash
# 构建镜像
docker build -t panda-website .

# 运行容器
docker run -p 3000:3000 panda-website

# 或使用 Docker Compose
docker-compose up -d
```

### 3. 传统服务器

```bash
# 构建
npm run build

# 使用 PM2 管理
pm2 start npm --name "panda-website" -- start
```

详细说明请查看 [部署文档](./DEPLOYMENT.md)

---

## 📚 文档

| 文档 | 描述 |
|------|------|
| [系统操作手册](./DOCT/系统操作手册.md) | 详细的操作指南 |
| [页面设计说明](./DOCT/页面设计说明.md) | 设计规范和说明 |
| [技术选型说明](./DOCT/技术选型说明.md) | 技术选型分析 |
| [项目目录结构说明](./DOCT/项目目录结构说明.md) | 目录结构详解 |
| [响应式适配说明](./DOCT/响应式适配说明.md) | 响应式设计说明 |
| [部署文档](./DEPLOYMENT.md) | 部署指南 |

---

## 🎨 设计规范

### 配色方案

| 颜色 | 色值 | 用途 |
|------|------|------|
| 主色 | `#00d9ff` | 按钮、链接、强调 |
| 辅色 | `#ff00aa` | 渐变、装饰 |
| 背景 | `#0a0a0f` | 页面背景 |
| 文字 | `#ffffff` | 主要文字 |
| 次要文字 | `#a0a0b0` | 描述文字 |

### 响应式断点

| 断点 | 宽度 | 设备 |
|------|------|------|
| sm | 640px | 手机横屏 |
| md | 768px | 平板竖屏 |
| lg | 1024px | 平板横屏 |
| xl | 1280px | 桌面电脑 |
| 2xl | 1536px | 大屏显示器 |

详细说明请查看 [页面设计说明](./DOCT/页面设计说明.md)

---

## 🔧 配置说明

### 环境变量

复制 `.env.example` 到 `.env.local` 并配置：

```env
# 站点配置
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# API配置
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# 分析工具
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

---

## 🤝 贡献指南

### 开发流程

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

### 代码规范

- 使用 ESLint 进行代码检查
- 遵循 TypeScript 类型规范
- 组件使用 PascalCase 命名
- 函数使用 camelCase 命名

---

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

---

## 📞 联系方式

- **官方网站**: www.panda-ai.org
- **邮箱**: contact@panda-ai.org
- **地址**: 中国·深圳 河套深港科技创新合作区

---

## 🙏 致谢

感谢以下开源项目：

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide](https://lucide.dev/)

---

<div align="center">

**Made with ❤️ by P.A.N.D.A. Team**

</div>
