# Web3 培训学院

一个使用 Next.js 和 Tailwind CSS 构建的 Web3 培训学院网站，支持静态导出以部署到 IPFS。

## 功能特性

- ✅ Next.js 15 (App Router)
- ✅ React 19
- ✅ Tailwind CSS 响应式设计
- ✅ 静态导出配置（IPFS 兼容）
- ✅ TypeScript 支持
- ✅ 移动端和 PC 端适配
- ✅ 现代化 UI 设计

## 技术栈

- **框架**: Next.js 15
- **React**: React 19
- **样式**: Tailwind CSS
- **语言**: TypeScript
- **构建**: 静态导出（`output: 'export'`）

## 开始使用

### 安装依赖

```bash
npm install
# 或
pnpm install
# 或
yarn install
```

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建静态文件

```bash
npm run build
```

构建完成后，静态文件将输出到 `out/` 目录，可以直接部署到 IPFS 或其他静态托管服务。

### 部署到 IPFS

项目已配置为 IPFS 兼容格式：
- ✅ 使用相对路径（`assetPrefix: './'`）
- ✅ 静态导出模式（`output: 'export'`）
- ✅ 尾部斜杠支持（`trailingSlash: true`）
- ✅ 图片未优化（支持静态导出）

1. 构建项目：
   ```bash
   npm run build
   # 或
   pnpm build
   ```

2. 预览构建结果（可选）：
   ```bash
   npm run preview
   # 或
   pnpm preview
   ```

3. 使用 IPFS 工具上传 `out/` 目录：
   ```bash
   ipfs add -r out/
   ```

   或者使用 Pinata、Web3.Storage 等服务进行上传。

**详细部署指南请查看 [IPFS_DEPLOY.md](./IPFS_DEPLOY.md)**

## 项目结构

```
web3-academy/
├── app/                  # Next.js App Router 页面
│   ├── layout.tsx       # 根布局
│   ├── page.tsx         # 首页
│   ├── courses/         # 课程页面
│   ├── about/           # 关于我们页面
│   └── contact/         # 联系我们页面
├── components/          # React 组件
│   ├── Navbar.tsx      # 导航栏
│   └── Footer.tsx      # 页脚
├── next.config.js       # Next.js 配置（静态导出）
├── tailwind.config.ts   # Tailwind 配置
└── package.json
```

## 页面说明

- **首页** (`/`): 展示学院介绍、特色、热门课程等
- **课程** (`/courses`): 展示所有可用课程
- **关于我们** (`/about`): 学院介绍、使命、团队等
- **联系我们** (`/contact`): 联系方式和留言表单

## 响应式设计

网站完全支持响应式设计，在以下设备上都能良好显示：
- 手机（320px+）
- 平板（768px+）
- 桌面（1024px+）

## 注意事项

- 由于配置了静态导出，Next.js 的某些动态功能（如 API Routes、服务端渲染）不可用
- 图片使用了 `unoptimized: true` 配置以支持静态导出
- 所有路由都配置了 `trailingSlash: true` 以确保 IPFS 兼容性

## 许可证

MIT

